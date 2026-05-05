import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { BazosScraper } from './bazos-scraper.ts';
import { DatabaseSync } from './db-sync.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const openrouterApiKey = Deno.env.get('OPENROUTER_API_KEY');

    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error('Missing Supabase configuration');
    }

    if (!openrouterApiKey) {
      throw new Error('Missing OpenRouter API key');
    }

    const url = new URL(req.url);
    const action = url.searchParams.get('action') || 'scrape';

    if (action === 'scrape') {
      console.log('Starting Bazoš PC scraping...');
      
      const scraper = new BazosScraper(openrouterApiKey);
      const dbSync = new DatabaseSync(supabaseUrl, supabaseServiceKey);

      // Get pages parameter from URL (default 1, max 50)
      const pagesParam = url.searchParams.get('pages');
      const maxPages = Math.max(1, Math.min(50, parseInt(pagesParam || '1')));
      
      console.log(`Scraping ${maxPages} pages...`);

      const scrapeResult = await scraper.scrapePCCategory(maxPages);
      
      console.log(`Scraping completed: ${scrapeResult.listings.length} listings found`);
      console.log(`Pages scraped: ${scrapeResult.pages_scraped}`);
      console.log(`Errors: ${scrapeResult.errors.length}`);

      const syncResult = await dbSync.syncListings(
        scrapeResult.listings,
        'bazos',
        'pc'
      );

      console.log(`Sync completed: ${syncResult.new} new, ${syncResult.updated} updated`);

      await dbSync.createHistoryEntry({
        platform: 'bazos',
        category: 'pc',
        scrape_mode: 'manual',
        status: scrapeResult.errors.length === 0 ? 'success' : 'partial_success',
        listings_found: scrapeResult.listings_found,
        listings_new: syncResult.new,
        listings_updated: syncResult.updated,
        pages_scraped: scrapeResult.pages_scraped,
        error_message: scrapeResult.errors.length > 0 
          ? scrapeResult.errors.join('; ') 
          : null,
        metadata: {
          total_errors: scrapeResult.errors.length,
          sync_errors: syncResult.errors.length,
        },
      });

      return new Response(
        JSON.stringify({
          success: true,
          data: {
            scraping: {
              pages_scraped: scrapeResult.pages_scraped,
              listings_found: scrapeResult.listings_found,
              listings_scraped: scrapeResult.listings.length,
              errors: scrapeResult.errors,
            },
            sync: {
              new: syncResult.new,
              updated: syncResult.updated,
              errors: syncResult.errors,
            },
            listings: scrapeResult.listings,
          },
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    } else if (action === 'list') {
      const dbSync = new DatabaseSync(supabaseUrl, supabaseServiceKey);
      
      const { data: listings, error } = await dbSync.supabase
        .from('bazos_listings')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(100);

      if (error) {
        throw error;
      }

      return new Response(
        JSON.stringify({
          success: true,
          data: {
            count: listings?.length || 0,
            listings: listings || [],
          },
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    } else if (action === 'test-fetch') {
      // Test endpoint pro zjištění skutečné struktury
      console.log('Testing fetch from Bazoš...');
      
      const response = await fetch('https://pc.bazos.cz/', {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; Mai.cz Hunter Agent/1.0)',
          'Accept': 'text/html',
        },
      });
      
      const html = await response.text();
      
      // Hledej různé vzory
      const patterns = {
        links_with_inzerat: [] as string[],
        onclick_handlers: [] as string[],
        table_rows: [] as string[],
      };
      
      // Pattern 1: <a href="/inzerat/...">
      const linkPattern1 = /<a[^>]*href="([^"]*inzerat[^"]*)"/gi;
      let match1;
      while ((match1 = linkPattern1.exec(html)) !== null && patterns.links_with_inzerat.length < 10) {
        patterns.links_with_inzerat.push(match1[1]);
      }
      
      // Pattern 2: onclick="location.href='/inzerat/...'"
      const onclickPattern = /onclick="[^"]*inzerat[^"]*"/gi;
      let match2;
      while ((match2 = onclickPattern.exec(html)) !== null && patterns.onclick_handlers.length < 10) {
        patterns.onclick_handlers.push(match2[0]);
      }
      
      // Pattern 3: Najdi table rows s třídou maininzeraty
      const tableRowPattern = /<table[^>]*class="[^"]*inzeratyl[^"]*"[^>]*>(.*?)<\/table>/gis;
      let match3;
      while ((match3 = tableRowPattern.exec(html)) !== null && patterns.table_rows.length < 5) {
        patterns.table_rows.push(match3[0].substring(0, 500));
      }
      
      return new Response(
        JSON.stringify({
          success: true,
          data: {
            html_length: html.length,
            sample_html_middle: html.substring(5000, 8000),
            patterns_found: {
              links_with_inzerat: patterns.links_with_inzerat,
              onclick_handlers: patterns.onclick_handlers,
              table_rows: patterns.table_rows,
            },
          },
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({
        error: 'Invalid action. Use ?action=scrape or ?action=list',
      }),
      {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Function error:', error);
    
    return new Response(
      JSON.stringify({
        error: 'Internal server error',
        details: error.message,
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
