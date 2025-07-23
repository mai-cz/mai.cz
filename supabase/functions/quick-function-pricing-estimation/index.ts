import "jsr:@supabase/functions-js/edge-runtime.d.ts";

// Simple markdown to HTML converter
function formatMarkdownToHtml(markdown: string): string {
  let html = markdown;
  
  // Convert headers
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-6 mb-3 text-slate-800 dark:text-slate-200">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-8 mb-4 text-slate-900 dark:text-slate-100">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-8 mb-6 text-slate-900 dark:text-slate-100">$1</h1>');
  
  // Convert bold text with emojis (like **🔍 1. TEXT**)
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-slate-900 dark:text-slate-100">$1</strong>');
  
  // Convert bullet points
  html = html.replace(/^- (.*$)/gim, '<li class="ml-4 mb-1 text-slate-700 dark:text-slate-300">$1</li>');
  
  // Wrap consecutive <li> elements in <ul>
  html = html.replace(/(<li[^>]*>.*?<\/li>\s*)+/gs, '<ul class="list-disc list-inside mb-4 space-y-1">$&</ul>');
  
  // Convert line breaks to paragraphs
  html = html.replace(/\n\n/g, '</p><p class="mb-4 text-slate-700 dark:text-slate-300">');
  html = html.replace(/\n/g, '<br>');
  
  // Wrap in paragraph tags
  html = `<div class="prose prose-sm max-w-none dark:prose-invert">
    <p class="mb-4 text-slate-700 dark:text-slate-300">${html}</p>
  </div>`;
  
  // Clean up empty paragraphs
  html = html.replace(/<p[^>]*><\/p>/g, '');
  html = html.replace(/<p[^>]*>\s*<\/p>/g, '');
  
  return html;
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
    const { 
      analysisMethod, 
      adUrl, 
      vehicleInfo, 
      analysisGoal, 
      budgetRange,
      productPhotos
    } = await req.json();

    if (!analysisMethod || !analysisGoal) {
      return new Response(
        JSON.stringify({ error: 'Způsob analýzy a účel jsou povinné' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    // Validate required fields based on method
    if (analysisMethod === 'url' && !adUrl) {
      return new Response(
        JSON.stringify({ error: 'URL inzerátu je povinná pro URL analýzu' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    if (analysisMethod === 'description' && !vehicleInfo) {
      return new Response(
        JSON.stringify({ error: 'Popis vozidla je povinný pro textovou analýzu' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
    if (!OPENROUTER_API_KEY) {
      throw new Error('OpenRouter API klíč není nakonfigurován');
    }

    const goalText = {
      'koupit': 'CÍLEM je rozhodnout zda koupit - poskytni jasné doporučení ANO/NE s důvody',
      'prodat': 'CÍLEM je určit optimální prodejní cenu a strategii prodeje', 
      'trh': 'CÍLEM je zjistit aktuální tržní hodnotu a pozici na trhu',
      'vymena': 'CÍLEM je posoudit vhodnost pro výměnu a doporučit alternativy',
      'posouzeni': 'CÍLEM je obecné posouzení hodnoty a stavu vozidla'
    };

    const currentGoal = goalText[analysisGoal as keyof typeof goalText];

    // Build analysis input based on method
    let analysisInput = '';
    let messages: any[] = [];
    
    if (analysisMethod === 'photos' && productPhotos && productPhotos.length > 0) {
      analysisInput = 'FOTOGRAFIE: Proveď detailní AI analýzu nahraných fotografií vozidla/produktu. Analyzuj stav, značku, model, rok, vybavení a viditelné závady z obrázků.';
      
      // Prepare messages with images for vision model
      const imageContents = productPhotos.map((base64Image: string) => ({
        type: "image_url",
        image_url: {
          url: base64Image
        }
      }));
      
      messages = [
        {
          role: 'system',
          content: 'Jsi expertní AI analytik pro oceňování vozidel a produktů v České republice. Specializuješ se na poskytování hloubkových analýz s praktickými doporučeními na základě vizuální analýzy fotografií.'
        },
        {
          role: 'user',
          content: [
            {
              type: "text",
              text: `${analysisInput}\n\n${currentGoal}\n\n${budgetRange ? `ROZPOČET/OČEKÁVÁNÍ: ${budgetRange}` : ''}`
            },
            ...imageContents
          ]
        }
      ];
    } else if (analysisMethod === 'url') {
      analysisInput = `URL INZERÁTU: ${adUrl}
Načti a analyzuj inzerát z této URL. Extrahuj všechny dostupné informace o vozidle.`;
      
      messages = [
        {
          role: 'system',
          content: 'Jsi expertní AI analytik pro oceňování vozidel a produktů v České republice. Specializuješ se na poskytování hloubkových analýz s praktickými doporučeními.'
        },
        {
          role: 'user',
          content: `${analysisInput}\n\n${currentGoal}\n\n${budgetRange ? `ROZPOČET/OČEKÁVÁNÍ: ${budgetRange}` : ''}`
        }
      ];
    } else {
      analysisInput = `POPIS VOZIDLA: ${vehicleInfo}`;
      
      messages = [
        {
          role: 'system',
          content: 'Jsi expertní AI analytik pro oceňování vozidel a produktů v České republice. Specializuješ se na poskytování hloubkových analýz s praktickými doporučeními.'
        },
        {
          role: 'user',
          content: `${analysisInput}\n\n${currentGoal}\n\n${budgetRange ? `ROZPOČET/OČEKÁVÁNÍ: ${budgetRange}` : ''}`
        }
      ];
    }

    // Add comprehensive analysis requirements to messages if not using photos
    if (analysisMethod !== 'photos') {
      const analysisRequirements = `

POŽADOVANÁ ANALÝZA - musí být KOMPLETNÍ a HLOUBKOVÁ:

🔍 **1. IDENTIFIKACE A ZÁKLADNÍ ÚDAJE**
- Přesná identifikace (značka, model, verze, rok, motor)
- Technické parametry a vybavení
- Historie modelu a generace

💰 **2. CENOVÁ ANALÝZA**
- Aktuální tržní cena (rozmezí min-max)
- Porovnání s konkurencí
- Regionální cenové rozdíly
- Vývoj cen za posledních 12 měsíců

📊 **3. STAV A HODNOCENÍ**
- Posouzení stavu z dostupných informací
- Identifikace silných a slabých stránek
- Typické problémy tohoto modelu
- Odhad skutečného stavu (1-10)

🎯 **4. INVESTIČNÍ DOPORUČENÍ**
- Jasné doporučení: KOUPIT/NEKOUPIT nebo prodejní cena
- Důvody pro/proti rozhodnutí
- Rizika a příležitosti
- Vyjednávací prostor

📈 **5. TRŽNÍ POZICE**
- Pozice vůči konkurenci
- Rychlost prodeje na trhu
- Sezonní vlivy na cenu
- Budoucí vývoj hodnoty

⚠️ **6. SKRYTÉ NÁKLADY A RIZIKA**
- Očekávané náklady na opravy
- Pojistné a provozní náklady
- Ztráta hodnoty (odpisy)
- Právní a technická rizika

💡 **7. PRAKTICKÁ DOPORUČENÍ**
- Alternativní vozidla ve stejné kategorii
- Optimální timing pro nákup/prodej
- Financování a daňové aspekty
- Konkrétní next steps

Styl: Expertní, hloubkový, praktický s jasnými doporučeními
Formát: Strukturovaný s jasným závěrem a akčními kroky
Jazyk: Čeština
Délka: 600-800 slov (kompletní analýza)`;

      // Add analysis requirements to the user message
      messages[messages.length - 1].content += analysisRequirements;
    } else {
      // For photos, add analysis requirements to the text part
      const textContent = messages[messages.length - 1].content.find((c: any) => c.type === "text");
      if (textContent) {
        textContent.text += `

POŽADOVANÁ ANALÝZA Z FOTOGRAFIÍ - musí být KOMPLETNÍ a HLOUBKOVÁ:

🔍 **1. IDENTIFIKACE Z FOTEK**
- Přesná identifikace vozidla/produktu (značka, model, rok)
- Viditelné technické detaily a vybavení
- Typ, barva, styl

💰 **2. CENOVÁ ANALÝZA PODLE STAVU**
- Odhad hodnoty podle vizuálního stavu
- Porovnání s tržními cenami
- Vliv opotřebení na cenu

📊 **3. VIZUÁLNÍ HODNOCENÍ STAVU**
- Detailní popis stavu z fotografií
- Viditelné závady a poškození
- Kvalita a péče o vozidlo/produkt
- Odhad stavu (1-10)

🎯 **4. DOPORUČENÍ PODLE FOTEK**
- Jasné doporučení ANO/NE pro nákup
- Co dělat s identifikovanými problémy
- Doporučená další kontrola

📈 **5. TRŽNÍ POZICE PODLE STAVU**
- Je cena odpovídající stavu?
- Rychlost prodeje v tomto stavu
- Konkurenční výhody/nevýhody

⚠️ **6. RIZIKA Z FOTEK**
- Skryté problémy které foto neukáže
- Doporučené kontroly před koupí
- Náklady na opravu viditelných vad

💡 **7. PRAKTICKÉ KROKY**
- Co zkontrolovat osobně
- Na co se ptát prodejce
- Vyjednávací prostor

Styl: Expertní analýza založená na vizuálním posouzení
Formát: Strukturovaný s jasným závěrem
Jazyk: Čeština
Délka: 600-800 slov`;
      }
    }

    // Call AI API with retry mechanism
    let response;
    let lastError;
    const maxRetries = 3;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`API call attempt ${attempt}/${maxRetries}`);
        
        response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://maigents.cz',
            'X-Title': 'Mai.cz - AI Cenová analýza',
          },
          body: JSON.stringify({
            model: 'google/gemini-2.0-flash-001',
            messages: messages,
            temperature: 0.7,
            max_tokens: 3000, // Increased for more detailed analysis with more images
          }),
        });

        if (response.ok) {
          break; // Success, exit retry loop
        }
        
        const errorText = await response.text();
        lastError = `HTTP ${response.status}: ${errorText}`;
        
        // Check if it's a rate limit or temporary error
        if (response.status === 503 || response.status === 429 || response.status === 502) {
          if (attempt < maxRetries) {
            const delay = Math.pow(2, attempt) * 1000; // Exponential backoff
            console.log(`Temporary error (${response.status}), retrying in ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
            continue;
          }
        }
        
        // For other errors, don't retry
        throw new Error(lastError);
        
      } catch (error) {
        lastError = error instanceof Error ? error.message : String(error);
        
        if (attempt < maxRetries && (lastError.includes('503') || lastError.includes('timeout') || lastError.includes('ECONNRESET'))) {
          const delay = Math.pow(2, attempt) * 1000;
          console.log(`Network error, retrying in ${delay}ms...`);
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
        
        if (attempt === maxRetries) {
          throw new Error(`API nedostupné po ${maxRetries} pokusech. Zkuste to později. Poslední chyba: ${lastError}`);
        }
      }
    }

    if (!response || !response.ok) {
      throw new Error(`API nedostupné. Zkuste to za chvíli. ${lastError || ''}`);
    }

    const data = await response.json();
    const generatedContent = data.choices?.[0]?.message?.content;

    if (!generatedContent) {
      throw new Error('Nepodařilo se vygenerovat analýzu');
    }

    // Convert markdown to HTML
    const formattedContent = formatMarkdownToHtml(generatedContent);

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: formattedContent 
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );

  } catch (error) {
    console.error('Error in pricing-estimation function:', error);

    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Nastala neočekávaná chyba při analýze'
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );
  }
}); 