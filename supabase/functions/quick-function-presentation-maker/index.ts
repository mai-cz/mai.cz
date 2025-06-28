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
      topic, 
      presentation_type = 'business',
      target_audience = 'obecné publikum',
      slides_count = 10,
      include_speaker_notes = true,
      language = 'cs'
    } = await req.json();

    if (!topic) {
      return new Response(
        JSON.stringify({ error: 'Téma prezentace je povinné' }),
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

    // Typy prezentací
    const presentationTypes = {
      'business': 'obchodní prezentace',
      'educational': 'vzdělávací prezentace',
      'sales': 'prodejní prezentace',
      'pitch': 'startup pitch',
      'conference': 'konferenční přednáška',
      'workshop': 'workshop',
      'report': 'reportní prezentace'
    };

    const selectedType = presentationTypes[presentation_type as keyof typeof presentationTypes] || 'obecná prezentace';

    // Jazykové mutace
    const languageInstructions = {
      'cs': {
        title: 'NÁVRH PREZENTACE',
        slide: 'SNÍMEK',
        content: 'OBSAH',
        speaker_notes: 'POZNÁMKY PRO ŘEČNÍKA',
        visual_suggestions: 'NÁVRHY VIZUÁLŮ',
        duration: 'DOPORUČENÁ DOBA'
      },
      'en': {
        title: 'PRESENTATION PROPOSAL',
        slide: 'SLIDE',
        content: 'CONTENT',
        speaker_notes: 'SPEAKER NOTES',
        visual_suggestions: 'VISUAL SUGGESTIONS',
        duration: 'RECOMMENDED DURATION'
      }
    };

    const lang = languageInstructions[language as keyof typeof languageInstructions] || languageInstructions['cs'];

    const prompt = `Vytvoř profesionální prezentaci na téma: "${topic}"

Parametry prezentace:
- Typ: ${selectedType}
- Cílové publikum: ${target_audience}
- Počet snímků: ${slides_count}
- Jazyk: ${language}

Požadavky:
1. Vytvoř strukturovaný obsah pro ${slides_count} snímků
2. Každý snímek by měl mít:
   - Výstižný název
   - Klíčové body obsahu (3-5 bodů)
   - Návrhy pro vizuální prvky (grafy, obrázky, ikony)
   ${include_speaker_notes ? '- Poznámky pro řečníka s dodatečnými informacemi' : ''}
3. Začni úvodním snímkem a skonči závěrem
4. Obsah přizpůsob typu prezentace a cílovému publiku
5. Používej jasný a srozumitelný jazyk
6. Navrhni logickou strukturu s plynulými přechody

Formát odpovědi:
Pro každý snímek použij následující strukturu:

## SNÍMEK [číslo]: [Název snímku]

### OBSAH:
• [Bod 1]
• [Bod 2]
• [Bod 3]

### VIZUÁLNÍ NÁVRHY:
- [Návrh 1]
- [Návrh 2]

${include_speaker_notes ? `### POZNÁMKY PRO ŘEČNÍKA:
[Podrobné informace a tipy pro prezentování]` : ''}

---

Začni nyní:`;

    console.log(`Creating presentation for topic: ${topic}`);

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Assistant'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'Jste expert na tvorbu prezentací s rozsáhlými zkušenostmi v oblasti corporate communications, vzdělávání a prodeje. Specializujete se na vytváření poutavých, strukturovaných a účinných prezentací pro různé typy publika.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 3000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const presentationContent = data.choices[0]?.message?.content;

    if (!presentationContent) {
      throw new Error('Nepodařilo se vygenerovat prezentaci');
    }

    // Formátování výsledku
    const estimatedDuration = slides_count * 2; // 2 minuty na snímek
    const slidesArray = presentationContent.split('## SNÍMEK').filter(slide => slide.trim().length > 0);
    
    let result = `📊 ${lang.title}\n\n`;
    result += `📝 Téma: ${topic}\n`;
    result += `🎯 Typ: ${selectedType}\n`;
    result += `👥 Publikum: ${target_audience}\n`;
    result += `📄 Počet snímků: ${slides_count}\n`;
    result += `⏱️ ${lang.duration}: ${estimatedDuration} minut\n`;
    result += `🌐 Jazyk: ${language}\n\n`;
    
    result += `📋 STRUKTURA PREZENTACE:\n\n`;
    
    // Přidat obsah prezentace
    result += presentationContent;
    
    result += `\n\n💡 DOPORUČENÍ PRO PREZENTACI:\n`;
    result += `• Udržujte oční kontakt s publikem\n`;
    result += `• Používejte jednoduché a čitelné fonty\n`;
    result += `• Omezte text na snímcích - více vizuálů\n`;
    result += `• Procvičte si prezentaci předem\n`;
    result += `• Připravte si odpovědi na možné otázky\n`;
    result += `• Používejte storytelling pro lepší zapamatování\n\n`;
    
    result += `🎨 TIPY PRO DESIGN:\n`;
    result += `• Konzistentní barevná paleta (max 3-4 barvy)\n`;
    result += `• Kvalitní obrázky ve vysokém rozlišení\n`;
    result += `• Dostatek bílého prostoru\n`;
    result += `• Jednoduché animace a přechody\n`;
    result += `• Čitelné velikosti písma (min. 24pt)\n`;

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: result,
        presentation_content: presentationContent,
        topic: topic,
        presentation_type: selectedType,
        audience: target_audience,
        slides_count: slides_count,
        estimated_duration: estimatedDuration,
        language: language,
        includes_speaker_notes: include_speaker_notes,
        type: 'presentation'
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