import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const supabaseUrl = Deno.env.get('SUPABASE_URL');
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const supabase = createClient(supabaseUrl!, supabaseServiceKey!);

interface Screenshot {
  url: string;
  page_type: 'landing' | 'about' | 'services' | 'contact' | 'other';
  device_type: 'desktop' | 'mobile' | 'tablet';
  storage_url: string;
  width: number;
  height: number;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const urls = body.urls || [];
    const userId = body.user_id;
    const captureScreenshots = body.capture_screenshots ?? false;
    const screenshotDevices = body.screenshot_devices ?? ['desktop', 'mobile'];

    if (urls.length === 0) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'URL je povinná' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log('Starting analysis for:', urls[0]);
    const startTime = Date.now();

    // Scraping všech URLs
    console.log('🔍 Scraping URLs...');
    const scrapedData = await scrapeUrls(urls);
    
    if (scrapedData.length === 0) {
      throw new Error('Nepodařilo se získat data z žádné URL');
    }

    // AI analýza pomocí OpenRouter + Gemini Flash 2.0
    console.log('🤖 Running AI analysis...');
    const businessAnalysis = await analyzeBusinessWithAI(scrapedData);

    // Vytvoření screenshotů
    let screenshots: Screenshot[] = [];
    if (captureScreenshots) {
      console.log('📸 Capturing screenshots...');
      try {
        screenshots = await takeScreenshots(urls, screenshotDevices);
        console.log(`✅ Captured ${screenshots.length} screenshots`);
      } catch (screenshotError) {
        console.error('⚠️ Screenshot error:', screenshotError);
      }
    }

    // Uložení do databáze
    const analysisId = crypto.randomUUID();
    
    const { error: insertError } = await supabase
      .from('business_analyses')
      .insert({
        id: analysisId,
        user_id: userId,
        business_name: businessAnalysis.business_name || 'Neznámá firma',
        industry: businessAnalysis.industry || 'Neurčeno',
        location: businessAnalysis.location || 'Neurčeno',
        analysis_data: businessAnalysis,
        source_urls: urls,
        screenshot_count: screenshots.length,
        analysis_metadata: {
          total_pages_analyzed: scrapedData.length,
          analysis_time: Date.now() - startTime,
          confidence_score: 85,
          last_updated: new Date().toISOString()
        }
      });

