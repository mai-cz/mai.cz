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
      company_name,
      industry,
      description = '',
      target_audience = '',
      values = '',
      competitors = '',
      additional_info = '',
      analysis_depth = 'comprehensive' // 'basic', 'standard', 'comprehensive'
    } = await req.json();

    if (!company_name || !industry) {
      return new Response(
        JSON.stringify({ error: 'Název společnosti a odvětví jsou povinné' }),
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

    console.log(`Generating brand profile for: ${company_name} in ${industry}`);

    // Konfigrace hloubky analýzy
    const analysisConfigs = {
      'basic': {
        sections: ['brand_essence', 'target_audience', 'positioning'],
        max_tokens: 1500,
        detail_level: 'základní'
      },
      'standard': {
        sections: ['brand_essence', 'target_audience', 'positioning', 'personality', 'communication'],
        max_tokens: 2500,
        detail_level: 'standardní'
      },
      'comprehensive': {
        sections: ['brand_essence', 'target_audience', 'positioning', 'personality', 'communication', 'competitive_analysis', 'market_opportunities'],
        max_tokens: 4000,
        detail_level: 'komprehenzivní'
      }
    };

    const config = analysisConfigs[analysis_depth as keyof typeof analysisConfigs] || analysisConfigs['comprehensive'];

    const prompt = `Vytvoř ${config.detail_level} brand profil pro společnost "${company_name}" v odvětví ${industry}.

ZÁKLADNÍ INFORMACE:
- Název společnosti: ${company_name}
- Odvětví: ${industry}
- Popis: ${description || 'Neuvedeno'}
- Cílová skupina: ${target_audience || 'Neurčeno - navrhni vhodnou'}
- Hodnoty: ${values || 'Neurčeno - navrhni vhodné'}
- Konkurenti: ${competitors || 'Neurčeno - identifikuj hlavní'}
- Další informace: ${additional_info || 'Žádné'}

POŽADOVANÉ SEKCE ANALÝZY:
${config.sections.map(section => `- ${section}`).join('\n')}

FORMÁT ODPOVĚDI:
Vytvoř strukturovaný brand profil s následujícími sekcemi:

${config.sections.includes('brand_essence') ? `
🎯 BRAND ESSENCE
- Brand Purpose (účel značky)
- Brand Vision (vize)
- Brand Mission (mise)
- Core Values (klíčové hodnoty)
- Unique Value Proposition
` : ''}

${config.sections.includes('target_audience') ? `
👥 TARGET AUDIENCE
- Primární cílová skupina (demografické údaje, psychografické charakteristiky)
- Sekundární cílová skupina
- Customer personas (2-3 hlavní)
- Customer journey mapping
- Pain points a potřeby
` : ''}

${config.sections.includes('positioning') ? `
📍 BRAND POSITIONING
- Positioning statement
- Brand archetype
- Competitive advantage
- Market differentiation
- Brand pillars
` : ''}

${config.sections.includes('personality') ? `
🎭 BRAND PERSONALITY
- Personality traits (5 hlavních vlastností)
- Brand voice & tone
- Communication style
- Emotional connection
- Brand character
` : ''}

${config.sections.includes('communication') ? `
💬 COMMUNICATION STRATEGY
- Key messaging framework
- Brand storytelling approach
- Content themes
- Channel preferences
- Tone of voice guidelines
` : ''}

${config.sections.includes('competitive_analysis') ? `
🏆 COMPETITIVE ANALYSIS
- Direct competitors analysis
- Indirect competitors
- Market positioning map
- Competitive advantages
- Market gaps & opportunities
` : ''}

${config.sections.includes('market_opportunities') ? `
🚀 MARKET OPPORTUNITIES
- Growth opportunities
- Market trends analysis
- Innovation areas
- Partnership possibilities
- Future market positioning
` : ''}

📊 BRAND METRICS & KPIs
- Brand awareness metrics
- Engagement indicators
- Business impact metrics
- Success tracking recommendations

💡 IMPLEMENTATION RECOMMENDATIONS
- Quick wins (0-3 měsíce)
- Medium-term goals (3-12 měsíců)
- Long-term vision (1-3 roky)
- Budget considerations
- Resource requirements

POKYNY:
- Buď konkrétní a praktický
- Používej data-driven insights
- Navrhuj měřitelné cíle
- Zohledni současné trendy v odvětví
- Poskytni actionable recommendations
- Vše v češtině

Začni analýzou nyní:`;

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
            content: 'Jste expert na brand management a strategické poradenství. Máte rozsáhlé zkušenosti s vytvářením brand profilů pro společnosti napříč různými odvětvími. Specializujete se na market research, competitive analysis a brand positioning.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: config.max_tokens,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const brandProfile = data.choices[0]?.message?.content;

    if (!brandProfile) {
      throw new Error('Nepodařilo se vygenerovat brand profil');
    }

    // Generování dodatečných insights
    const insightsPrompt = `Na základě brand profilu pro ${company_name}, poskytni 5 klíčových strategických doporučení pro budování značky v odvětví ${industry}. Zaměř se na praktické kroky a měřitelné cíle.`;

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
            role: 'system',
            content: 'Jste strategický poradce zaměřený na praktické implementace brand strategií.'
          },
          {
            role: 'user',
            content: insightsPrompt
          }
        ],
        max_tokens: 800,
        temperature: 0.6,
      }),
    });

    let strategicInsights = '';
    if (insightsResponse.ok) {
      const insightsData = await insightsResponse.json();
      strategicInsights = insightsData.choices[0]?.message?.content || '';
    }

    // Formátování výsledku
    let result = `🎨 BRAND PROFIL PRO ${company_name.toUpperCase()}\n\n`;
    result += `📋 ZÁKLADNÍ INFORMACE:\n`;
    result += `• Společnost: ${company_name}\n`;
    result += `• Odvětví: ${industry}\n`;
    result += `• Hloubka analýzy: ${config.detail_level}\n`;
    result += `• Datum vytvoření: ${new Date().toLocaleDateString('cs-CZ')}\n\n`;
    
    result += `📊 BRAND PROFIL:\n\n`;
    result += brandProfile;
    
    if (strategicInsights) {
      result += `\n\n🎯 STRATEGICKÁ DOPORUČENÍ:\n\n`;
      result += strategicInsights;
    }
    
    result += `\n\n📈 MĚŘENÍ ÚSPĚCHU:\n`;
    result += `• Pravidelně monitorujte brand awareness\n`;
    result += `• Sledujte engagement metriky\n`;
    result += `• Měřte customer satisfaction\n`;
    result += `• Analyzujte market share\n`;
    result += `• Hodnoťte brand perception\n\n`;
    
    result += `🔄 NEXT STEPS:\n`;
    result += `1. Validujte brand profil s klíčovými stakeholders\n`;
    result += `2. Vytvořte brand guidelines document\n`;
    result += `3. Implementujte brand identity napříč touchpoints\n`;
    result += `4. Nastavte brand monitoring systém\n`;
    result += `5. Naplánujte pravidelné brand audity\n\n`;
    
    result += `💡 Tip: Tento brand profil používejte jako základ pro všechny marketingové aktivity a komunikační strategie.`;

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: result,
        brand_profile: brandProfile,
        strategic_insights: strategicInsights,
        company_name: company_name,
        industry: industry,
        analysis_depth: analysis_depth,
        sections_included: config.sections,
        created_at: new Date().toISOString(),
        type: 'brand_profile'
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