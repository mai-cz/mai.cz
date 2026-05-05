import { BazosListing, ListingUrl, ScrapeResult } from './types.ts';

export class BazosScraper {
  private baseUrl = 'https://pc.bazos.cz';
  private requestDelay = 1000;
  private openrouterApiKey: string;
  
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
      for (let page = 0; page < maxPages; page++) {
        console.log(`Scraping list page ${page}...`);
        
        const url = page === 0 ? this.baseUrl : `${this.baseUrl}/${page * 20}/`;
        const html = await this.fetchPage(url);
        
        console.log(`HTML length: ${html.length} chars`);
        
        // Použij AI pro extrakci seznamu inzerátů
        const listingsFromPage = await this.extractListingsWithAI(html);
        
        console.log(`AI extracted ${listingsFromPage.length} listings`);
        
        if (listingsFromPage.length === 0) break;
        
        result.pages_scraped++;
        result.listings_found += listingsFromPage.length;
        result.listings.push(...listingsFromPage);
      }
    } catch (error) {
      console.error('Error in scrapePCCategory:', error);
      result.errors.push(`Fatal error: ${error.message}`);
    }

    return result;
  }

  private async extractListingsWithAI(html: string): Promise<BazosListing[]> {
    try {
      const prompt = `Analyzuj tento HTML z Bazoš.cz PC kategorie a extrahuj VŠECHNY inzeráty.

Pro každý inzerát extrahuj:
- external_id: ID inzerátu z URL (číslo)
- url: Kompletní URL inzerátu (https://www.bazos.cz/inzerat/...)
- title: Název inzerátu
- description: Podrobný popis inzerátu (pokud je dostupný v HTML)
- price: Cena v Kč (pouze číslo, nebo null pokud není)
- location: Lokalita
- zip_code: PSČ (pokud je v lokalitě)
- images: Pole URL všech obrázků (https://obrazky.bazos.cz/...)
- contact_name: Jméno prodejce (pokud dostupné)
- contact_phone: Telefon prodejce (pokud dostupný)
- contact_email: Email prodejce (pokud dostupný)
- view_count: Počet zobrazení (pouze číslo, nebo 0 pokud není)

Vrať JSON array objektů. Příklad:
[
  {
    "external_id": "123456",
    "url": "https://www.bazos.cz/inzerat/123456/nazev",
    "title": "Xbox Series X",
    "description": "Prodám XBOX series X 1TB, málo hraný, plně funkční...",
    "price": 9000,
    "location": "Blansko",
    "zip_code": "68001",
    "images": ["https://obrazky.bazos.cz/foto/2/123456.jpg"],
    "contact_name": "Jan Novák",
    "contact_phone": "777123456",
    "contact_email": "jan.novak@example.cz",
    "view_count": 370
  }
]

HTML:
${html.substring(0, 30000)}`;

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.openrouterApiKey}`,
          'HTTP-Referer': 'https://mai.cz',
          'X-Title': 'Mai.cz Hunter Agent',
        },
        body: JSON.stringify({
          model: 'google/gemini-2.0-flash-001',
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
      
      // Konvertuj na BazosListing formát
      return parsedListings.map((item: any) => ({
        external_id: String(item.external_id),
        url: item.url || `https://www.bazos.cz/inzerat/${item.external_id}/`,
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
        },
      }));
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

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
