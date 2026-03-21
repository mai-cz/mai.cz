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

    // Získání sitemapy a všech podstránek
    console.log('🗺️ Discovering sitemap...');
    const allUrls = await discoverAllPages(urls[0]);
    console.log(`📊 Found ${allUrls.length} pages total`);
    
    // Scraping všech URLs (omezeno na prvních 10 pro rychlost)
    const urlsToScrape = allUrls.slice(0, 10);
    console.log(`🔍 Scraping ${urlsToScrape.length} pages...`);
    const scrapedData = await scrapeUrls(urlsToScrape);
    
    if (scrapedData.length === 0) {
      throw new Error('Nepodařilo se získat data z žádné URL');
    }

    // Log scraped data stats
    const totalScrapedChars = scrapedData.reduce((sum, data) => sum + data.html.length, 0);
    console.log(`📊 Scraped data stats: ${scrapedData.length} pages, ${totalScrapedChars} total characters`);
    scrapedData.forEach((data, i) => {
      console.log(`  Page ${i + 1}: ${data.url} - ${data.html.length} chars, title: "${data.title}"`);
    });

    // AI analýza pomocí OpenRouter + Gemini Flash 2.0
    console.log('🤖 Running AI analysis...');
    const { analysis: businessAnalysis, rawResponse, rawHtmlContent } = await analyzeBusinessWithAI(scrapedData);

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
          total_pages_discovered: allUrls.length,
          discovered_urls: allUrls,
          scraped_content_length: totalScrapedChars,
          analysis_time: Date.now() - startTime,
          confidence_score: 85,
          last_updated: new Date().toISOString(),
          raw_ai_response: rawResponse,
          raw_html_content: rawHtmlContent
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
        total_pages_discovered: allUrls.length,
        discovered_urls: allUrls,
        scraped_content_length: totalScrapedChars,
        analysis_time: Date.now() - startTime,
        confidence_score: 85,
        screenshot_count: screenshots.length,
        raw_ai_response: rawResponse,
        raw_html_content: rawHtmlContent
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

async function discoverAllPages(baseUrl: string): Promise<string[]> {
  const discoveredUrls = new Set<string>([baseUrl]);
  
  try {
    const urlObj = new URL(baseUrl);
    const domain = urlObj.origin;
    
    // 1. Zkus najít sitemap.xml
    const sitemapUrls = await fetchSitemap(domain);
    if (sitemapUrls.length > 0) {
      console.log(`✅ Found ${sitemapUrls.length} URLs in sitemap.xml`);
      sitemapUrls.forEach(url => discoveredUrls.add(url));
      return Array.from(discoveredUrls);
    }
    
    // 2. Pokud sitemap neexistuje, scrapuj homepage a najdi odkazy
    console.log('⚠️ No sitemap found, crawling homepage for links...');
    const homeUrls = await crawlPageForLinks(baseUrl, domain);
    homeUrls.forEach(url => discoveredUrls.add(url));
    
    console.log(`✅ Discovered ${discoveredUrls.size} unique URLs`);
    return Array.from(discoveredUrls);
    
  } catch (error) {
    console.error('Error discovering pages:', error.message);
    return [baseUrl]; // Fallback na základní URL
  }
}

async function fetchSitemap(domain: string): Promise<string[]> {
  const sitemapUrls = [
    `${domain}/sitemap.xml`,
    `${domain}/sitemap_index.xml`,
    `${domain}/sitemap-index.xml`,
    `${domain}/wp-sitemap.xml`, // WordPress
  ];
  
  for (const sitemapUrl of sitemapUrls) {
    try {
      console.log(`🔍 Checking: ${sitemapUrl}`);
      const response = await fetch(sitemapUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
        },
        signal: AbortSignal.timeout(10000)
      });
      
      if (!response.ok) continue;
      
      const xml = await response.text();
      const urls = parseSitemapXml(xml);
      
      if (urls.length > 0) {
        return urls;
      }
    } catch (error) {
      // Pokračuj na další sitemap URL
      continue;
    }
  }
  
  return [];
}

