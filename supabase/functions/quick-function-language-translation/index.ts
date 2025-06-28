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
      source_text, 
      target_language = 'en',
      source_language = 'auto',
      style = 'formal',
      preserve_formatting = false,
      context = ''
    } = await req.json();

    if (!source_text) {
      return new Response(
        JSON.stringify({ error: 'Text k překladu je povinný' }),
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

    // Mapování kódů jazyků na názvy
    const languageNames = {
      'en': 'angličtina',
      'de': 'němčina',
      'fr': 'francouzština',
      'es': 'španělština',
      'it': 'italština',
      'pt': 'portugalština',
      'ru': 'ruština',
      'zh': 'čínština',
      'ja': 'japonština',
      'ko': 'korejština',
      'ar': 'arabština',
      'hi': 'hindština',
      'cs': 'čeština',
      'sk': 'slovenština',
      'pl': 'polština',
      'hu': 'maďarština',
      'ro': 'rumunština',
      'bg': 'bulharština',
      'hr': 'chorvatština',
      'sr': 'srbština',
      'sl': 'slovinština',
      'et': 'estonština',
      'lv': 'lotyština',
      'lt': 'litevština',
      'fi': 'finština',
      'sv': 'švédština',
      'da': 'dánština',
      'no': 'norština',
      'nl': 'holandština',
      'tr': 'turečtina',
      'uk': 'ukrajinština',
      'he': 'hebrejština',
      'th': 'thajština',
      'vi': 'vietnamština',
      'id': 'indonéština',
      'ms': 'malajština',
      'tl': 'filipínština'
    };

    const targetLanguageName = languageNames[target_language as keyof typeof languageNames] || target_language;
    const sourceLanguageName = source_language === 'auto' ? 'automaticky rozpoznaný jazyk' : 
      (languageNames[source_language as keyof typeof languageNames] || source_language);

    // Styl překladu
    const styleInstructions = {
      'formal': 'formální a oficiální',
      'casual': 'neformální a hovorový',
      'technical': 'technický a odborný',
      'creative': 'kreativní a výrazný',
      'business': 'obchodní a profesionální'
    };

    const selectedStyle = styleInstructions[style as keyof typeof styleInstructions] || 'přirozený a plynulý';

    const contextInstruction = context ? 
      `\n\nKontext pro překlad:\n${context}` : '';

    const formattingInstruction = preserve_formatting ? 
      '\n- Zachovej původní formátování (odstavce, odrážky, odkazy, atd.)' : 
      '\n- Soustřeď se na obsah, formátování není kritické';

    const autoDetectInstruction = source_language === 'auto' ? 
      '\n- Nejdříve rozpoznej jazyk zdrojového textu' : '';

    const prompt = `Přelož následující text do jazyka: ${targetLanguageName}

Zdrojový text:
"""${source_text}"""

Pokyny pro překlad:
- Zdrojový jazyk: ${sourceLanguageName}
- Cílový jazyk: ${targetLanguageName}
- Styl překladu: ${selectedStyle}
- Buď přesný ale přirozený${autoDetectInstruction}${formattingInstruction}${contextInstruction}
- Zachovej význam a tón původního textu
- Přelož idiomy a výrazy do ekvivalentů v cílovém jazyce
- Pokud některé pojmy nemají přesný ekvivalent, vysvětli to v poznámce

Vrať pouze přeložený text. Pokud je nutné přidat poznámky nebo vysvětlení, uveď je na konci za "---".

Překlad:`;

    console.log(`Translating from ${sourceLanguageName} to ${targetLanguageName}`);

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Assistant'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001', // Gemini je vynikající v překladech
        messages: [
          {
            role: 'system',
            content: 'Jste profesionální překladatel s expertními znalostmi mnoha jazyků. Specializujete se na přesné, kontextové a přirozené překlady. Rozumíte kulturním nuancím a idiomům různých jazyků.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.3, // Nižší teplota pro přesnější překlady
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const translatedText = data.choices[0]?.message?.content;

    if (!translatedText) {
      throw new Error('Nepodařilo se vygenerovat překlad');
    }

    // Formatuj výstup
    const wordCountOriginal = source_text.split(' ').length;
    const wordCountTranslated = translatedText.split(' ').length;
    
    let result = `🌍 PŘEKLAD TEXTU\n\n`;
    result += `📝 Zdrojový jazyk: ${sourceLanguageName}\n`;
    result += `🎯 Cílový jazyk: ${targetLanguageName}\n`;
    result += `🎨 Styl: ${selectedStyle}\n`;
    result += `📊 Slova: ${wordCountOriginal} → ${wordCountTranslated}\n\n`;
    
    result += `💬 PŮVODNÍ TEXT:\n${source_text}\n\n`;
    result += `🔄 PŘELOŽENÝ TEXT:\n${translatedText.trim()}\n\n`;
    
    result += `💡 Tip: Vždy ověřte překlad u důležitých dokumentů s rodilým mluvčím.`;

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: result,
        translated_text: translatedText.trim(),
        source_language: sourceLanguageName,
        target_language: targetLanguageName,
        style: selectedStyle,
        word_count_original: wordCountOriginal,
        word_count_translated: wordCountTranslated,
        type: 'translation'
      }),
      { 
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        }
      }
    );

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Nastala neočekávaná chyba'
      }),
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        }
      }
    );
  }
}); 