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

    // Build analysis input based on method
    let analysisInput = '';
    
    if (analysisMethod === 'photos') {
      analysisInput = 'FOTOGRAFIE: Uživatel nahrál fotografie pro AI analýzu. Analyzuj stav, značku, model, rok, vybavení a viditelné závady z obrázků.';
    } else if (analysisMethod === 'url') {
      analysisInput = `URL INZERÁTU: ${adUrl}
Načti a analyzuj inzerát z této URL. Extrahuj všechny dostupné informace o vozidle.`;
    } else {
      analysisInput = `POPIS VOZIDLA: ${vehicleInfo}`;
    }

    const goalText = {
      'koupit': 'CÍLEM je rozhodnout zda koupit - poskytni jasné doporučení ANO/NE s důvody',
      'prodat': 'CÍLEM je určit optimální prodejní cenu a strategii prodeje', 
      'trh': 'CÍLEM je zjistit aktuální tržní hodnotu a pozici na trhu',
      'vymena': 'CÍLEM je posoudit vhodnost pro výměnu a doporučit alternativy',
      'posouzeni': 'CÍLEM je obecné posouzení hodnoty a stavu vozidla'
    };

    const currentGoal = goalText[analysisGoal as keyof typeof goalText];

    const prompt = `Proveď KOMPLETNÍ HLOUBKOVOU AI ANALÝZU vozidla/produktu:

${analysisInput}

${currentGoal}

${budgetRange ? `ROZPOČET/OČEKÁVÁNÍ: ${budgetRange}` : ''}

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

    // Call Google Gemini 2.0 Flash
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://maigents.cz',
        'X-Title': 'Mai.cz - AI Cenová analýza',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'Jsi expertní AI analytik pro oceňování vozidel a produktů v České republice. Specializuješ se na poskytování hloubkových analýz s praktickými doporučeními.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter API error: ${response.status} - ${errorText}`);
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