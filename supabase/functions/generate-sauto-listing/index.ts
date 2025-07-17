import "jsr:@supabase/functions-js/edge-runtime.d.ts";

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
    const { productData, imageAnalysis, config } = await req.json();

    if (!productData?.title) {
      return new Response(
        JSON.stringify({ error: 'Název vozidla je povinný' }),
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

    console.log(`Generating Sauto.cz listing for: ${productData.title}`);

    // Sauto.cz specifický prompt
    const prompt = `Vytvořte profesionální inzerát pro Sauto.cz - největší český autobazar s maximální přesvědčivostí a SEO optimalizací.

INFORMACE O VOZIDLE:
Název: ${productData.title}
Cena: ${productData.price || 'Na dotaz'}
Stav: ${productData.condition || 'Použité'}
Popis: ${productData.description || ''}
Značka: ${imageAnalysis?.brand || 'Neuvedeno'}
${imageAnalysis?.structured ? `
AI ANALÝZA:
- Odhadovaná hodnota: ${imageAnalysis.structured.estimatedValue?.min || 'N/A'} - ${imageAnalysis.structured.estimatedValue?.max || 'N/A'} Kč
- Stav z fotek: ${imageAnalysis.structured.condition || 'N/A'}
- Klíčové výhody: ${imageAnalysis.structured.keyAdvantages?.join(', ') || 'N/A'}
` : ''}

SAUTO.CZ SPECIFIKA:
- Největší český autobazar s miliony návštěv
- Uživatelé hledají seriózní, transparentní inzeráty
- Důraz na technické údaje a fotografie
- Silná konkurence - musí se odlišit
- SEO optimalizace pro vyhledávání na webu

POŽADAVKY PRO SAUTO.CZ INZERÁT:

📋 NADPIS (max 80 znaků):
- Začněte značkou a modelem
- Uveďte rok, motor, kilometr
- Přidejte hlavní výhodu (serviska, záruka, atd.)
- Příklad: "Škoda Octavia 1.6 TDI 2018, 85tkm, servisní kniha"

🎯 ÚVODNÍ ODSTAVEC (hook):
- Silný first impression
- Zdůrazněte nejlepší vlastnost
- Vytvořte emocionální spojení
- Max 2-3 věty

🔧 TECHNICKÉ PARAMETRY:
✓ Motor a výkon (přesně)
✓ Převodovka a pohon
✓ Palivo a spotřeba
✓ Emisní norma (Euro 6, atd.)
✓ Barva a typ karoserie
✓ Počet majitelů

⭐ VÝBAVA (strukturovaně):
KOMFORT:
- Klimatizace/klimatronik
- Navigace/infotainment
- Vyhřívané sedačky
- Tempomat

BEZPEČNOST:
- ABS, ESP, ASR
- Airbagy (počet)
- Parkovací asistenti
- Další systémy

TECHNOLOGIE:
- LED/xenon světla
- Multifunkční volant
- Bluetooth, USB
- Originální audio

🔍 STAV A HISTORIE:
- Servisní kniha (ano/ne)
- STK/EK platnost
- Počet klíčů
- Garáž/venku
- Nekuřácké
- Bez nehod
- Originální lakování

💰 CENOVÉ ARGUMENTY:
- Proč je cena férová
- Srovnání s konkurencí
- Co je v ceně zahrnuto
- Možnost financování

📞 CALL-TO-ACTION:
- Jasná výzva k akci
- Možnost prohlídky
- Zkušební jízda
- Flexibilita v jednání

SAUTO.CZ OPTIMALIZACE:
- Klíčová slova pro vyhledávání
- Lokální SEO (město)
- Mobilní optimalizace
- Přitažlivost pro vážné kupce

STYL KOMUNIKACE:
- Profesionální ale přátelský
- Faktický a transparentní
- Důvěryhodný a seriózní
- Optimalizovaný pro český trh
- Zaměřený na hodnotu a kvalitu

DÉLKA: 400-600 slov
JAZYK: Čeština
FORMÁT: Strukturovaný s odrážkami

Vytvořte kompletní inzerát připravený k publikaci na Sauto.cz s maximální šancí na rychlý a výhodný prodej.`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz Sauto.cz Specialist'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'Jste expert na Sauto.cz s 10+ lety zkušeností. Znáte všechny trendy, požadavky uživatelů a algoritmy této platformy. Vytváříte inzeráty, které se prodávají rychle a za dobré ceny. Specializujete se na český automobilový trh a psychologii nakupování aut online.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', response.status, errorText);
      throw new Error(`OpenRouter API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const generatedContent = data.choices[0]?.message?.content;

    if (!generatedContent) {
      throw new Error('Nepodařilo se vygenerovat Sauto.cz inzerát');
    }

    // Extrakce nadpisu
    const lines = generatedContent.split('\n');
    const titleLine = lines.find(line => 
      line.trim().length > 0 && 
      line.trim().length <= 80 &&
      !line.startsWith('=') && 
      !line.startsWith('-') && 
      !line.startsWith('*') &&
      !line.startsWith('#')
    );
    const extractedTitle = titleLine?.trim() || productData.title;

    const result = {
      success: true,
      platform: 'sauto.cz',
      content: generatedContent,
      title: extractedTitle,
      metadata: {
        platform: 'Sauto.cz',
        platformUrl: 'https://www.sauto.cz',
        optimizedFor: 'Czech automotive marketplace',
        targetAudience: 'Czech car buyers',
        seoOptimized: true,
        wordCount: generatedContent.split(' ').length,
        characterCount: generatedContent.length,
        generatedAt: new Date().toISOString(),
        vehicle: {
          title: productData.title,
          price: productData.price,
          condition: productData.condition
        }
      }
    };

    console.log(`Successfully generated Sauto.cz listing: ${extractedTitle}`);

    return new Response(
      JSON.stringify(result),
      {
        status: 200,
        headers: { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      }
    );

  } catch (error) {
    console.error('Sauto.cz listing generation error:', error);
    
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error instanceof Error ? error.message : 'Neočekávaná chyba při generování Sauto.cz inzerátu'
      }),
      { 
        status: 500,
        headers: { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      }
    );
  }
}); 