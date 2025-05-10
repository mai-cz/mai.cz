
import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import * as cheerio from "https://esm.sh/cheerio@1.0.0-rc.12";

// Vytvoření Supabase klienta s admin právy
const supabaseClient = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
);

// Funkce pro scrapování článků z cc.cz/e-commerce
async function scrapeArticles() {
  try {
    console.log("Začínám scrapovat články z cc.cz/e-commerce...");
    
    // Stáhneme HTML stránky
    const response = await fetch("https://cc.cz/e-commerce/");
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const html = await response.text();
    const $ = cheerio.load(html);
    const articles = [];
    
    // Scrapování článků z hlavní stránky
    $("article").each((i, element) => {
      try {
        // Pro každý článek extrahujeme informace
        const title = $(element).find("h3").text().trim();
        const excerpt = $(element).find(".entry-excerpt").text().trim();
        const link = $(element).find("a").attr("href");
        const imageUrl = $(element).find("img").attr("src") || "";
        const dateElement = $(element).find(".entry-date");
        const dateText = dateElement.text().trim();
        
        // Extrahujeme kategorii a autora pokud existují
        const category = $(element).find(".entry-category").text().trim() || "E-commerce";
        const author = $(element).find(".entry-author").text().trim() || "CC.cz";
        
        // Přidání článku do pole, jen pokud máme povinná data
        if (title && link) {
          articles.push({
            title,
            excerpt,
            original_url: link,
            image_url: imageUrl,
            published_date: dateText ? new Date(dateText) : new Date(),
            category,
            author,
            read_time: Math.floor(Math.random() * 10) + 3, // Odhadovaná doba čtení (zatím náhodně)
            content: "" // Obsah budeme muset stáhnout z jednotlivých stránek článků
          });
        }
      } catch (err) {
        console.error(`Chyba při scrapování článku: ${err}`);
      }
    });
    
    console.log(`Nalezeno ${articles.length} článků`);
    return articles;
  } catch (error) {
    console.error(`Chyba při scrapování: ${error}`);
    throw error;
  }
}

serve(async (req) => {
  try {
    // Pouze POST požadavky
    if (req.method !== "POST") {
      return new Response(JSON.stringify({ error: "Metoda není podporována" }), {
        status: 405,
        headers: { "Content-Type": "application/json" }
      });
    }
    
    // Získat články
    const articles = await scrapeArticles();
    
    // Uložit články do databáze
    const promises = articles.map(async (article) => {
      // Kontrola, zda článek už existuje (podle URL)
      const { data: existingArticle } = await supabaseClient
        .from("scraped_articles")
        .select("id")
        .eq("original_url", article.original_url)
        .maybeSingle();
      
      if (existingArticle) {
        // Článek už existuje, aktualizujeme ho
        const { error: updateError } = await supabaseClient
          .from("scraped_articles")
          .update(article)
          .eq("id", existingArticle.id);
        
        if (updateError) {
          console.error(`Chyba při aktualizaci článku: ${updateError.message}`);
        }
      } else {
        // Článek ještě neexistuje, vložíme ho
        const { error: insertError } = await supabaseClient
          .from("scraped_articles")
          .insert(article);
        
        if (insertError) {
          console.error(`Chyba při vkládání článku: ${insertError.message}`);
        }
      }
    });
    
    // Počkáme na dokončení všech operací
    await Promise.all(promises);
    
    // Vrátíme odpověď
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `Úspěšně zpracováno ${articles.length} článků` 
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" }
      }
    );
  } catch (error) {
    // Logování chyby
    console.error(`Chyba při zpracování požadavku: ${error}`);
    
    // Vrátíme chybovou odpověď
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
});