function parseSitemapXml(xml: string): string[] {
  const urls: string[] = [];
  
  // Regex pro extrakci <loc> tagů
  const locRegex = /<loc>(.*?)<\/loc>/g;
  let match;
  
  while ((match = locRegex.exec(xml)) !== null) {
    const url = match[1].trim();
    if (url && url.startsWith('http')) {
      urls.push(url);
    }
  }
  
  return urls;
}

async function crawlPageForLinks(url: string, domain: string): Promise<string[]> {
  const urls = new Set<string>([url]);
  
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
      },
      signal: AbortSignal.timeout(15000)
    });
    
    if (!response.ok) return Array.from(urls);
    
    const html = await response.text();
    
    // Extrahuj všechny odkazy z HTML
    const linkRegex = /<a[^>]+href=["']([^"']+)["']/gi;
    let match;
    
    while ((match = linkRegex.exec(html)) !== null) {
      let href = match[1].trim();
      
      // Přeskoč anchory, javascript a mailto
      if (href.startsWith('#') || href.startsWith('javascript:') || href.startsWith('mailto:')) {
        continue;
      }
      
      // Konvertuj relativní URL na absolutní
      try {
        const absoluteUrl = new URL(href, url);
        
        // Pouze odkazy ze stejné domény
        if (absoluteUrl.origin === domain) {
          // Odstraň hash a query parametry pro čistší URL
          const cleanUrl = `${absoluteUrl.origin}${absoluteUrl.pathname}`;
          urls.add(cleanUrl);
        }
      } catch {
        // Ignoruj nevalidní URLs
        continue;
      }
    }
    
  } catch (error) {
    console.error('Error crawling page:', error.message);
  }
  
  return Array.from(urls);
}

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

