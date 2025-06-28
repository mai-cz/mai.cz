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
      product_name,
      product_description,
      target_platform = 'facebook',
      target_audience = 'general',
      budget_range = 'medium',
      campaign_goal = 'conversions',
      special_offer = '',
      brand_voice = 'professional'
    } = await req.json();

    if (!product_name || !product_description) {
      return new Response(
        JSON.stringify({ error: 'Název produktu a popis jsou povinné' }),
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

    console.log(`Generating marketplace ad for: ${product_name} on ${target_platform}`);

    // Konfigurace platforem
    const platformConfigs = {
      'facebook': {
        name: 'Facebook/Meta Ads',
        headline_limit: 40,
        description_limit: 125,
        features: ['carousel', 'video', 'collection', 'dynamic'],
        targeting: 'demographic, interests, behaviors',
        best_practices: 'Use emotional hooks, clear CTAs, social proof'
      },
      'google': {
        name: 'Google Ads',
        headline_limit: 30,
        description_limit: 90,
        features: ['search', 'display', 'shopping', 'youtube'],
        targeting: 'keywords, demographics, remarketing',
        best_practices: 'Focus on search intent, include keywords, be specific'
      },
      'instagram': {
        name: 'Instagram Ads',
        headline_limit: 40,
        description_limit: 125,
        features: ['stories', 'feed', 'reels', 'explore'],
        targeting: 'visual interests, hashtags, lookalikes',
        best_practices: 'High-quality visuals, lifestyle focus, influencer style'
      },
      'tiktok': {
        name: 'TikTok Ads',
        headline_limit: 35,
        description_limit: 100,
        features: ['in-feed', 'spark', 'branded-effects'],
        targeting: 'interests, behaviors, custom audiences',
        best_practices: 'Native content style, trending sounds, authentic feel'
      },
      'linkedin': {
        name: 'LinkedIn Ads',
        headline_limit: 50,
        description_limit: 150,
        features: ['sponsored-content', 'message', 'dynamic'],
        targeting: 'job titles, companies, skills, industries',
        best_practices: 'Professional tone, B2B focus, value proposition'
      }
    };

    const platformConfig = platformConfigs[target_platform as keyof typeof platformConfigs] || platformConfigs['facebook'];

    // Cíle kampaně
    const campaignGoals = {
      'awareness': 'zvýšení povědomí o značce',
      'traffic': 'přilákání návštěvníků na web',
      'engagement': 'zapojení a interakce',
      'conversions': 'prodeje a konverze',
      'app_installs': 'instalace aplikace',
      'lead_generation': 'generování leadů'
    };

    const selectedGoal = campaignGoals[campaign_goal as keyof typeof campaignGoals] || 'prodeje a konverze';

    // Hlasové styly
    const voiceStyles = {
      'professional': 'profesionální a důvěryhodný',
      'friendly': 'přátelský a přístupný',
      'energetic': 'energický a nadšený',
      'luxury': 'luxusní a exkluzivní',
      'casual': 'neformální a relaxovaný',
      'urgent': 'naléhavý a akční'
    };

    const selectedVoice = voiceStyles[brand_voice as keyof typeof voiceStyles] || 'profesionální a důvěryhodný';

    const prompt = `Vytvoř kompletní reklamní kampaň pro marketplace platformu ${platformConfig.name}.

INFORMACE O PRODUKTU:
- Název: ${product_name}
- Popis: ${product_description}
- Speciální nabídka: ${special_offer || 'Žádná'}

PARAMETRY KAMPANĚ:
- Platforma: ${platformConfig.name}
- Cílová skupina: ${target_audience}
- Rozpočet: ${budget_range}
- Cíl kampaně: ${selectedGoal}
- Styl komunikace: ${selectedVoice}

TECHNICKÉ LIMITY:
- Max. délka nadpisu: ${platformConfig.headline_limit} znaků
- Max. délka popisu: ${platformConfig.description_limit} znaků

POŽADAVKY:
1. Vytvoř 3 varianty reklamních textů
2. Každá varianta musí obsahovat:
   - Poutavý nadpis (do ${platformConfig.headline_limit} znaků)
   - Popis produktu (do ${platformConfig.description_limit} znaků)  
   - Výraznou výzvu k akci (CTA)
3. Přizpůsob obsah platformě ${platformConfig.name}
4. Použij ${selectedVoice} styl komunikace
5. Zaměř se na ${selectedGoal}
6. Navrhni targeting strategie
7. Doporuč vizuální prvky

Best practices pro ${platformConfig.name}: ${platformConfig.best_practices}

Struktura odpovědi:
VARIANTA 1: [Název]
Nadpis: [text]
Popis: [text]
CTA: [text]

VARIANTA 2: [Název]
Nadpis: [text]
Popis: [text]
CTA: [text]

VARIANTA 3: [Název]
Nadpis: [text]
Popis: [text]
CTA: [text]

TARGETING STRATEGIE:
[doporučení]

VIZUÁLNÍ DOPORUČENÍ:
[návrhy]`;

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
            content: 'Jste expert na digitální marketing a tvorbu reklamních kampaní. Specializujete se na marketplace platformy a máte rozsáhlé zkušenosti s optimalizací reklam pro různé cílové skupiny.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 2500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const adContent = data.choices[0]?.message?.content;

    if (!adContent) {
      throw new Error('Nepodařilo se vygenerovat reklamní obsah');
    }

    // Formátování výsledku
    let result = `📢 REKLAMNÍ KAMPAŇ PRO ${platformConfig.name.toUpperCase()}\n\n`;
    result += `🎯 Produkt: ${product_name}\n`;
    result += `📱 Platforma: ${platformConfig.name}\n`;
    result += `👥 Cílová skupina: ${target_audience}\n`;
    result += `🎯 Cíl kampaně: ${selectedGoal}\n`;
    result += `🗣️ Styl komunikace: ${selectedVoice}\n`;
    result += `💰 Rozpočet: ${budget_range}\n`;
    if (special_offer) {
      result += `🎁 Speciální nabídka: ${special_offer}\n`;
    }
    result += `\n📝 REKLAMNÍ TEXTY:\n\n`;
    
    result += adContent;
    
    result += `\n\n💡 TIPY PRO OPTIMALIZACI:\n`;
    result += `• A/B testujte různé varianty textů\n`;
    result += `• Sledujte CTR (Click-Through Rate) a konverze\n`;
    result += `• Použijte kvalitní obrázky nebo videa\n`;
    result += `• Pravidelně aktualizujte kreativy\n`;
    result += `• Optimalizujte na základě dat\n`;
    result += `• Využijte retargeting pro návštěvníky\n\n`;
    
    result += `📊 KLÍČOVÉ METRIKY K SLEDOVÁNÍ:\n`;
    result += `• CTR (Click-Through Rate)\n`;
    result += `• CPC (Cost Per Click)\n`;
    result += `• Conversion Rate\n`;
    result += `• ROAS (Return on Ad Spend)\n`;
    result += `• Cost per Acquisition (CPA)\n`;
    
    result += `\n🎨 TECHNICKÉ SPECIFIKACE PRO ${platformConfig.name}:\n`;
    result += `• Maximální délka nadpisu: ${platformConfig.headline_limit} znaků\n`;
    result += `• Maximální délka popisu: ${platformConfig.description_limit} znaků\n`;
    result += `• Podporované formáty: ${platformConfig.features.join(', ')}\n`;
    result += `• Targeting možnosti: ${platformConfig.targeting}\n`;

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: result,
        ad_content: adContent,
        product_name: product_name,
        platform: platformConfig.name,
        target_audience: target_audience,
        campaign_goal: selectedGoal,
        brand_voice: selectedVoice,
        platform_limits: {
          headline_limit: platformConfig.headline_limit,
          description_limit: platformConfig.description_limit
        },
        special_offer: special_offer,
        type: 'marketplace_ad'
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