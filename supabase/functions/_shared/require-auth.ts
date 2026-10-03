import { createClient, type SupabaseClient, type User } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Content-Type': 'application/json',
};

function jsonError(status: number, error: string) {
  return new Response(JSON.stringify({ success: false, error }), {
    status,
    headers: corsHeaders,
  });
}

export async function requireUser(req: Request): Promise<{
  user: User;
  supabase: SupabaseClient;
  error: null;
} | {
  user: null;
  supabase: null;
  error: Response;
}> {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader) {
    return { user: null, supabase: null, error: jsonError(401, 'Unauthorized') };
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );

  const token = authHeader.replace('Bearer ', '');
  const { data: { user }, error } = await supabase.auth.getUser(token);

  if (error || !user) {
    return { user: null, supabase: null, error: jsonError(401, 'Unauthorized') };
  }

  return { user, supabase, error: null };
}

export async function requireAdmin(req: Request): Promise<{
  user: User;
  supabase: SupabaseClient;
  error: null;
} | {
  user: null;
  supabase: null;
  error: Response;
}> {
  const result = await requireUser(req);
  if (result.error) return result;

  const { data: userRole } = await result.supabase
    .from('user_roles')
    .select('role')
    .eq('user_id', result.user.id)
    .single();

  if (userRole?.role !== 'admin') {
    return {
      user: null,
      supabase: null,
      error: jsonError(403, 'Forbidden: Admin access required'),
    };
  }

  return result;
}
