import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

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
      user_id,
      force_reanalysis = false,
      // Fallback pro přímé volání s parametry (pro kompatibilitu)
      company_name,
      industry,
      description = '',
      target_audience = '',
      values = '',
      competitors = '',
      additional_info = '',
      analysis_depth = 'comprehensive'
    } = await req.json();

    if (!user_id && (!company_name || !industry)) {
      return new Response(
        JSON.stringify({ error: 'user_id nebo (company_name + industry) jsou povinné' }),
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
    const SUPABASE_URL = Deno.env.get('SUPABASE_URL');
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (!OPENROUTER_API_KEY) {
      throw new Error('OpenRouter API klíč není nakonfigurován');
    }

    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error('Supabase konfigurace není kompletní');
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    let brandData: any = {};

    // Načti data z databáze pokud je poskytnut user_id
    if (user_id) {
      console.log(`Loading brand context for user: ${user_id}`);
      
      const { data: brandContext, error: dbError } = await supabase
        .from('user_brand_contexts')
        .select('*')
        .eq('user_id', user_id)
        .single();

      if (dbError && dbError.code !== 'PGRST116') {
        throw new Error(`Database error: ${dbError.message}`);
      }

      if (!brandContext) {
        throw new Error('Brand context nenalezen pro daného uživatele');
      }

      // Extrahuj data z brand contextu
      brandData = {
        company_name: brandContext.company_name || 'Vaše společnost',
        industry: brandContext.industry || 'Obecné',
        description: brandContext.description || '',
        target_audience: brandContext.target_audience || '',
        values: brandContext.values || '',
        competitors: brandContext.competitors || '',
        additional_info: brandContext.additional_info || '',
        xml_feed_url: brandContext.xml_feed_url,
        website_url: brandContext.website_url,
        uploaded_documents: brandContext.uploaded_documents || [],
        analysis_depth: brandContext.analysis_depth || 'comprehensive'
      };

      // Pokud máme XML feed nebo website URL, můžeme to použít pro obohacení analýzy
      if (brandContext.xml_feed_url || brandContext.website_url) {
        brandData.additional_info += `\nDostupné zdroje: ${[
          brandContext.xml_feed_url ? 'XML Feed' : '',
          brandContext.website_url ? 'Website' : ''
        ].filter(Boolean).join(', ')}`;
      }

    } else {
      // Použij přímé parametry
      brandData = {
        company_name,
        industry,
        description,
        target_audience,
        values,
        competitors,
        additional_info,
        analysis_depth
      };
    }

    console.log(`Generating strategic brand profile for: ${brandData.company_name} in ${brandData.industry}`);

    // Konfigrace hloubky analýzy
    const analysisConfigs = {
      'basic': {
        sections: ['brand_foundation', 'target_market', 'positioning'],
        max_tokens: 1500,
        detail_level: 'základní'
      },
      'standard': {
        sections: ['brand_foundation', 'target_market', 'positioning', 'communication_strategy', 'competitive_landscape'],
        max_tokens: 2500,
        detail_level: 'standardní'
      },
      'comprehensive': {
        sections: ['brand_foundation', 'target_market', 'positioning', 'communication_strategy', 'competitive_landscape', 'market_analysis', 'growth_strategy'],
        max_tokens: 4000,
        detail_level: 'komprehenzivní'
      }
    };

    const config = analysisConfigs[brandData.analysis_depth as keyof typeof analysisConfigs] || analysisConfigs['comprehensive'];

    const prompt = `Vytvoř ${config.detail_level} strategický brand profil pro společnost "${brandData.company_name}" v odvětví ${brandData.industry}.

VSTUPNÍ DATA:
- Název společnosti: ${brandData.company_name}
- Odvětví: ${brandData.industry}
- Popis: ${brandData.description || 'Neurčeno - definuj na základě odvětví'}
- Cílová skupina: ${brandData.target_audience || 'Neurčeno - definuj na základě odvětví'}
- Hodnoty: ${brandData.values || 'Neurčeno - navrhni relevantní'}
- Konkurenti: ${brandData.competitors || 'Neurčeno - identifikuj klíčové'}
- Další informace: ${brandData.additional_info || 'Žádné'}

POŽADOVANÉ SEKCE ANALÝZY:
${config.sections.map(section => `- ${section}`).join('\n')}

FORMÁT STRATEGICKÉHO BRAND PROFILU:

${config.sections.includes('brand_foundation') ? `
🎯 BRAND FOUNDATION
- Business Purpose: Jasně definovaný účel existence společnosti
- Mission Statement: Konkrétní mise a směřování
- Core Values: 3-5 klíčových hodnot s praktickým dopadem
- Value Proposition: Unikátní hodnotová nabídka pro zákazníky
- Brand Promise: Konkrétní slib zákazníkům
` : ''}

${config.sections.includes('target_market') ? `
👥 TARGET MARKET ANALYSIS
- Primary Target Segment: Hlavní cílová skupina (demografika, chování, potřeby)
- Secondary Segments: Vedlejší cílové skupiny s potenciálem
- Customer Pain Points: Konkrétní problémy které řešíme
- Purchase Decision Factors: Klíčové faktory ovlivňující nákup
- Customer Journey: Mapování cesty zákazníka
` : ''}

${config.sections.includes('positioning') ? `
📍 STRATEGIC POSITIONING
- Market Position: Pozice na trhu vzhledem ke konkurenci
- Competitive Advantage: Konkrétní konkurenční výhody
- Differentiation Strategy: Jak se odlišujeme od konkurence
- Brand Pillars: 3-4 nosné pilíře značky
- Positioning Statement: Stručné pozicionování (1-2 věty)
` : ''}

${config.sections.includes('communication_strategy') ? `
💬 COMMUNICATION STRATEGY
- Brand Voice: Styl komunikace a tón hlasu
- Key Messages: Hlavní sdělení pro různé segmenty
- Content Themes: Témata pro obsahovou strategii
- Channel Strategy: Doporučené komunikační kanály
- Messaging Framework: Struktura hlavních sdělení
` : ''}

${config.sections.includes('competitive_landscape') ? `
🏆 COMPETITIVE LANDSCAPE
- Direct Competitors: Přímí konkurenti a jejich pozice
- Indirect Competition: Nepřímá konkurence a substituty
- Market Share Analysis: Analýza tržních podílů
- Competitive Gaps: Mezery na trhu pro využití
- SWOT Analysis: Silné/slabé stránky, příležitosti/hrozby
` : ''}

${config.sections.includes('market_analysis') ? `
📊 MARKET ANALYSIS
- Market Size & Growth: Velikost trhu a růstové trendy
- Industry Trends: Klíčové trendy v odvětví
- Customer Behavior Shifts: Změny v chování zákazníků
- Technology Impact: Vliv technologií na trh
- Regulatory Environment: Regulatorní prostředí
` : ''}

${config.sections.includes('growth_strategy') ? `
🚀 GROWTH STRATEGY
- Market Penetration: Strategie penetrace současného trhu
- Market Development: Rozvoj nových trhů
- Product Development: Možnosti rozšíření produktů/služeb
- Strategic Partnerships: Potenciální partnerství
- Digital Transformation: Digitální příležitosti
` : ''}

📈 PERFORMANCE METRICS
- Brand Awareness KPIs: Metriky povědomí o značce
- Market Share Indicators: Indikátory tržního podílu
- Customer Satisfaction Metrics: Metriky spokojenosti zákazníků
- Business Performance KPIs: Obchodní výkonnostní ukazatele
- ROI Tracking: Sledování návratnosti investic

💼 IMPLEMENTATION ROADMAP
- Phase 1 (0-3 měsíce): Rychlé implementace a quick wins
- Phase 2 (3-12 měsíců): Střednědobé strategické cíle
- Phase 3 (1-3 roky): Dlouhodobá vize a expanze
- Resource Requirements: Potřebné zdroje a investice
- Timeline & Milestones: Časový plán a milníky

METODIKA:
- Používej data-driven approach a faktické analýzy
- Zaměř se na měřitelné výsledky a konkrétní akce
- Vycházej z reálných tržních podmínek a trendů
- Navrhuj prakticky realizovatelné strategie
- Buď konkrétní s čísly, procenty a odhady kde je to možné
- Vše formuluj profesionálně a business-orientovaně
- Odpovídej v češtině
- NEPOUŽÍVEJ esoterické či spirituální termíny - zůstaň čistě business-orientovaný

Vytvoř nyní strategický brand profil:`;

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
            content: 'Jste senior strategický poradce a brand consultant s 15+ lety zkušeností. Specializujete se na data-driven brand strategie, market research a business development. Váš přístup je pragmatický, racionální a zaměřený na měřitelné výsledky. Vyvarujte se esoterických nebo spirituálních termínů.'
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

    // Generování strategických doporučení
    const recommendationsPrompt = `Na základě brand profilu pro ${brandData.company_name}, poskytni 5 klíčových strategických doporučení pro budování značky v odvětví ${brandData.industry}. Zaměř se na praktické kroky s konkrétními metrikami a časovým harmonogramem. Buď striktně business-orientovaný.`;

    const recommendationsResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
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
            content: 'Jste strategický poradce zaměřený na praktické implementace brand strategií s důrazem na ROI a měřitelné výsledky. Vyvarujte se jakýchkoliv esoterických přístupů.'
          },
          {
            role: 'user',
            content: recommendationsPrompt
          }
        ],
        max_tokens: 800,
        temperature: 0.6,
      }),
    });

    let strategicRecommendations = '';
    if (recommendationsResponse.ok) {
      const recommendationsData = await recommendationsResponse.json();
      strategicRecommendations = recommendationsData.choices[0]?.message?.content || '';
    }

    // Uložení výsledku do databáze pokud je poskytnut user_id
    if (user_id) {
      // Mapa nového business-orientovaného obsahu na databázové sloupce
      const analysisResult = {
        brand_profile: brandProfile,
        strategic_recommendations: strategicRecommendations,
        generated_at: new Date().toISOString(),
        analysis_depth: config.detail_level,
        type: 'business_strategic_profile'
      };

      const updateData = {
        // Základní metadata
        tone_summary: 'Strategický business profil značky',
        keywords: ['brand_profil', 'strategie', 'business', brandData.industry],
        cta_style: 'Profesionální, cílený a ROI-orientovaný',
        
        // Mapování business-orientovaného obsahu na existující sloupce
        brand_essence: `STRATEGICKÝ BRAND PROFIL - ${brandData.company_name}\n\n${brandProfile.substring(0, 800)}...`,
        brand_psychology: `TRŽNÍ ANALÝZA A POSITIONING:\n\n${strategicRecommendations || 'Strategická doporučení byla vygenerována v rámci hlavního profilu.'}`,
        brand_personality: `BUSINESS CHARAKTERISTIKA:\n• Společnost: ${brandData.company_name}\n• Odvětví: ${brandData.industry}\n• Zaměření: Data-driven brand strategie\n• Přístup: ROI-orientovaný, měřitelný, pragmatický`,
        brand_archetype: `STRATEGICKÝ FRAMEWORK:\n• Typ analýzy: ${config.detail_level}\n• Metodika: Data-driven business approach\n• Focus: Market positioning & competitive advantage\n• Output: Actionable strategic recommendations`,
        communication_patterns: `KOMUNIKAČNÍ STRATEGIE:\n• Tón: Profesionální a důvěryhodný\n• Styl: Business-orientovaný, faktický\n• Zaměření: ROI a měřitelné výsledky\n• Kanály: B2B optimalizované platformy`,
        competitive_positioning: strategicRecommendations ? `KONKURENČNÍ VÝHODA A POSITIONING:\n\n${strategicRecommendations}` : 'Strategické positioning bylo analyzováno v rámci hlavního profilu.',
        
        // Kompletní výsledek analýzy
        analysis_result: analysisResult,
        updated_at: new Date().toISOString()
      };

      const { error: updateError } = await supabase
        .from('user_brand_contexts')
        .update(updateData)
        .eq('user_id', user_id);

      if (updateError) {
        console.error('Error updating brand context:', updateError);
        // Neházej chybu, jen zalóguj - hlavní response pošleme i tak
      }
    }

    // Formátování výsledku
    let result = `📊 STRATEGICKÝ BRAND PROFIL - ${brandData.company_name.toUpperCase()}\n\n`;
    result += `ℹ️ ZÁKLADNÍ ÚDAJE:\n`;
    result += `• Společnost: ${brandData.company_name}\n`;
    result += `• Odvětví: ${brandData.industry}\n`;
    result += `• Typ analýzy: ${config.detail_level}\n`;
    result += `• Datum: ${new Date().toLocaleDateString('cs-CZ')}\n\n`;
    
    result += `📋 STRATEGICKÁ ANALÝZA:\n\n`;
    result += brandProfile;
    
    if (strategicRecommendations) {
      result += `\n\n🎯 IMPLEMENTAČNÍ DOPORUČENÍ:\n\n`;
      result += strategicRecommendations;
    }
    
    result += `\n\n📈 MONITORING A EVALUACE:\n`;
    result += `• Pravidelné sledování brand awareness metrik\n`;
    result += `• Kvartální vyhodnocení tržní pozice\n`;
    result += `• Analýza ROI brandových aktivit\n`;
    result += `• Tracking konverzí a customer engagement\n`;
    result += `• Benchmarking vůči konkurenci\n\n`;
    
    result += `🔄 AKČNÍ PLÁN:\n`;
    result += `1. Provedení stakeholder alignmentu na brand strategii\n`;
    result += `2. Vytvoření brand guidelines dokumentu\n`;
    result += `3. Implementace konzistentní vizuální identity\n`;
    result += `4. Launch brandové komunikační kampaně\n`;
    result += `5. Nastavení monitoring systému a KPIs\n\n`;
    
    result += `💡 Doporučení: Tento brand profil slouží jako strategický základ pro všechny marketingové a komunikační aktivity. Pravidelně aktualizujte na základě tržních změn.`;

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: result,
        brand_profile: brandProfile,
        strategic_insights: strategicRecommendations,
        company_name: brandData.company_name,
        industry: brandData.industry,
        analysis_depth: brandData.analysis_depth,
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