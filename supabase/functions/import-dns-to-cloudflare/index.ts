import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

async function __requireUser(req) {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader) {
    return { error: new Response(JSON.stringify({ success: false, error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } }) };
  }
  const supabase = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
  const token = authHeader.replace('Bearer ', '');
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) {
    return { error: new Response(JSON.stringify({ success: false, error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } }) };
  }
  return { user, supabase };
}

async function __requireAdmin(req) {
  const result = await __requireUser(req);
  if (result.error) return result;
  const { data: userRole } = await result.supabase.from('user_roles').select('role').eq('user_id', result.user.id).single();
  if (userRole?.role !== 'admin') {
    return { error: new Response(JSON.stringify({ success: false, error: 'Forbidden: Admin access required' }), { status: 403, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } }) };
  }
  return result;
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const CLOUDFLARE_API_TOKEN = Deno.env.get('CLOUDFLARE_API_TOKEN');
const CLOUDFLARE_ZONE_ID = Deno.env.get('CLOUDFLARE_ZONE_ID');
const CLOUDFLARE_API_BASE = 'https://api.cloudflare.com/client/v4';

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const auth = await __requireAdmin(req);
    if (auth.error) return auth.error;

    const body = await req.json();
    const records = body.records;

    if (!CLOUDFLARE_API_TOKEN || !CLOUDFLARE_ZONE_ID) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Cloudflare credentials not configured' 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    if (!records || !Array.isArray(records)) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Records array is required' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log(`Starting import of ${records.length} DNS records...`);

    const results = {
      success: [],
      failed: [],
      skipped: []
    };

    for (const record of records) {
      try {
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const result = await importRecord(record);
        
        if (result.success) {
          results.success.push({
            name: record.name,
            type: record.type
          });
          console.log(`✅ Imported: ${record.name} (${record.type})`);
        } else {
          results.failed.push({
            name: record.name,
            type: record.type,
            error: result.error
          });
          console.error(`❌ Failed: ${record.name} (${record.type}) - ${result.error}`);
        }
      } catch (error) {
        results.failed.push({
          name: record.name,
          type: record.type,
          error: error.message
        });
        console.error(`❌ Error: ${record.name} (${record.type}) - ${error.message}`);
      }
    }

    console.log(`Import complete: ${results.success.length} success, ${results.failed.length} failed`);

    return new Response(JSON.stringify({
      success: true,
      summary: {
        total: records.length,
        imported: results.success.length,
        failed: results.failed.length,
        skipped: results.skipped.length
      },
      results: results
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Import error:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message || 'Chyba při importu'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

async function importRecord(record: any) {
  try {
    const data: any = {
      type: record.type,
      name: record.name,
      content: record.content,
      ttl: record.ttl || 1,
      comment: record.comment || ''
    };

    if (record.type === 'MX' && record.priority) {
      data.priority = record.priority;
    }

    const response = await fetch(
      `${CLOUDFLARE_API_BASE}/zones/${CLOUDFLARE_ZONE_ID}/dns_records`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${CLOUDFLARE_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      return {
        success: false,
        error: result.errors?.[0]?.message || 'Unknown error'
      };
    }

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}
