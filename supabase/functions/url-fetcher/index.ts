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
    const auth = await __requireUser(req);
    if (auth.error) return auth.error;

    const { 
      url,
      method = 'GET',
      headers: requestHeaders = {},
      body = null,
      timeout = 30000,
      follow_redirects = true,
      max_redirects = 5,
      return_type = 'auto' // 'text', 'json', 'blob', 'auto'
    } = await req.json();

    if (!url) {
      return new Response(
        JSON.stringify({ error: 'URL je povinné' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    // Validace URL
    let targetUrl: URL;
    try {
      targetUrl = new URL(url);
    } catch (error) {
      return new Response(
        JSON.stringify({ error: 'Neplatná URL adresa' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    // Bezpečnostní kontroly
    const allowedProtocols = ['http:', 'https:'];
    if (!allowedProtocols.includes(targetUrl.protocol)) {
      return new Response(
        JSON.stringify({ error: 'Podporované jsou pouze HTTP a HTTPS protokoly' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    // Blokování lokálních / metadata adres
    const hostname = targetUrl.hostname.toLowerCase();
    const blockedHosts = [
      'localhost',
      '127.0.0.1',
      '0.0.0.0',
      '::1',
      '169.254.169.254',
      'metadata.google.internal',
    ];

    const isPrivateIp =
      blockedHosts.includes(hostname) ||
      hostname.startsWith('192.168.') ||
      hostname.startsWith('10.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(hostname) ||
      hostname.startsWith('169.254.') ||
      hostname.endsWith('.local') ||
      hostname.endsWith('.internal');

    if (isPrivateIp) {
      return new Response(
        JSON.stringify({ error: 'Přístup k lokálním adresám není povolen' }),
        { 
          status: 403,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    console.log(`Fetching URL: ${method} ${url}`);

    // Sestavení fetch requestu
    const fetchOptions: RequestInit = {
      method: method.toUpperCase(),
      headers: {
        'User-Agent': 'Mai.cz-Bot/1.0',
        ...requestHeaders
      },
      redirect: follow_redirects ? 'follow' : 'manual',
      signal: AbortSignal.timeout(timeout)
    };

    // Přidání body pro POST/PUT/PATCH
    if (body && ['POST', 'PUT', 'PATCH'].includes(method.toUpperCase())) {
      if (typeof body === 'string') {
        fetchOptions.body = body;
      } else {
        fetchOptions.body = JSON.stringify(body);
        fetchOptions.headers = {
          ...fetchOptions.headers,
          'Content-Type': 'application/json'
        };
      }
    }

         let redirectCount = 0;
     let currentUrl = url;
     let response: Response = new Response();

    // Manuální sledování redirectů pokud je potřeba
    while (redirectCount <= max_redirects) {
      try {
        response = await fetch(currentUrl, fetchOptions);
        
        // Pokud je automatické sledování redirectů vypnuté
        if (!follow_redirects && [301, 302, 303, 307, 308].includes(response.status)) {
          const location = response.headers.get('location');
          if (location && redirectCount < max_redirects) {
            redirectCount++;
            currentUrl = new URL(location, currentUrl).href;
            continue;
          }
        }
        
        break;
      } catch (error) {
        if (error.name === 'TimeoutError') {
          throw new Error(`Timeout při načítání URL (${timeout}ms)`);
        }
        throw error;
      }
    }

    if (redirectCount > max_redirects) {
      throw new Error(`Příliš mnoho přesměrování (max: ${max_redirects})`);
    }

    // Informace o odpovědi
    const responseInfo = {
      status: response.status,
      statusText: response.statusText,
      headers: Object.fromEntries(response.headers.entries()),
      url: response.url,
      redirected: response.redirected,
      redirect_count: redirectCount
    };

    // Detekce typu obsahu
    const contentType = response.headers.get('content-type') || '';
    const contentLength = response.headers.get('content-length');
    
    // Omezení velikosti (10MB)
    const maxSize = 10 * 1024 * 1024;
    if (contentLength && parseInt(contentLength) > maxSize) {
      throw new Error(`Soubor je příliš velký (max: ${maxSize / 1024 / 1024}MB)`);
    }

    let responseData: any;
    let detectedType = 'text';

    // Automatická detekce typu odpovědi
    if (return_type === 'auto') {
      if (contentType.includes('application/json')) {
        detectedType = 'json';
      } else if (contentType.includes('text/')) {
        detectedType = 'text';
      } else if (contentType.includes('image/') || 
                 contentType.includes('video/') || 
                 contentType.includes('audio/') ||
                 contentType.includes('application/octet-stream')) {
        detectedType = 'blob';
      } else {
        detectedType = 'text';
      }
    } else {
      detectedType = return_type;
    }

    // Zpracování odpovědi podle typu
    try {
      switch (detectedType) {
        case 'json':
          responseData = await response.json();
          break;
        case 'blob':
          const blob = await response.blob();
          const arrayBuffer = await blob.arrayBuffer();
          responseData = {
            type: 'blob',
            size: arrayBuffer.byteLength,
            content_type: contentType,
            data: Array.from(new Uint8Array(arrayBuffer)).slice(0, 1000) // Pouze první 1000 bytů pro ukázku
          };
          break;
        case 'text':
        default:
          responseData = await response.text();
          break;
      }
    } catch (error) {
      throw new Error(`Chyba při parsování odpovědi jako ${detectedType}: ${error.message}`);
    }

    // Formátování výsledku
    let result = `🌐 URL FETCHER VÝSLEDEK\n\n`;
    result += `🔗 URL: ${url}\n`;
    result += `📊 Status: ${responseInfo.status} ${responseInfo.statusText}\n`;
    result += `📄 Content-Type: ${contentType || 'neznámý'}\n`;
    result += `📏 Content-Length: ${contentLength || 'neznámá'}\n`;
    result += `🔄 Redirected: ${responseInfo.redirected ? 'Ano' : 'Ne'}\n`;
    if (responseInfo.redirected) {
      result += `🔄 Redirect Count: ${responseInfo.redirect_count}\n`;
      result += `🎯 Final URL: ${responseInfo.url}\n`;
    }
    result += `⏱️ Timeout: ${timeout}ms\n`;
    result += `📝 Return Type: ${detectedType}\n\n`;

    if (detectedType === 'text' && typeof responseData === 'string') {
      const preview = responseData.length > 500 ? 
        responseData.substring(0, 500) + '...' : responseData;
      result += `📄 OBSAH (preview):\n${preview}\n\n`;
    } else if (detectedType === 'json') {
      result += `📋 JSON STRUKTURA:\n${JSON.stringify(responseData, null, 2).substring(0, 1000)}${JSON.stringify(responseData, null, 2).length > 1000 ? '...' : ''}\n\n`;
    } else if (detectedType === 'blob') {
      result += `📦 BINARY DATA:\n`;
      result += `- Size: ${(responseData as any).size} bytes\n`;
      result += `- Type: ${(responseData as any).content_type}\n\n`;
    }

    result += `💡 Tip: Tato funkce obchází CORS omezení a umožňuje přístup k externím API.`;

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: result,
        response_info: responseInfo,
        data: responseData,
        detected_type: detectedType,
        content_type: contentType,
        final_url: responseInfo.url,
        type: 'url_fetch'
      }),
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