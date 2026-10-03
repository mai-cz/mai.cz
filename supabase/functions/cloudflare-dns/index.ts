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
    const auth = await __requireUser(req);
    if (auth.error) return auth.error;

    const body = await req.json();
    const action = body.action;

    if (!CLOUDFLARE_API_TOKEN || !CLOUDFLARE_ZONE_ID) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Cloudflare credentials not configured' 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    let result;

    switch (action) {
      case 'list':
        result = await listDNSRecords();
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
        result = await addDNSRecord(subdomain, ttl, type, rdata, auth_comment);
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
        result = await deleteDNSRecord(row_id);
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
    console.error('Cloudflare API Error:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message || 'Chyba při komunikaci s Cloudflare API'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

async function callCloudflareAPI(endpoint: string, method: string = 'GET', data?: any) {
  const url = `${CLOUDFLARE_API_BASE}${endpoint}`;
  
  const options: RequestInit = {
    method,
    headers: {
      'Authorization': `Bearer ${CLOUDFLARE_API_TOKEN}`,
      'Content-Type': 'application/json',
    },
  };

  if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
    options.body = JSON.stringify(data);
  }

  console.log(`Cloudflare API ${method} ${endpoint}`);

  const response = await fetch(url, options);
  const result = await response.json();

  if (!response.ok || !result.success) {
    console.error('Cloudflare API error:', result);
    throw new Error(result.errors?.[0]?.message || 'Cloudflare API error');
  }

  return result;
}

async function listDNSRecords() {
  try {
    const result = await callCloudflareAPI(
      `/zones/${CLOUDFLARE_ZONE_ID}/dns_records?per_page=1000`
    );

    const records = result.result.map((record: any) => ({
      ID: record.id,
      name: record.name.replace('.mai.cz', ''), // Remove domain suffix
      ttl: record.ttl,
      rdtype: record.type,
      rdata: record.content,
      changed_date: record.modified_on,
      author_comment: record.comment || ''
    }));

    console.log(`Found ${records.length} DNS records`);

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
  subdomain: string,
  ttl: number,
  type: string,
  rdata: string,
  auth_comment?: string
) {
  try {
    const fullName = subdomain === '@' ? 'mai.cz' : `${subdomain}.mai.cz`;
    
    const data = {
      type: type,
      name: fullName,
      content: rdata,
      ttl: ttl,
      comment: auth_comment || `Added via Mai.cz AI Webař at ${new Date().toISOString()}`
    };

    await callCloudflareAPI(
      `/zones/${CLOUDFLARE_ZONE_ID}/dns_records`,
      'POST',
      data
    );

    console.log(`Added DNS record: ${fullName} (${type})`);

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

async function deleteDNSRecord(recordId: string) {
  try {
    await callCloudflareAPI(
      `/zones/${CLOUDFLARE_ZONE_ID}/dns_records/${recordId}`,
      'DELETE'
    );

    console.log(`Deleted DNS record: ${recordId}`);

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
