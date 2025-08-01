import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Create Supabase client
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    );

    // Get current user from auth token
    const authHeader = req.headers.get('Authorization')!;
    const token = authHeader.replace('Bearer ', '');
    const { data: { user } } = await supabaseClient.auth.getUser(token);

    if (!user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { 
          status: 401, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    // Check if user is admin
    const { data: userRole } = await supabaseClient
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .single();

    if (userRole?.role !== 'admin') {
      return new Response(
        JSON.stringify({ error: 'Forbidden: Admin access required' }),
        { 
          status: 403, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    // Get all users with their auth data using admin API
    const { data: { users: authUsers }, error: authError } = await supabaseClient.auth.admin.listUsers();
    
    if (authError) {
      console.error('Error fetching auth users:', authError);
      return new Response(
        JSON.stringify({ error: 'Failed to fetch users' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    // Get user roles
    const { data: userRoles } = await supabaseClient
      .from('user_roles')
      .select('user_id, role, created_at');

    // Get onboarding data for all users
    const { data: onboardingData } = await supabaseClient
      .from('user_onboarding')
      .select('user_id, use_cases, problems_expectations, company_info, phone_number, completed_at, user_industry, ai_preference, ai_savviness');

    // Combine all data
    const enrichedUsers = authUsers.map(authUser => {
      const roleData = userRoles?.find(r => r.user_id === authUser.id);
      const onboarding = onboardingData?.find(o => o.user_id === authUser.id);

      return {
        id: authUser.id,
        email: authUser.email,
        created_at: roleData?.created_at || authUser.created_at,
        role: roleData?.role || 'user',
        first_name: authUser.user_metadata?.first_name,
        last_name: authUser.user_metadata?.last_name,
        company: authUser.user_metadata?.company,
        website: authUser.user_metadata?.website,
        phone: authUser.user_metadata?.phone,
        avatar_url: authUser.user_metadata?.avatar_url,
        // Onboarding data
        use_cases: onboarding?.use_cases,
        problems_expectations: onboarding?.problems_expectations,
        company_info: onboarding?.company_info,
        onboarding_phone: onboarding?.phone_number,
        onboarding_completed_at: onboarding?.completed_at,
        user_industry: onboarding?.user_industry,
        ai_preference: onboarding?.ai_preference,
        ai_savviness: onboarding?.ai_savviness,
      };
    });

    return new Response(
      JSON.stringify({ users: enrichedUsers }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );

  } catch (error) {
    console.error('Function error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
}); 