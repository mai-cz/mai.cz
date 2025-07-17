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
      imageUrls,
      imageBase64s,
      language = 'cs',
      detailLevel = 'comprehensive'
    } = await req.json();

    if ((!imageUrls || imageUrls.length === 0) && (!imageBase64s || imageBase64s.length === 0)) {
      return new Response(
        JSON.stringify({ error: 'Nejméně jeden obrázek je povinný' }),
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

    console.log(`Analyzing ${(imageUrls?.length || 0) + (imageBase64s?.length || 0)} auto/moto images`);

    // Specializovaný prompt pro auto/moto analýzu
    const analysisPrompt = `Proveďte EXTRÉMNĚ DETAILNÍ analýzu automobilových/motocyklových fotografií jako odborný auto-expert a pojišťovací znalec.

POŽADOVANÁ ANALÝZA:

🚗 IDENTIFIKACE VOZIDLA:
- Značka: (zjistěte přesnou značku podle loga, designu)
- Model: (identifikujte konkrétní model podle tvaru)
- Generace/facelift: (určete výrobní období)
- Typ karoserie: (sedan, hatchback, kombi, SUV, cabrio...)
- Rok výroby: (odhad podle designu a detailů)

🔧 TECHNICKÉ ÚDAJE:
- Motor: (odhad podle označení, výfuku, zvuku)
- Pohon: (přední/zadní/4x4 podle vzhledu)
- Převodovka: (manuální/automat podle řadicí páky)
- Výbava: (rozpoznejte úroveň výbavy podle detailů)

🎨 VIZUÁLNÍ CHARAKTERISTIKA:
- Barva: (přesný název barvy včetně efektu)
- Stav laku: (škrábance, fade, lesk)
- Pneumatiky: (značka, stav, profil, velikost)
- Disky: (originální/aftermarket, stav, design)

⚙️ VÝBAVA A DETAILY:
- Světla: (halogen/xenon/LED, stav)
- Interiér: (materiály, barva, opotřebení)
- Elektronika: (navigace, displeje, ovládání)
- Komfort: (klimatizace, sedačky, rozhlas)

🔍 STAV A KVALITA:
- Celkový stav: (1-10 bodů s detailním zdůvodněním)
- Viditelné vady: (konkrétní poškození s popisem)
- Opotřebení: (kde a jak moc)
- Historie: (odhad péče, servis, garáž)

💰 TRŽNÍ ANALÝZA:
- Odhadovaná hodnota: (rozsah v Kč)
- Faktory ovlivňující cenu: (pozitivní/negativní)
- Doporučení pro prodej: (co zdůraznit/opravit)
- Srovnání s trhem: (nad/pod průměrem)

🎯 PRODEJNÍ STRATEGIE:
- Klíčové výhody: (co nejvíc láká kupce)
- Cílová skupina: (kdo je ideální kupec)
- Doporučené platformy: (Sauto, TipCars, Facebook...)
- Fotografické tipy: (co dofotit/vylepšit)

⚠️ UPOZORNĚNÍ:
- Kritické problémy: (co může kupce odradit)
- Doporučené opravy: (před prodejem)
- Rizikové faktory: (co zkontrolovat)

${detailLevel === 'comprehensive' ? `

🔬 EXPERT INSIGHTS:
- Zvláštnosti modelu: (známé problémy/výhody)
- Sériové vybavení vs. příplatkové
- Investiční potenciál: (bude držet hodnotu?)
- Servisní náklady: (drahé/levné na údržbu)

` : ''}

INSTRUKCE:
- Buďte konkrétní, faktický a odborný
- Používejte automotive terminologii
- Všechny odhady zdůvodněte
- Jazyk: ${language === 'cs' ? 'čeština' : language === 'sk' ? 'slovenština' : 'angličtina'}
- Formát: strukturovaný, přehledný

Vraťte KOMPLEXNÍ analýzu jako automotive expert s 20+ lety zkušeností.`;

    // Připrava zpráv pro AI model
    const messages = [
      {
        role: 'system',
        content: `Jste renomovaný automobilový expert a znalec s více než 20 lety zkušeností v automobilovém průmyslu. Specializujete se na:
        - Identifikaci vozidel všech značek a modelů
        - Odhad stavu a hodnoty vozidel
        - Pojišťovací znalectví
        - Automobilový trh v České republice a na Slovensku
        - Photography expertise pro auto prodej
        
        Vaše analýzy jsou extrémně přesné a detailní. Dokážete rozpoznat i nejmenší detaily, které ovlivňují hodnotu vozidla. Máte encyklopedické znalosti všech automobilových značek, modelů a jejich historii.`
      },
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: analysisPrompt
          }
        ]
      }
    ];

    // Přidání obrázků do zprávy
    if (imageUrls && imageUrls.length > 0) {
      imageUrls.forEach((url: string) => {
        messages[1].content.push({
          type: 'image_url',
          image_url: { url }
        });
      });
    }

    if (imageBase64s && imageBase64s.length > 0) {
      imageBase64s.forEach((base64: string) => {
        messages[1].content.push({
          type: 'image_url',
          image_url: { url: base64 }
        });
      });
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz Auto/Moto AI Vision Expert'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-exp',
        messages: messages,
        max_tokens: 3000,
        temperature: 0.3, // Nižší temperatura pro přesnější technické informace
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', response.status, errorText);
      throw new Error(`OpenRouter API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const analysisContent = data.choices[0]?.message?.content;

    if (!analysisContent) {
      throw new Error('Nepodařilo se provést analýzu obrázků');
    }

    // Parsování analýzy pro strukturované údaje
    const analysis = parseVehicleAnalysis(analysisContent);

    const result = {
      success: true,
      analysis: {
        rawAnalysis: analysisContent,
        structured: analysis,
        metadata: {
          imagesAnalyzed: (imageUrls?.length || 0) + (imageBase64s?.length || 0),
          language: language,
          detailLevel: detailLevel,
          analyzedAt: new Date().toISOString(),
          model: 'gemini-2.0-flash-exp',
          confidence: analysis.confidence || 'high'
        }
      }
    };

    console.log(`Successfully analyzed ${(imageUrls?.length || 0) + (imageBase64s?.length || 0)} auto/moto images`);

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
    console.error('Auto/Moto image analysis error:', error);
    
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error instanceof Error ? error.message : 'Neočekávaná chyba při analýze obrázků'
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

// Funkce pro parsování analýzy do strukturovaných dat
function parseVehicleAnalysis(analysisText: string) {
  const analysis: any = {
    confidence: 'medium'
  };

  try {
    // Extrakce základních informací pomocí regexů
    const brandMatch = analysisText.match(/Značka:?\s*([^\n]+)/i);
    if (brandMatch) analysis.brand = brandMatch[1].trim();

    const modelMatch = analysisText.match(/Model:?\s*([^\n]+)/i);
    if (modelMatch) analysis.model = modelMatch[1].trim();

    const yearMatch = analysisText.match(/Rok výroby:?\s*([^\n]+)/i);
    if (yearMatch) analysis.year = yearMatch[1].trim();

    const colorMatch = analysisText.match(/Barva:?\s*([^\n]+)/i);
    if (colorMatch) analysis.color = colorMatch[1].trim();

    const conditionMatch = analysisText.match(/Celkový stav:?\s*([^\n]+)/i);
    if (conditionMatch) analysis.condition = conditionMatch[1].trim();

    // Extrakce odhadované hodnoty
    const valueMatch = analysisText.match(/Odhadovaná hodnota:?\s*([^\n]+)/i);
    if (valueMatch) {
      const valueText = valueMatch[1];
      const priceNumbers = valueText.match(/(\d+[\d\s]*)/g);
      if (priceNumbers && priceNumbers.length >= 2) {
        analysis.estimatedValue = {
          min: parseInt(priceNumbers[0].replace(/\s/g, '')),
          max: parseInt(priceNumbers[1].replace(/\s/g, '')),
          currency: 'CZK'
        };
      }
    }

    // Extrakce klíčových výhod
    const advantagesMatch = analysisText.match(/Klíčové výhody:?\s*([^🎯⚠️💰🔍]+)/i);
    if (advantagesMatch) {
      analysis.keyAdvantages = advantagesMatch[1]
        .split(/[-•]\s*/)
        .map(item => item.trim())
        .filter(item => item.length > 0);
    }

    // Extrakce doporučených platforem
    const platformsMatch = analysisText.match(/Doporučené platformy:?\s*([^\n]+)/i);
    if (platformsMatch) {
      analysis.recommendedPlatforms = platformsMatch[1]
        .split(/[,;]\s*/)
        .map(platform => platform.trim())
        .filter(platform => platform.length > 0);
    }

    // Nastavení confidence na základě množství extrakovaných dat
    const extractedFields = Object.keys(analysis).length - 1; // -1 for confidence field
    if (extractedFields >= 6) analysis.confidence = 'high';
    else if (extractedFields >= 3) analysis.confidence = 'medium';
    else analysis.confidence = 'low';

  } catch (error) {
    console.error('Error parsing vehicle analysis:', error);
    analysis.confidence = 'low';
  }

  return analysis;
} 