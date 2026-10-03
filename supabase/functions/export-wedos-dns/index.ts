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

const WEDOS_WAPI_USER = Deno.env.get('WEDOS_WAPI_USER');
const WEDOS_WAPI_PASSWORD = Deno.env.get('WEDOS_WAPI_PASSWORD');
const WAPI_PROXY_URL = 'http://46.36.36.196:3000/wapi';

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const auth = await __requireAdmin(req);
    if (auth.error) return auth.error;

    if (!WEDOS_WAPI_USER || !WEDOS_WAPI_PASSWORD) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'WAPI credentials not configured' 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const wedosRecords = await listWedosDNSRecords();
    
    if (!wedosRecords.success) {
      return new Response(JSON.stringify(wedosRecords), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const cloudflareImport = convertToCloudflareFormat(wedosRecords.records);

    return new Response(JSON.stringify({
      success: true,
      wedos_records: wedosRecords.records,
      cloudflare_import: cloudflareImport,
      total_records: wedosRecords.records.length
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Export error:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message || 'Chyba při exportu'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

async function generateWAPIAuth(): Promise<string> {
  const encoder = new TextEncoder();
  
  const passwordHash = await crypto.subtle.digest(
    'SHA-1',
    encoder.encode(WEDOS_WAPI_PASSWORD)
  );
  const passwordHashHex = Array.from(new Uint8Array(passwordHash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
  
  const pragueTime = new Date().toLocaleString('en-US', { 
    timeZone: 'Europe/Prague',
    hour: '2-digit',
    hour12: false 
  });
  const currentHour = pragueTime.split(':')[0];
  
  const authString = `${WEDOS_WAPI_USER}${passwordHashHex}${currentHour}`;
  
  const authHash = await crypto.subtle.digest(
    'SHA-1',
    encoder.encode(authString)
  );
  const authHashHex = Array.from(new Uint8Array(authHash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
  
  return authHashHex;
}

async function callWAPI(command: string, data: any) {
  const clTRID = crypto.randomUUID();
  const auth = await generateWAPIAuth();
  
  const requestBody = {
    request: {
      user: WEDOS_WAPI_USER,
      auth: auth,
      command: command,
      clTRID: clTRID,
      data: data
    }
  };

  const response = await fetch(WAPI_PROXY_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      request: `request=${encodeURIComponent(JSON.stringify(requestBody))}`
    })
  });

  if (!response.ok) {
    throw new Error(`WAPI HTTP error: ${response.status}`);
  }

  const result = await response.json();
  return result.response;
}

async function listWedosDNSRecords() {
  try {
    const response = await callWAPI('dns-rows-list', { domain: 'mai.cz' });

    if (response.code !== 1000) {
      return {
        success: false,
        error: `WAPI error ${response.code}: ${response.result}`
      };
    }

    const records = [];
    if (response.data && response.data.row && Array.isArray(response.data.row)) {
      response.data.row.forEach((record: any) => {
        records.push({
          ID: record.ID,
          name: record.name || '',
          ttl: parseInt(record.ttl) || 3600,
          rdtype: record.rdtype,
          rdata: record.rdata,
          changed_date: record.changed_date,
          author_comment: record.author_comment || ''
        });
      });
    }

    return {
      success: true,
      records: records
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

function convertToCloudflareFormat(wedosRecords: any[]) {
  return wedosRecords.map(record => {
    const fullName = record.name ? `${record.name}.mai.cz` : 'mai.cz';
    
    return {
      type: record.rdtype,
      name: fullName,
      content: record.rdata,
      ttl: record.ttl === 0 ? 1 : record.ttl, // Cloudflare: 1 = auto, Wedos: 0 = auto
      comment: record.author_comment || `Imported from Wedos on ${new Date().toISOString()}`
    };
  });
}