async function analyzeBusinessWithAI(scrapedData: Array<{ url: string; html: string; title: string }>): Promise<{ analysis: any; rawResponse: string; rawHtmlContent: string }> {
  const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
  
  if (!OPENROUTER_API_KEY) {
    console.warn('⚠️ OPENROUTER_API_KEY not configured - using basic extraction');
    return {
      analysis: extractBasicInfo(scrapedData[0].html, scrapedData[0].url),
      rawResponse: 'Basic extraction - no AI used',
      rawHtmlContent: 'No HTML content available'
    };
  }

  // Příprava dat pro AI - extrakce textu z HTML
  const htmlContent = scrapedData.map((data, index) => {
    // Extrahuj jen důležité části HTML a vyčisti problematické znaky
    let cleanHtml = data.html
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '') // Odstraň scripty
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')   // Odstraň styly
      .replace(/<!--[\s\S]*?-->/g, '')                   // Odstraň komentáře
      .replace(/<[^>]+>/g, ' ')                          // Odstraň HTML tagy, nech jen text
      .replace(/&nbsp;/g, ' ')                           // Nahraď HTML entity
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '\"')
      .replace(/&#\\d+;/g, ' ')                          // Odstraň numeric HTML entities
      .replace(/[\u0000-\u001F\u007F-\u009F]/g, ' ')     // Odstraň control characters
      .replace(/[\\r\\n\\t]+/g, ' ')                     // Odstraň newlines a tabs
      .replace(/\s+/g, ' ')                              // Normalizuj whitespace
      .trim()
      .substring(0, 50000);                              // Max 50000 znaků
    
    console.log(`  Prepared page ${index + 1}: ${data.url} - ${cleanHtml.length} chars after cleaning`);
    return `URL: ${data.url}\nTITLE: ${data.title}\n\nCONTENT:\n${cleanHtml}`;
  }).join('\n\n---\n\n');

  // Uložíme raw HTML content pro debug
  const rawHtmlContent = htmlContent;

  console.log(`📤 Sending to AI: ${htmlContent.length} total characters`);

  const prompt = `Analyzuj následující webové stránky firmy a extrahuj VŠECHNY dostupné informace.

DŮLEŽITÉ INSTRUKCE:
1. Projdi VŠECHNY poskytnuté stránky (ne jen první)
2. Kombinuj informace ze všech stránek dohromady
3. Extrahuj KAŽDÝ text, nadpis, číslo, kontakt, benefit, službu
4. Pokud informace není na webu, vrať null nebo [] (ne "Neuvedeno")
5. Buď maximálně detailní - čím více dat, tím lépe
6. Vrať POUZE validní JSON, žádný další text

${htmlContent}

Vrať odpověď POUZE jako validní JSON objekt (bez jakéhokoliv dalšího textu) v tomto formátu:
{
  "business_name": "název firmy",
  "tagline": "hlavní slogan/motto firmy",
  "industry": "odvětví/obor podnikání",
  "location": "město, kraj nebo region",
  "about": "detailní popis firmy - co dělá, poslání, vize, hodnoty",
  "founded_year": "rok založení",
  "company_size": "velikost firmy",
  "brand_identity": {
    "tone_of_voice": "tón komunikace (profesionální/přátelský/moderní/konzervativní)",
    "brand_values": ["hodnota 1", "hodnota 2", "hodnota 3"],
    "brand_personality": "osobnost značky",
    "target_emotion": "jakou emoci chce značka vyvolat"
  },
  "visual_identity": {
    "primary_colors": ["#hex1", "#hex2"],
    "logo_description": "popis loga pokud je viditelné",
    "design_style": "styl designu (minimalistický/moderní/klasický/playful)",
    "imagery_style": "styl fotek/grafiky"
  },
  "services": [
    {
      "name": "název služby",
      "description": "popis služby",
      "benefits": ["benefit 1", "benefit 2"],
      "price_range": "cenové rozpětí"
    }
  ],
  "products": [
    {
      "name": "název produktu",
      "description": "popis produktu",
      "features": ["feature 1", "feature 2"],
      "price": "cena"
    }
  ],
  "usp": ["hlavní konkurenční výhoda 1", "výhoda 2", "výhoda 3"],
  "value_proposition": "hlavní hodnotová nabídka - proč si vybrat tuto firmu",
  "target_audience": [
    {
      "segment": "název segmentu",
      "description": "popis cílové skupiny",
      "pain_points": ["problém 1", "problém 2"]
    }
  ],
  "pricing": {
    "model": "cenový model",
    "range": "cenové rozpětí",
    "currency": "měna",
    "payment_options": ["možnost 1", "možnost 2"]
  },
  "contact": {
    "phone": "telefon",
    "email": "email",
    "address": "úplná adresa",
    "website": "web",
    "opening_hours": "otevírací doba",
    "response_time": "doba odezvy",
    "social_media": {
      "facebook": "url",
      "instagram": "url",
      "linkedin": "url",
      "twitter": "url",
      "youtube": "url",
      "tiktok": "url"
    }
  },
  "team": [
    {
      "name": "jméno",
      "role": "pozice",
      "bio": "krátké bio"
    }
  ],
  "testimonials": [
    {
      "author": "jméno klienta",
      "company": "firma",
      "text": "text reference",
      "rating": "hodnocení"
    }
  ],
  "case_studies": [
    {
      "title": "název projektu",
      "client": "klient",
      "challenge": "výzva",
      "solution": "řešení",
      "results": "výsledky"
    }
  ],
  "certifications": ["certifikace 1", "ocenění 1"],
  "technologies": ["technologie 1", "nástroj 2"],
  "partners": ["partner 1", "partner 2"],
  "stats": {
    "years_in_business": "počet let na trhu",
    "clients_served": "počet klientů",
    "projects_completed": "počet projektů",
    "satisfaction_rate": "míra spokojenosti"
  },
  "process": [
    {
      "step": 1,
      "title": "název kroku",
      "description": "popis kroku"
    }
  ],
  "guarantees": ["záruka 1", "záruka 2"],
  "delivery_time": "doba dodání",
  "coverage_area": "oblast působnosti",
  "languages": ["jazyk 1", "jazyk 2"],
  "payment_methods": ["způsob platby 1", "způsob platby 2"],
  "cta": {
    "primary": "hlavní call-to-action text",
    "secondary": "sekundární CTA",
    "urgency": "urgentní zpráva pokud existuje"
  },
  "content_sections": [
    {
      "section_name": "název sekce",
      "headline": "nadpis",
      "content": "obsah",
      "cta": "call to action"
    }
  ],
  "seo": {
    "meta_title": "title tag",
    "meta_description": "meta popis",
    "keywords": ["keyword 1", "keyword 2", "keyword 3"],
    "h1_headlines": ["hlavní nadpis 1", "nadpis 2"]
  },
  "competitive_advantages": ["výhoda oproti konkurenci 1", "výhoda 2"],
  "awards": ["ocenění 1", "ocenění 2"],
  "media_mentions": ["zmínka v médiích 1", "zmínka 2"],
  "blog_topics": ["téma blogu 1", "téma 2"],
  "faq": [
    {
      "question": "otázka",
      "answer": "odpověď"
    }
  ]
}

KRITICKY DŮLEŽITÉ:
- Extrahuj VŠECHNY texty ze VŠECH poskytnutých stránek (ne jen z první!)
- Kombinuj data ze všech URL dohromady do jednoho komplexního výstupu
- Každá stránka může obsahovat jiné informace - projdi je všechny
- Identifikuj hlavní call-to-action a konverzní prvky
- Zaměř se na hodnotovou nabídku a benefity pro zákazníka
- Zachyť tón komunikace a brand personality
- Najdi všechny reference, čísla, statistiky - důkazy důvěryhodnosti
- Extrahuj strukturu obsahu - jaké sekce web má
- Pro prázdné fieldy použij null nebo [] (NIKDY ne "Neuvedeno" nebo "Není k dispozici")
- Buď maximálně detailní - tyto data použijeme pro vytvoření nového webu
- Vrať POUZE čistý JSON objekt, žádný další text před ani po něm`;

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
            content: 'Jsi expert na business analýzu, web design a copywriting. Tvým úkolem je extrahovat VŠECHNY informace potřebné pro vytvoření nového, moderního webu. DŮLEŽITÉ: Vrať POUZE validní JSON objekt. V textech správně escapuj uvozovky a speciální znaky.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 6000,
        temperature: 0.3,
        response_format: { type: 'json_object' }
      }),
      signal: AbortSignal.timeout(45000) // Timeout 45s pro AI request (více dat = delší zpracování)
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

    console.log(`📥 AI response received: ${aiResponse.length} characters`);
    console.log('Parsing JSON...');

    // Extrakce JSON z odpovědi - zkus různé formáty
    let jsonStr = aiResponse;
    
    // 1. Zkus najít JSON v ```json``` blocích
    let jsonMatch = aiResponse.match(/```json\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1];
      console.log('Found JSON in ```json``` block');
    } else {
      // 2. Zkus najít JSON v ``` blocích
      jsonMatch = aiResponse.match(/```\s*([\s\S]*?)\s*```/);
      if (jsonMatch) {
        jsonStr = jsonMatch[1];
        console.log('Found JSON in ``` block');
      } else {
        // 3. Zkus najít JSON objekt přímo (začíná { a končí })
        const firstBrace = aiResponse.indexOf('{');
        const lastBrace = aiResponse.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
          jsonStr = aiResponse.substring(firstBrace, lastBrace + 1);
          console.log('Found JSON object by braces');
        } else {
          console.log('Using full response as JSON');
        }
      }
    }
    
    try {
      const analysis = JSON.parse(jsonStr.trim());
      console.log('✅ AI analysis completed successfully');
      console.log(`📊 Extracted fields: ${Object.keys(analysis).length} top-level keys`);
      
      // Log které klíčové fieldy byly nalezeny
      const keyFields = ['business_name', 'services', 'usp', 'testimonials', 'team', 'stats', 'faq'];
      keyFields.forEach(field => {
        if (analysis[field]) {
          const value = analysis[field];
          const count = Array.isArray(value) ? value.length : (typeof value === 'object' ? Object.keys(value).length : 'yes');
          console.log(`  ✓ ${field}: ${count}`);
        } else {
          console.log(`  ✗ ${field}: missing`);
        }
      });

      return { analysis, rawResponse: aiResponse, rawHtmlContent };
    } catch (parseError) {
      console.error('❌ JSON parse error:', parseError.message);
      console.error('📄 Full AI response length:', aiResponse.length);
      console.error('📄 Extracted JSON string length:', jsonStr.length);
      console.error('🔍 First 500 chars of AI response:', aiResponse.substring(0, 500));
      console.error('🔍 Last 500 chars of AI response:', aiResponse.substring(Math.max(0, aiResponse.length - 500)));
      console.error('🔍 First 200 chars of extracted JSON:', jsonStr.substring(0, 200));
      console.error('🔍 Last 200 chars of extracted JSON:', jsonStr.substring(Math.max(0, jsonStr.length - 200)));
      
      // Zkus ještě agresivnější čištění
      console.log('⚠️ Trying aggressive JSON extraction...');
      try {
        // Zkus různé čištění metody
        let cleanedJson = jsonStr
          .replace(/[\u0000-\u001F\u007F-\u009F]/g, '')  // Control chars
          .replace(/\\/g, '\\\\')                         // Escape backslashes
          .replace(/\n/g, '\\n')                          // Escape newlines
          .replace(/\r/g, '\\r')                          // Escape carriage returns
          .replace(/\t/g, '\\t');                         // Escape tabs
        
        const analysis = JSON.parse(cleanedJson);
        console.log('✅ Aggressive extraction succeeded!');
        return { analysis, rawResponse: aiResponse, rawHtmlContent };
      } catch (secondError) {
        console.error('❌ Aggressive extraction also failed:', secondError.message);
        
        // Poslední pokus - zkus naparsovat alespoň částečná data
        console.log('⚠️ Attempting partial data extraction...');
        try {
          // Zkus najít alespoň business_name, industry, location
          const partialData: any = {
            business_name: null,
            industry: null,
            location: null,
            services: [],
            usp: [],
            contact: {}
          };
          
          // Zkus extrahovat alespoň business_name z raw response
          const nameMatch = jsonStr.match(/"business_name\"\s*:\s*\"([^\"]+)\"/);
          if (nameMatch) partialData.business_name = nameMatch[1];
          
          const industryMatch = jsonStr.match(/"industry\"\s*:\s*\"([^\"]+)\"/);
          if (industryMatch) partialData.industry = industryMatch[1];
          
          const locationMatch = jsonStr.match(/"location\"\s*:\s*\"([^\"]+)\"/);
          if (locationMatch) partialData.location = locationMatch[1];
          
          console.log('✅ Partial extraction succeeded:', partialData);
          return { analysis: partialData, rawResponse: aiResponse, rawHtmlContent };
        } catch (thirdError) {
          console.error('❌ Even partial extraction failed');
          throw parseError;
        }
      }
    }

  } catch (error) {
    console.error('AI analysis error:', error.message);
    console.log('⚠️ Falling back to basic extraction');
    const basicAnalysis = extractBasicInfo(scrapedData[0].html, scrapedData[0].url);
    return { analysis: basicAnalysis, rawResponse: `Error: ${error.message}`, rawHtmlContent: 'Error during scraping' };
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
