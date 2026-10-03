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

    const body = await req.json();
    const action = body.action;
    const domain = body.domain || 'mai.cz';

    if (!WEDOS_WAPI_USER || !WEDOS_WAPI_PASSWORD) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'WAPI credentials not configured' 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    let result;

    switch (action) {
      case 'list':
        result = await listDNSRecords(domain);
        break;
      
      case 'add':
        const { subdomain, ttl, type, rdata, auth_comment } = body;
        if (!subdomain || !ttl || !type || !rdata) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'Chybí povinné parametry (subdomain, ttl, type, rdata)' 
          }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          });
        }
        result = await addDNSRecord(domain, subdomain, ttl, type, rdata, auth_comment);
        break;
      
      case 'delete':
        const { row_id } = body;
        if (!row_id) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'Chybí row_id' 
          }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          });
        }
        result = await deleteDNSRecord(domain, row_id);
        break;
      
      case 'commit':
        result = await commitDNSChanges(domain);
        break;
      
      default:
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'Neznámá akce' 
        }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }

    return new Response(JSON.stringify(result), {
      status: result.success ? 200 : 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('WAPI Error:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message || 'Chyba při komunikaci s WAPI'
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
  
  console.log(`Generated auth for hour: ${currentHour}`);
  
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

  console.log(`WAPI Request: ${command}`, JSON.stringify(data));

  const response = await fetch(WAPI_PROXY_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      request: JSON.stringify(requestBody)
    })
  });

  if (!response.ok) {
    throw new Error(`WAPI HTTP error: ${response.status}`);
  }

  const result = await response.json();
  
  console.log(`WAPI Response: ${command}`, JSON.stringify(result));

  return result.response;
}

async function listDNSRecords(domain: string) {
  try {
    const response = await callWAPI('dns-rows-list', { domain });

    console.log('DNS rows list response code:', response.code);

    if (response.code !== 1000) {
      return {
        success: false,
        error: `WAPI error ${response.code}: ${response.result}`
      };
    }

    const records = [];
    if (response.data && response.data.row && Array.isArray(response.data.row)) {
      console.log(`Found ${response.data.row.length} DNS records`);
      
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

    console.log(`Total records parsed: ${records.length}`);

    return {
      success: true,
      records: records
    };
  } catch (error) {
    console.error('List DNS records error:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

async function addDNSRecord(
  domain: string, 
  subdomain: string, 
  ttl: number, 
  type: string, 
  rdata: string,
  auth_comment?: string
) {
  try {
    const response = await callWAPI('dns-row-add', {
      domain,
      name: subdomain,
      ttl: ttl.toString(),
      type,
      rdata,
      auth_comment: auth_comment || `Added via Mai.cz AI Webař at ${new Date().toISOString()}`
    });

    if (response.code !== 1000) {
      return {
        success: false,
        error: `WAPI error ${response.code}: ${response.result}`
      };
    }

    return {
      success: true
    };
  } catch (error) {
    console.error('Add DNS record error:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

async function deleteDNSRecord(domain: string, row_id: string) {
  try {
    console.log(`Deleting DNS record: ${row_id}`);
    
    const response = await callWAPI('dns-row-delete', {
      domain,
      row_id
    });

    if (response.code !== 1000) {
      return {
        success: false,
        error: `WAPI error ${response.code}: ${response.result}`
      };
    }

    console.log(`Successfully deleted DNS record: ${row_id}`);

    return {
      success: true
    };
  } catch (error) {
    console.error('Delete DNS record error:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

async function commitDNSChanges(domain: string) {
  try {
    const response = await callWAPI('dns-domain-commit', {
      name: domain
    });

    if (response.code !== 1000) {
      return {
        success: false,
        error: `WAPI error ${response.code}: ${response.result}`
      };
    }

    return {
      success: true
    };
  } catch (error) {
    console.error('Commit DNS changes error:', error);
    return {
      success: false,
      error: error.message
    };
  }
}
