import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

Deno.serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  try {
    const { 
      team_id,
      inviter_user_id,
      invitee_email,
      role = 'member',
      message = '',
      expires_in_hours = 168 // 7 days default
    } = await req.json();

    if (!team_id || !inviter_user_id || !invitee_email) {
      return new Response(
        JSON.stringify({ error: 'team_id, inviter_user_id a invitee_email jsou povinné' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    // Validace emailu
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(invitee_email)) {
      return new Response(
        JSON.stringify({ error: 'Neplatný formát emailové adresy' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');

    if (!supabaseUrl || !supabaseKey || !RESEND_API_KEY) {
      throw new Error('Chybí API klíče pro Supabase nebo Resend');
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    console.log(`Sending team invitation: team=${team_id}, inviter=${inviter_user_id}, invitee=${invitee_email}`);

    // 1. Ověř, že inviter má oprávnění pozvat nové členy
    const { data: teamMember, error: teamError } = await supabase
      .from('team_members')
      .select(`
        role,
        teams (
          id,
          name,
          description
        )
      `)
      .eq('team_id', team_id)
      .eq('user_id', inviter_user_id)
      .eq('status', 'active')
      .single();

    if (teamError || !teamMember) {
      throw new Error('Nemáte oprávnění pozvat nové členy do tohoto týmu');
    }

    // Kontrola oprávnění - pouze admin a owner mohou zvát
    if (!['admin', 'owner'].includes(teamMember.role)) {
      throw new Error('Pouze administrátoři a vlastníci týmu mohou posílat pozvánky');
    }

    const team = teamMember.teams;

    // 2. Načti informace o pozývajícím uživateli
    const { data: inviterProfile, error: inviterError } = await supabase
      .from('user_profiles')
      .select('full_name, email')
      .eq('id', inviter_user_id)
      .single();

    if (inviterError || !inviterProfile) {
      throw new Error('Nepodařilo se načíst informace o pozývajícím uživateli');
    }

    // 3. Zkontroluj, zda již uživatel není členem týmu
    const { data: existingMember } = await supabase
      .from('team_members')
      .select('id, status')
      .eq('team_id', team_id)
      .eq('email', invitee_email)
      .single();

    if (existingMember) {
      if (existingMember.status === 'active') {
        throw new Error('Uživatel je již členem tohoto týmu');
      } else if (existingMember.status === 'pending') {
        throw new Error('Pozvánka pro tohoto uživatele již byla odeslána');
      }
    }

    // 4. Zkontroluj, zda již neexistuje nevyřízená pozvánka
    const { data: existingInvitation } = await supabase
      .from('team_invitations')
      .select('id, status, expires_at')
      .eq('team_id', team_id)
      .eq('invitee_email', invitee_email)
      .eq('status', 'pending')
      .single();

    if (existingInvitation) {
      const expiresAt = new Date(existingInvitation.expires_at);
      if (expiresAt > new Date()) {
        throw new Error('Aktivní pozvánka pro tohoto uživatele již existuje');
      }
    }

    // 5. Generuj bezpečný token pro pozvánku
    const invitationToken = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + expires_in_hours * 60 * 60 * 1000);

    // 6. Ulož pozvánku do databáze
    const { data: invitation, error: invitationError } = await supabase
      .from('team_invitations')
      .insert({
        team_id: team_id,
        inviter_user_id: inviter_user_id,
        invitee_email: invitee_email,
        role: role,
        invitation_token: invitationToken,
        expires_at: expiresAt.toISOString(),
        message: message,
        status: 'pending'
      })
      .select()
      .single();

    if (invitationError) {
      console.error('Database error:', invitationError);
      throw new Error('Nepodařilo se uložit pozvánku do databáze');
    }

    // 7. Připrav email s pozvánkou
    const acceptUrl = `https://mai.cz/teams/accept-invitation?token=${invitationToken}`;
    const declineUrl = `https://mai.cz/teams/decline-invitation?token=${invitationToken}`;

    const roleNames = {
      'owner': 'Vlastník',
      'admin': 'Administrátor',
      'member': 'Člen',
      'viewer': 'Pozorovatel'
    };

    const roleName = roleNames[role as keyof typeof roleNames] || 'Člen';

    const emailSubject = `Pozvánka do týmu ${team.name} na Mai.cz`;
    
    const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>Pozvánka do týmu</title>
        <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: white; padding: 30px; border: 1px solid #e1e5e9; }
            .footer { background: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; border: 1px solid #e1e5e9; border-top: none; }
            .button { display: inline-block; padding: 12px 24px; margin: 8px; text-decoration: none; border-radius: 6px; font-weight: bold; }
            .button-accept { background: #28a745; color: white; }
            .button-decline { background: #dc3545; color: white; }
            .team-info { background: #f8f9fa; padding: 15px; border-radius: 6px; margin: 20px 0; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🎉 Pozvánka do týmu</h1>
            </div>
            <div class="content">
                <p>Ahoj!</p>
                
                <p><strong>${inviterProfile.full_name || inviterProfile.email}</strong> tě zve do týmu na platformě Mai.cz:</p>
                
                <div class="team-info">
                    <h3>📋 ${team.name}</h3>
                    <p><strong>Role:</strong> ${roleName}</p>
                    ${team.description ? `<p><strong>Popis:</strong> ${team.description}</p>` : ''}
                    ${message ? `<p><strong>Zpráva:</strong> ${message}</p>` : ''}
                </div>
                
                <p>Jako ${roleName.toLowerCase()} týmu budeš moci:</p>
                <ul>
                    ${role === 'owner' ? '<li>Spravovat všechny aspekty týmu</li><li>Přidávat a odebírat členy</li><li>Měnit nastavení týmu</li>' : ''}
                    ${role === 'admin' ? '<li>Spravovat členy týmu</li><li>Přidávat nové členy</li><li>Upravovat projekty</li>' : ''}
                    ${role === 'member' ? '<li>Spolupracovat na projektech</li><li>Přispívat do diskuzí</li><li>Používat týmové nástroje</li>' : ''}
                    ${role === 'viewer' ? '<li>Prohlížet týmový obsah</li><li>Sledovat pokrok projektů</li>' : ''}
                </ul>
                
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${acceptUrl}" class="button button-accept">✅ Přijmout pozvánku</a>
                    <a href="${declineUrl}" class="button button-decline">❌ Odmítnout</a>
                </div>
                
                <p><small>Tato pozvánka vyprší ${expiresAt.toLocaleDateString('cs-CZ')} v ${expiresAt.toLocaleTimeString('cs-CZ')}.</small></p>
            </div>
            <div class="footer">
                <p>Toto je automaticky generovaný email z platformy <strong>Mai.cz</strong></p>
                <p>Pokud jsi tuto pozvánku neočekával/a, můžeš ji bezpečně ignorovat.</p>
            </div>
        </div>
    </body>
    </html>`;

    // 8. Odešli email přes Resend
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Mai.cz <noreply@mai.cz>',
        to: [invitee_email],
        subject: emailSubject,
        html: emailHtml,
      }),
    });

    if (!emailResponse.ok) {
      const errorData = await emailResponse.text();
      console.error('Email sending error:', errorData);
      
      // Označit pozvánku jako neúspěšnou
      await supabase
        .from('team_invitations')
        .update({ status: 'failed' })
        .eq('id', invitation.id);
      
      throw new Error('Nepodařilo se odeslat email s pozvánkou');
    }

    const emailData = await emailResponse.json();

    // 9. Aktualizuj pozvánku s email ID
    await supabase
      .from('team_invitations')
      .update({ 
        email_id: emailData.id,
        status: 'sent' 
      })
      .eq('id', invitation.id);

    console.log(`Team invitation sent successfully: ${invitation.id}`);

    // 10. Formátování odpovědi
    const result = {
      success: true,
      invitation: {
        id: invitation.id,
        team_id: team_id,
        team_name: team.name,
        invitee_email: invitee_email,
        role: role,
        role_name: roleName,
        inviter_name: inviterProfile.full_name || inviterProfile.email,
        expires_at: expiresAt.toISOString(),
        invitation_token: invitationToken,
        status: 'sent'
      },
      email: {
        id: emailData.id,
        subject: emailSubject,
        sent_at: new Date().toISOString()
      },
      type: 'team_invitation'
    };

    return new Response(
      JSON.stringify(result),
      { 
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        }
      }
    );

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Nastala neočekávaná chyba'
      }),
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        }
      }
    );
  }
}); 