    if (insertError) {
      console.error('DB error:', insertError);
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Chyba při ukládání: ' + insertError.message 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // Uložení screenshotů do databáze
    if (screenshots.length > 0) {
      console.log('💾 Saving screenshots to DB...');
      const screenshotRecords = screenshots.map(ss => ({
        analysis_id: analysisId,
        url: ss.url,
        page_type: ss.page_type,
        device_type: ss.device_type,
        storage_url: ss.storage_url,
        width: ss.width,
        height: ss.height
      }));

      const { error: screenshotError } = await supabase
        .from('business_screenshots')
        .insert(screenshotRecords);

      if (screenshotError) {
        console.error('⚠️ Screenshot DB error:', screenshotError);
      } else {
        console.log('✅ Screenshots saved to DB');
      }
    }

    console.log('Analysis saved:', analysisId);

    return new Response(JSON.stringify({
      success: true,
      analysis_id: analysisId,
      business_analysis: businessAnalysis,
      screenshots: screenshots,
      metadata: {
        total_pages_analyzed: scrapedData.length,
        analysis_time: Date.now() - startTime,
        confidence_score: 85,
        screenshot_count: screenshots.length
      }
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message || 'Chyba'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

async function scrapeUrls(urls: string[]): Promise<Array<{ url: string; html: string; title: string }>> {
  const results = [];
  
  for (const url of urls) {
    try {
      console.log(`📄 Scraping: ${url}`);
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        },
        signal: AbortSignal.timeout(30000)
      });
      
      if (!response.ok) {
        console.error(`Failed to fetch ${url}: ${response.status}`);
        continue;
      }
      
      const html = await response.text();
      const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
      const title = titleMatch ? titleMatch[1].trim() : 'Bez názvu';
      
      results.push({ url, html, title });
      console.log(`✅ Scraped: ${title}`);
    } catch (error) {
      console.error(`Error scraping ${url}:`, error.message);
    }
  }
  
  return results;
}

async function analyzeBusinessWithAI(scrapedData: Array<{ url: string; html: string; title: string }>) {
  const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
  
  if (!OPENROUTER_API_KEY) {
    console.warn('⚠️ OPENROUTER_API_KEY not configured - using basic extraction');
    return extractBasicInfo(scrapedData[0].html, scrapedData[0].url);
  }

  // Příprava dat pro AI - zkrácený HTML pro rychlejší zpracování
  const htmlContent = scrapedData.map(data => {
    // Extrahuj jen důležité části HTML
    const cleanHtml = data.html
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '') // Odstraň scripty
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')   // Odstraň styly
      .replace(/<!--[\s\S]*?-->/g, '')                   // Odstraň komentáře
      .substring(0, 8000);                               // Max 8000 znaků
    
    return `URL: ${data.url}\nTITLE: ${data.title}\n\nHTML:\n${cleanHtml}`;
  }).join('\n\n---\n\n');

  const prompt = `Analyzuj následující webové stránky firmy a extrahuj strukturované business informace.

${htmlContent}

Vrať odpověď POUZE jako validní JSON objekt v tomto formátu:
{
  "business_name": "název firmy",
  "industry": "odvětví/obor podnikání",
  "location": "město, kraj nebo region",
  "services": ["služba 1", "služba 2", "služba 3"],
  "usp": ["unikátní prodejní argument 1", "USP 2", "USP 3"],
  "contact": {
    "phone": "telefon",
    "email": "email",
    "address": "adresa",
    "website": "web",
    "social_media": {
      "facebook": "url",
      "instagram": "url",
      "linkedin": "url"
    }
  },
  "process": ["krok 1 procesu", "krok 2", "krok 3"]
}

DŮLEŽITÉ:
- Vrať POUZE JSON objekt, žádný další text
- Pokud nějakou informaci nenajdeš, použij null nebo prázdné pole []
- Buď konkrétní a přesný
- Extrahuj reálné hodnoty z HTML obsahu`;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Analytik'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'Jsi expert na business analýzu a web scraping. Tvým úkolem je extrahovat strukturované informace o firmách z HTML obsahu jejich webových stránek.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.3,
      }),
      signal: AbortSignal.timeout(25000) // Timeout 25s pro AI request
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', response.status, errorText);
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content;

    if (!aiResponse) {
      console.error('AI returned empty response');
      throw new Error('AI nevrátila odpověď');
    }

    console.log('AI response received, parsing JSON...');

    // Extrakce JSON z odpovědi
    let jsonMatch = aiResponse.match(/```json\s*([\s\S]*?)\s*```/);
    if (!jsonMatch) {
      jsonMatch = aiResponse.match(/```\s*([\s\S]*?)\s*```/);
    }
    
    const jsonStr = jsonMatch ? jsonMatch[1] : aiResponse;
    
    try {
      const analysis = JSON.parse(jsonStr.trim());
      console.log('✅ AI analysis completed successfully');
      return analysis;
    } catch (parseError) {
      console.error('JSON parse error:', parseError.message);
      console.error('AI response was:', aiResponse.substring(0, 500));
      throw parseError;
    }

  } catch (error) {
    console.error('AI analysis error:', error.message);
    console.log('⚠️ Falling back to basic extraction');
    return extractBasicInfo(scrapedData[0].html, scrapedData[0].url);
  }
}

function extractBasicInfo(html: string, url: string) {
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : 'Bez názvu';
  
  const emailMatch = html.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/);
  const phoneMatch = html.match(/(\+?\d{3}[\s-]?\d{3}[\s-]?\d{3}[\s-]?\d{3})/);
  
  return {
    business_name: title,
    industry: null,
    location: null,
    services: [],
    usp: [],
    contact: {
      email: emailMatch ? emailMatch[0] : null,
      phone: phoneMatch ? phoneMatch[0] : null,
      website: url,
      address: null,
      social_media: {}
    },
    process: []
  };
}

