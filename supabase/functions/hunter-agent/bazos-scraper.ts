import { BazosListing, ListingUrl, ScrapeResult } from './types.ts';

export class BazosScraper {
  private baseUrl = 'https://pc.bazos.cz';
  private openrouterApiKey: string;
  private maxConcurrent = 5; // Zvýšeno z 3 na 5 pro rychlejší zpracování
  
  constructor(openrouterApiKey: string) {
    this.openrouterApiKey = openrouterApiKey;
  }
  
  async scrapePCCategory(maxPages: number = 1): Promise<ScrapeResult> {
    const result: ScrapeResult = {
      listings: [],
      pages_scraped: 0,
      listings_found: 0,
      errors: [],
    };

    try {
      // Stáhnout všechny stránky paralelně (rychlé)
      console.log(`Fetching ${maxPages} pages in parallel...`);
      const fetchPromises: Promise<{ page: number; html: string } | null>[] = [];
      
      for (let page = 0; page < maxPages; page++) {
        const url = page === 0 ? this.baseUrl : `${this.baseUrl}/${page * 20}/`;
        fetchPromises.push(
          this.fetchPage(url)
            .then(html => ({ page, html }))
            .catch(err => {
              console.error(`Error fetching page ${page}:`, err);
              result.errors.push(`Page ${page}: ${err.message}`);
              return null;
            })
        );
      }
      
      const fetchedPages = (await Promise.all(fetchPromises)).filter(p => p !== null);
      console.log(`Fetched ${fetchedPages.length} pages successfully`);
      
      // Extrahuj URLs ze všech stránek pomocí regex (rychlé a spolehlivé)
      const allListingUrls: { url: string; external_id: string }[] = [];
      
      for (const { page, html } of fetchedPages) {
        const urlPattern = /href="(\/inzerat\/(\d+)\/[^"]+)"/g;
        let match;
        
        while ((match = urlPattern.exec(html)) !== null) {
          const url = `https://pc.bazos.cz${match[1]}`;
          const external_id = match[2];
          
          if (!allListingUrls.find(l => l.external_id === external_id)) {
            allListingUrls.push({ url, external_id });
          }
        }
        
        result.pages_scraped++;
      }
      
      console.log(`Extracted ${allListingUrls.length} unique listing URLs`);
      result.listings_found = allListingUrls.length;
      
      // Zpracuj základní data bez AI - jen URL a ID
      result.listings = allListingUrls.map(({ url, external_id }) => ({
        external_id,
        url,
        title: 'Načítání...',
        description: null,
        price: null,
        location: null,
        zip_code: null,
        contact_name: null,
        contact_phone: null,
        contact_email: null,
        images: [],
        view_count: 0,
        raw_data: {
          scraped_at: new Date().toISOString(),
          from_ai: false,
          needs_detail_scrape: true,
        },
      }));
      
    } catch (error) {
      console.error('Error in scrapePCCategory:', error);
      result.errors.push(`Fatal error: ${error.message}`);
    }

    return result;
  }

  private async extractListingsWithAI(html: string, pageNum: number = 0): Promise<BazosListing[]> {
    try {
      // Nejdřív extrahuj všechny URL inzerátů pomocí regex (spolehlivé)
      const listingUrls: string[] = [];
      const urlPattern = /href="(\/inzerat\/\d+\/[^"]+)"/g;
      let match;
      
      while ((match = urlPattern.exec(html)) !== null) {
        const fullUrl = `https://pc.bazos.cz${match[1]}`;
        if (!listingUrls.includes(fullUrl)) {
          listingUrls.push(fullUrl);
        }
      }
      
      console.log(`Found ${listingUrls.length} listing URLs on page ${pageNum}`);
      
      if (listingUrls.length === 0) {
        return [];
      }
      
      // Pak použij AI jen pro strukturované data z menšího kousku HTML
      // Pro rychlost zpracuj jen část HTML s inzeráty
      const prompt = `Extract data for these ${listingUrls.length} ads from Bazoš.cz HTML. Return JSON array with ALL ${listingUrls.length} ads:
[{
  "external_id": "123",
  "url": "https://pc.bazos.cz/inzerat/123/...",
  "title": "...",
  "description": "...",
  "price": 1000,
  "location": "...",
  "zip_code": "...",
  "images": ["..."],
  "view_count": 0,
  "price_rating": "average"
}]

Known URLs: ${listingUrls.slice(0, 5).join(', ')}...

HTML:
${html.substring(0, 40000)}`;

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.openrouterApiKey}`,
          'HTTP-Referer': 'https://mai.cz',
          'X-Title': 'Mai.cz Hunter Agent',
        },
        body: JSON.stringify({
          model: 'google/gemini-3-flash-preview',
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
          temperature: 0.1,
          max_tokens: 16000, // Zvýšeno z 8000 pro více inzerátů
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenRouter API error: ${response.status}`);
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content || '[]';
      
      // Extrahuj JSON z odpovědi (může být v markdown code blocku)
      let jsonStr = content;
      const jsonMatch = content.match(/```(?:json)?\s*(\[[\s\S]*?\])\s*```/);
      if (jsonMatch) {
        jsonStr = jsonMatch[1];
      }
      
      const parsedListings = JSON.parse(jsonStr);
      
      // Konvertuj na BazosListing formát a oprav URL
      return parsedListings.map((item: any) => {
        let url = item.url || '';
        
        // Oprav URL pokud AI použilo špatnou doménu
        if (url.includes('www.bazos.cz/inzerat/')) {
          url = url.replace('www.bazos.cz/inzerat/', 'pc.bazos.cz/inzerat/');
        } else if (url.includes('bazos.cz/inzerat/') && !url.includes('pc.bazos.cz')) {
          url = url.replace('bazos.cz/inzerat/', 'pc.bazos.cz/inzerat/');
        }
        
        // Fallback pokud URL chybí úplně - vytvoř správnou URL z external_id
        if (!url && item.external_id) {
          url = `https://pc.bazos.cz/inzerat/${item.external_id}/`;
        }
        
        return {
          external_id: String(item.external_id),
          url: url,
          title: item.title || 'Bez názvu',
          description: item.description || null,
          price: item.price ? Number(item.price) : null,
          location: item.location || null,
          zip_code: item.zip_code || null,
          contact_name: item.contact_name || null,
          contact_phone: item.contact_phone || null,
          contact_email: item.contact_email || null,
          images: Array.isArray(item.images) ? item.images : [],
          view_count: item.view_count ? Number(item.view_count) : 0,
          raw_data: {
            scraped_at: new Date().toISOString(),
            from_ai: true,
            original_url: item.url,
            price_rating: item.price_rating || 'average',
          },
        };
      });
    } catch (error) {
      console.error('AI extraction error:', error);
      return [];
    }
  }

  private async fetchPage(url: string): Promise<string> {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Mai.cz Hunter Agent/1.0; +https://mai.cz)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'cs,en;q=0.9',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.text();
  }
}
