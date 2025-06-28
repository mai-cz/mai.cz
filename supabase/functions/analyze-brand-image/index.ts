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
      image_url,
      image_base64,
      analysis_type = 'comprehensive', // 'basic', 'design', 'marketing', 'comprehensive'
      brand_context = '',
      specific_questions = []
    } = await req.json();

    if (!image_url && !image_base64) {
      return new Response(
        JSON.stringify({ error: 'image_url nebo image_base64 je povinné' }),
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

    console.log(`Analyzing brand image: ${analysis_type} analysis`);

    // Konfigurace typů analýzy
    const analysisConfigs = {
      'basic': {
        focus: 'základní vizuální prvky',
        sections: ['colors', 'typography', 'layout', 'overall_impression'],
        detail_level: 'basic'
      },
      'design': {
        focus: 'designové a estetické aspekty',
        sections: ['colors', 'typography', 'layout', 'composition', 'visual_hierarchy', 'design_principles'],
        detail_level: 'detailed'
      },
      'marketing': {
        focus: 'marketingový dopad a brand messaging',
        sections: ['brand_perception', 'target_audience', 'emotional_impact', 'call_to_action', 'competitive_analysis'],
        detail_level: 'strategic'
      },
      'comprehensive': {
        focus: 'komplexní brand a design analýza',
        sections: ['colors', 'typography', 'layout', 'composition', 'brand_perception', 'emotional_impact', 'target_audience', 'recommendations'],
        detail_level: 'comprehensive'
      }
    };

    const config = analysisConfigs[analysis_type as keyof typeof analysisConfigs] || analysisConfigs['comprehensive'];

    // Sestavení promptu podle typu analýzy
    let analysisPrompt = `Proveď ${config.detail_level} analýzu této brand image s fokusem na ${config.focus}.

${brand_context ? `KONTEXT ZNAČKY:\n${brand_context}\n\n` : ''}

POŽADOVANÉ OBLASTI ANALÝZY:
${config.sections.map(section => `- ${section}`).join('\n')}

${specific_questions.length > 0 ? `\nSPECIFICKÉ OTÁZKY:\n${specific_questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}\n` : ''}

STRUKTURA ANALÝZY:

${config.sections.includes('colors') ? `
🎨 BAREVNÁ ANALÝZA:
- Dominantní barvy a jejich psychologický význam
- Barevná harmonie a kontrast
- Brandové barvy a jejich účinnost
- Emocionální dopad barevné palety
` : ''}

${config.sections.includes('typography') ? `
📝 TYPOGRAFIE:
- Analýza fontů a jejich charakteristik
- Čitelnost a hierarchie textu
- Osobnost a styl písma
- Soulad s brand identitou
` : ''}

${config.sections.includes('layout') ? `
📐 LAYOUT A KOMPOZICE:
- Uspořádání prvků a struktura
- Použití bílého prostoru
- Vizuální rovnováha
- Flow a vedení pohledu
` : ''}

${config.sections.includes('composition') ? `
🖼️ VIZUÁLNÍ KOMPOZICE:
- Pravidlo třetin a kompoziční techniky
- Focal points a vizuální hierachie
- Rytmus a harmonie prvků
- Profesionalita provedení
` : ''}

${config.sections.includes('brand_perception') ? `
🏷️ BRAND PERCEPTION:
- Jak image reprezentuje značku
- Brandová konzistence
- Credibilita a trust factors
- Brand archetype a personality
` : ''}

${config.sections.includes('emotional_impact') ? `
❤️ EMOCIONÁLNÍ DOPAD:
- Jaké emoce image vyvolává
- Psychologické triggers
- Atmosféra a mood
- Emocionální spojení s publikem
` : ''}

${config.sections.includes('target_audience') ? `
👥 CÍLOVÁ SKUPINA:
- Pro koho je image určena
- Demografické a psychografické aspekty
- Cultural fit a relevance
- Generational appeal
` : ''}

${config.sections.includes('call_to_action') ? `
📢 CALL TO ACTION:
- Přítomnost a účinnost CTA
- Jasnost sdělení
- Motivační faktory
- Conversion potential
` : ''}

${config.sections.includes('competitive_analysis') ? `
🏆 KONKURENČNÍ ANALÝZA:
- Jak se liší od běžných řešení
- Unique selling points
- Market positioning
- Competitive advantages
` : ''}

${config.sections.includes('design_principles') ? `
⚖️ DESIGNOVÉ PRINCIPY:
- Dodržování designových pravidel
- Modernita vs. tradice
- Accessibility considerations
- Technical execution quality
` : ''}

${config.sections.includes('visual_hierarchy') ? `
📊 VIZUÁLNÍ HIERARCHIE:
- Pořadí důležitosti prvků
- Attention flow
- Information architecture
- User experience aspekty
` : ''}

${config.sections.includes('recommendations') ? `
💡 DOPORUČENÍ:
- Konkrétní návrhy na zlepšení
- Quick wins
- Long-term improvements
- A/B testing možnosti
` : ''}

${config.sections.includes('overall_impression') ? `
⭐ CELKOVÝ DOJEM:
- První dojem a impact
- Profesionalita
- Memorability
- Brand fit a consistency
` : ''}

POKYNY:
- Buď konkrétní a actionable
- Používej marketingové a designové termíny
- Poskytni konstruktivní feedback
- Zaměř se na business impact
- Odpovídej v češtině
- Buď objektívní ale inspirující

Proveď analýzu nyní:`;

    // Příprava image dat pro API
    let imageData: any;
    if (image_base64) {
      imageData = {
        type: "base64",
        media_type: "image/jpeg",
        data: image_base64
      };
    } else {
      imageData = {
        type: "image_url",
        image_url: {
          url: image_url,
          detail: "high"
        }
      };
    }

    // API volání na Claude s vision
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Assistant'
      },
      body: JSON.stringify({
        model: 'anthropic/claude-3.5-sonnet',
        messages: [
          {
            role: 'system',
            content: 'Jste expert na brand design, vizuální marketing a uživatelské rozhraní. Máte rozsáhlé zkušenosti s analýzou visual identity, designových trendů a psychologie barev. Specializujete se na poskytování actionable insights pro zlepšení brand komunikace.'
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: analysisPrompt
              },
              image_base64 ? {
                type: 'image',
                source: imageData
              } : {
                type: 'image_url',
                image_url: imageData.image_url
              }
            ]
          }
        ],
        max_tokens: 3000,
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('OpenRouter API error:', errorData);
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const analysis = data.choices[0]?.message?.content;

    if (!analysis) {
      throw new Error('Nepodařilo se provést analýzu obrázku');
    }

    // Dodatečná analýza pro extractování klíčových insights
    const insightsPrompt = `Na základě této brand image analýzy, poskytni 3 nejvýznamnější insights a 3 konkrétní akční doporučení:

${analysis}

Odpověz stručně a konkrétně.`;

    let keyInsights = '';
    try {
      const insightsResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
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
              role: 'user',
              content: insightsPrompt
            }
          ],
          max_tokens: 600,
          temperature: 0.4,
        }),
      });

      if (insightsResponse.ok) {
        const insightsData = await insightsResponse.json();
        keyInsights = insightsData.choices[0]?.message?.content || '';
      }
    } catch (error) {
      console.warn('Failed to generate insights:', error);
    }

    // Formátování výsledku
    let result = `🖼️ BRAND IMAGE ANALÝZA\n\n`;
    result += `📊 Typ analýzy: ${config.focus}\n`;
    result += `🎯 Detailnost: ${config.detail_level}\n`;
    result += `📅 Datum: ${new Date().toLocaleDateString('cs-CZ')}\n`;
    if (brand_context) {
      result += `🏷️ Brand kontext: ${brand_context.substring(0, 100)}${brand_context.length > 100 ? '...' : ''}\n`;
    }
    result += `\n📋 DETAILNÍ ANALÝZA:\n\n`;
    
    result += analysis;
    
    if (keyInsights) {
      result += `\n\n💎 KLÍČOVÉ INSIGHTS:\n\n`;
      result += keyInsights;
    }
    
    result += `\n\n📈 NEXT STEPS:\n`;
    result += `1. Zhodnoťte doporučení s týmem\n`;
    result += `2. Prioritizujte nejdůležitější změny\n`;
    result += `3. Vytvořte action plan s timeline\n`;
    result += `4. Implementujte a testujte změny\n`;
    result += `5. Měřte impact na brand metriky\n\n`;
    
    result += `💡 Tip: Používejte tuto analýzu pro optimalizaci všech brand touchpoints.`;

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: result,
        analysis: analysis,
        key_insights: keyInsights,
        analysis_type: analysis_type,
        config: config,
        image_source: image_url ? 'url' : 'base64',
        analyzed_at: new Date().toISOString(),
        type: 'brand_image_analysis'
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