import { BazosListing, ListingUrl, ScrapeResult } from './types.ts';

export class BazosScraper {
  private baseUrl = 'https://pc.bazos.cz';
  private openrouterApiKey: string;
  private maxConcurrent = 3; // Paralelní zpracování AI requestů
  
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
      
      // Zpracovat AI v dávkách (optimalizované pro rychlost)
      console.log(`Processing pages with AI in batches of ${this.maxConcurrent}...`);
      
      for (let i = 0; i < fetchedPages.length; i += this.maxConcurrent) {
        const batch = fetchedPages.slice(i, i + this.maxConcurrent);
        const aiPromises = batch.map(({ page, html }) => 
          this.extractListingsWithAI(html, page)
            .catch(err => {
              console.error(`AI extraction error for page ${page}:`, err);
              result.errors.push(`AI page ${page}: ${err.message}`);
              return [];
            })
        );
        
        const batchResults = await Promise.all(aiPromises);
        
        for (const listings of batchResults) {
          if (listings.length > 0) {
            result.pages_scraped++;
            result.listings_found += listings.length;
            result.listings.push(...listings);
          }
        }
        
        console.log(`Batch complete. Total: ${result.listings.length} listings so far`);
      }
    } catch (error) {
      console.error('Error in scrapePCCategory:', error);
      result.errors.push(`Fatal error: ${error.message}`);
    }

    return result;
  }

  private async extractListingsWithAI(html: string, pageNum: number = 0): Promise<BazosListing[]> {
    try {
      // Optimalizovaný prompt - kratší, stručnější
      const prompt = `Extrahuj VŠECHNY inzeráty z HTML Bazoš.cz (stránka ${pageNum}).

Pro KAŽDÝ inzerát vrať:
- external_id: ID z URL (číslo)
- url: URL začínající https://pc.bazos.cz/
- title: Název
- description: Popis (zkrácený na 200 znaků)
- price: Cena (číslo, nebo null)
- location: Lokalita
- zip_code: PSČ
- images: URL obrázků (pole)
- contact_name, contact_phone, contact_email: kontakty (nebo null)
- view_count: zobrazení (číslo)
- price_rating: "good"/"average"/"high" dle tržní ceny

Vrať čistý JSON array bez markdown.

HTML:
${html.substring(0, 20000)}`;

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
          max_tokens: 8000,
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
