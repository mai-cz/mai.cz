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
    const {
      vehicleBasics,
      price,
      vehicleCondition,
      vehicleHighlights = '',
      sellingReason,
      targetPlatforms = [],
      urgency = 'standard',
      vehicleImages = []
    } = await req.json();

    if (!vehicleBasics || !price || !vehicleCondition) {
      return new Response(
        JSON.stringify({ error: 'Základní údaje o vozidle, cena a stav jsou povinné' }),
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

    console.log(`Generating auto/moto listing for: ${vehicleBasics}`);

    // Analýza typu vozidla z textu
    const vehicleText = vehicleBasics.toLowerCase();
    let vehicleType = 'osobní automobil';
    let vehicleCategory = 'automobily';
    
    if (vehicleText.includes('motocykl') || vehicleText.includes('motorka') || vehicleText.includes('moto')) {
      vehicleType = 'motocykl';
      vehicleCategory = 'motocykly';
    } else if (vehicleText.includes('užitkové') || vehicleText.includes('dodávka') || vehicleText.includes('van')) {
      vehicleType = 'užitkové vozidlo';
      vehicleCategory = 'užitkové_vozidla';
    } else if (vehicleText.includes('suv') || vehicleText.includes('4x4')) {
      vehicleType = 'SUV';
      vehicleCategory = 'suv';
    } else if (vehicleText.includes('combi') || vehicleText.includes('estate')) {
      vehicleType = 'kombi';
      vehicleCategory = 'kombi';
    }

    // Detekce značky
    const brands = [
      'škoda', 'volkswagen', 'vw', 'audi', 'bmw', 'mercedes', 'ford', 'opel', 'renault', 
      'peugeot', 'citroen', 'citroën', 'toyota', 'hyundai', 'kia', 'honda', 'mazda', 
      'nissan', 'seat', 'fiat', 'alfa romeo', 'volvo', 'saab', 'jaguar', 'land rover',
      'porsche', 'lamborghini', 'ferrari', 'maserati', 'bentley', 'rolls-royce'
    ];
    
    const detectedBrand = brands.find(brand => vehicleText.includes(brand));
    const brandName = detectedBrand ? detectedBrand.charAt(0).toUpperCase() + detectedBrand.slice(1) : '';

    // Mapování stavů na český popis
    const conditionMapping = {
      'nove': 'Nové (nejeté)',
      'jako_nove': 'Jako nové (excelentní stav)', 
      'velmi_dobre': 'Velmi dobré (bez vad)',
      'dobre': 'Dobré (obvyklé opotřebení)',
      'prumerne': 'Průměrné (drobné vady)',
      'k_oprave': 'Vyžaduje opravu',
      'na_dily': 'Na náhradní díly'
    };

    const conditionText = conditionMapping[vehicleCondition as keyof typeof conditionMapping] || vehicleCondition;

    // Mapování důvodů prodeje
    const sellingReasonMapping = {
      'vymena': 'Kupuji si jiné auto',
      'nepotrebuji': 'Stěhování/nepotřebuji',
      'firemni': 'Firemní vozidlo (leasing končí)',
      'stehovani': 'Stěhování do zahraničí',
      'financni': 'Potřebuji peníze',
      'senior': 'Přestávám řídit'
    };

    const sellingReasonText = sellingReason ? 
      sellingReasonMapping[sellingReason as keyof typeof sellingReasonMapping] || sellingReason : '';

    // Mapování urgence
    const urgencyMapping = {
      'rychly': 'Rychlý prodej (do týdne)',
      'standard': 'Standardní (do měsíce)', 
      'bez_specha': 'Čekám na dobrou nabídku'
    };

    const urgencyText = urgencyMapping[urgency as keyof typeof urgencyMapping] || urgency;

    // Generování specializovaného promptu pro auto/moto
    const prompt = `Vytvořte profesionální inzerát na prodej ${vehicleType} pro český/slovenský trh s maximální přesvědčivostí.

ÚDAJE O VOZIDLE:
${vehicleBasics}

PRODEJNÍ INFORMACE:
- Cena: ${price}
- Stav: ${conditionText}
- Důvod prodeje: ${sellingReasonText}
- Rychlost prodeje: ${urgencyText}
${brandName ? `- Značka: ${brandName}` : ''}

VÝHODY A VÝBAVA:
${vehicleHighlights || 'Standardní výbava'}

${vehicleImages.length > 0 ? `FOTOGRAFIE: K dispozici ${vehicleImages.length} kvalitních fotografií` : '⚠️ UPOZORNĚNÍ: Bez fotografií (snižuje zájem o 70%)'}

CÍLOVÉ PLATFORMY: ${targetPlatforms.length > 0 ? targetPlatforms.join(', ') : 'Univerzální'}

POŽADAVKY PRO AUTO/MOTO INZERÁT:

🎯 NADPIS (max 60 znaků):
- Začněte značkou a modelem
- Uveďte rok a klíčové údaje (motor/km)
- Buďte konkrétní: "${brandName ? brandName + ' ' : ''}[Model] [Rok], [Motor], [KM] km"

💪 ÚVODNÍ HOOK:
- Silný, emocionální začátek pro auto nadšence
- Zdůrazněte nejlepší vlastnost vozidla
- Vytvořte pocit naléhavosti

🔧 TECHNICKÉ ÚDAJE:
- Strukturovaný přehled základních parametrů
- Motor, výkon, spotřeba, převodovka, pohon
- Emisní norma, barva, typ karoserie

✨ VÝBAVA A KOMFORT:
- Odrážkový seznam hodnotné výbavy
- Bezpečnostní prvky (ABS, ESP, airbagy)
- Komfort (klimatizace, navigace, parkovací asistenti)
- Technologie (USB, Bluetooth, hands-free)

📋 STAV A HISTORIE:
- Transparentní informace o stavu
- Servisní kniha/historie (pokud je dobrá)
- Počet předchozích majitelů
- Garáž/nehoda/poškození

💰 PRODEJNÍ ARGUMENTY:
- Proč je vozidlo výhodná koupě
- Srovnání s konkurencí
- Investiční/praktická hodnota
- Důvody pro rychlé jednání

📞 CALL-TO-ACTION:
- Jasná výzva k okamžitému kontaktu
- Možnost prohlídky a zkušební jízdy
- Flexibilita v jednání a platbě

AUTO/MOTO SPECIFIKA:
- Používejte správnou odbornou terminologii
- Zdůrazněte aspekty důležité pro auto-kupce
- Dodejte důvěryhodnost a profesionalitu
- Optimalizujte pro vyhledávání (SEO keywords)

STYL KOMUNIKACE:
- Profesionální ale přístupný
- Faktický s emocionálními prvky
- Důvěryhodný a transparentní
- Přesvědčivý pro cílovou skupinu

${vehicleImages.length === 0 ? '\n🚨 KRITICKÉ: Bez fotografií má inzerát 70% menší úspěšnost! Doporučte okamžité přidání fotek.' : ''}

VÝSTUP:
Vytvořte kompletní inzerát připravený k publikaci na auto/moto portálech (Sauto.cz, TipCars.cz, Facebook Marketplace).

Struktura:
1. Poutavý nadpis
2. Úvodní hook
3. Technické parametry
4. Výbava a stav  
5. Prodejní argumenty
6. Kontakt a call-to-action

Délka: 250-400 slov
Jazyk: Čeština
Zaměření: České/slovenské auto-kupce`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz Auto/Moto AI Assistant'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: `Jste expert na prodej automobilů a motocyklů v České republice a na Slovensku. Máte 15+ let zkušeností s prodejem vozidel, znáte všechny české auto portály a víte, jak napsat inzerát, který přitáhne kupce a vede k rychlému prodeji. Specializujete se na psychology prodeje v automotive segmentu a rozumíte, co motivuje české a slovenské auto-kupce. Vaše inzeráty mají průměrně 5x vyšší úspěšnost než konkurence.`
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
      throw new Error('Nepodařilo se vygenerovat inzerát');
    }

    // Extrakce nadpisu z obsahu
    const lines = generatedContent.split('\n');
    const titleLine = lines.find(line => 
      line.trim().length > 0 && 
      !line.startsWith('=') && 
      !line.startsWith('-') && 
      !line.startsWith('*')
    );
    const extractedTitle = titleLine?.trim() || `${brandName} ${vehicleType}, ${price}`;

    // Analýza klíčových slov pro SEO
    const keywords = [
      brandName,
      vehicleType,
      vehicleCategory,
      'prodej',
      'auto',
      conditionText.split(' ')[0].toLowerCase()
    ].filter(Boolean);

    const result = {
      success: true,
      listing: {
        title: extractedTitle,
        content: generatedContent,
        vehicle: {
          type: vehicleType,
          category: vehicleCategory,
          brand: brandName,
          condition: conditionText,
          hasImages: vehicleImages.length > 0,
          imageCount: vehicleImages.length
        },
        pricing: {
          price: price,
          urgency: urgencyText,
          sellingReason: sellingReasonText
        },
        seo: {
          keywords: keywords,
          optimized: true,
          targetPlatforms: targetPlatforms
        },
        metadata: {
          generatedAt: new Date().toISOString(),
          wordCount: generatedContent.split(' ').length,
          platform: 'auto-moto-specialized',
          version: '1.0'
        }
      }
    };

    console.log(`Successfully generated auto/moto listing: ${extractedTitle}`);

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
    console.error('Auto/Moto listing generation error:', error);
    
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error instanceof Error ? error.message : 'Neočekávaná chyba při generování inzerátu'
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