async function takeScreenshots(
  urls: string[],
  devices: ('desktop' | 'mobile' | 'tablet')[]
): Promise<Screenshot[]> {
  const screenshots: Screenshot[] = [];
  const apiKey = Deno.env.get('SCREENSHOTONE_API_KEY');
  
  if (!apiKey) {
    console.warn('⚠️ SCREENSHOTONE_API_KEY not configured - using mock screenshots');
    
    // Mock screenshots pro testování
    const viewportSettings = {
      desktop: { width: 1920, height: 1080 },
      mobile: { width: 390, height: 844 },
      tablet: { width: 768, height: 1024 }
    };
    
    for (const url of urls) {
      for (const device of devices) {
        const viewport = viewportSettings[device];
        screenshots.push({
          url,
          page_type: detectPageType(url),
          device_type: device,
          storage_url: `https://via.placeholder.com/${viewport.width}x${viewport.height}/4F46E5/FFFFFF?text=${device}+screenshot`,
          width: viewport.width,
          height: viewport.height
        });
      }
    }
    
    return screenshots;
  }

  const viewportSettings = {
    desktop: { width: 1920, height: 1080 },
    mobile: { width: 390, height: 844 },
    tablet: { width: 768, height: 1024 }
  };

  for (const url of urls) {
    for (const device of devices) {
      try {
        const viewport = viewportSettings[device];
        
        const screenshotUrl = `https://api.screenshotone.com/take?` +
          `access_key=${apiKey}&` +
          `url=${encodeURIComponent(url)}&` +
          `viewport_width=${viewport.width}&` +
          `viewport_height=${viewport.height}&` +
          `full_page=true&` +
          `format=png&` +
          `device_scale_factor=1&` +
          `block_ads=true&` +
          `block_cookie_banners=true&` +
          `block_trackers=true`;

        console.log(`📸 Capturing ${device} for ${url}`);
        
        const response = await fetch(screenshotUrl, {
          signal: AbortSignal.timeout(45000)
        });
        
        if (!response.ok) {
          console.error(`Screenshot API error: ${response.status}`);
          continue;
        }

        const blob = await response.blob();
        const buffer = await blob.arrayBuffer();
        
        const timestamp = Date.now();
        const hostname = new URL(url).hostname.replace(/[^a-z0-9]/gi, '-');
        const filename = `analytik/${timestamp}_${device}_${hostname}.png`;
        
        console.log(`📤 Uploading: ${filename}`);
        
        const { error: uploadError } = await supabase.storage
          .from('public-images')
          .upload(filename, buffer, {
            contentType: 'image/png',
            cacheControl: '3600',
            upsert: false
          });

        if (uploadError) {
          console.error('Upload error:', uploadError);
          continue;
        }

        const { data: urlData } = supabase.storage
          .from('public-images')
          .getPublicUrl(filename);

        if (!urlData?.publicUrl) {
          console.error('Failed to get public URL');
          continue;
        }

        screenshots.push({
          url,
          page_type: detectPageType(url),
          device_type: device,
          storage_url: urlData.publicUrl,
          width: viewport.width,
          height: viewport.height
        });

        console.log(`✅ Screenshot saved: ${device}`);
        
      } catch (error) {
        console.error(`Screenshot error for ${url} (${device}):`, error.message);
      }
    }
  }

  return screenshots;
}

function detectPageType(url: string): 'landing' | 'about' | 'services' | 'contact' | 'other' {
  try {
    const urlLower = url.toLowerCase();
    
    if (urlLower.includes('/o-nas') || urlLower.includes('/about')) {
      return 'about';
    }
    if (urlLower.includes('/sluzby') || urlLower.includes('/services')) {
      return 'services';
    }
    if (urlLower.includes('/kontakt') || urlLower.includes('/contact')) {
      return 'contact';
    }
    
    const path = new URL(url).pathname;
    if (path === '/' || path === '') {
      return 'landing';
    }
    
    return 'other';
  } catch {
    return 'other';
  }
}
