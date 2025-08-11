import "jsr:@supabase/functions-js/edge-runtime.d.ts";

interface ProductData {
  title: string;
  description: string;
  price?: number;
  category: string;
  condition: 'new' | 'used' | 'refurbished' | 'for_parts';
  brand?: string;
  specifications?: Record<string, string>;
  features?: string[];
}

interface ImageAnalysis {
  productName: string;
  category: string;
  condition: string;
  features: string[];
  color?: string;
  brand?: string;
  material?: string;
  size?: string;
  estimatedValue?: {
    min: number;
    max: number;
  };
}

interface GenerationConfig {
  language: 'cs' | 'sk' | 'en';
  tone: 'professional' | 'casual' | 'enthusiastic' | 'persuasive';
  seoOptimization: boolean;
  includeContact: boolean;
  outputFormats: string[];
  customPrompt?: string;
}

// Helper function to enhance system prompt with custom user prompt
function enhanceSystemPrompt(baseSystemPrompt: string, customPrompt?: string): string {
  if (!customPrompt || customPrompt.trim() === '') {
    return baseSystemPrompt;
  }
  
  return `${baseSystemPrompt}

🎯 DODATEČNÉ POŽADAVKY OD UŽIVATELE:
${customPrompt.trim()}

⚠️ DŮLEŽITÉ: Zahrň všechny uživatelské požadavky do výstupu, aniž by to ovlivnilo strukturu nebo kvalitu základního obsahu.`;
}

// Function to call OpenRouter API
async function callOpenRouter(prompt: string, systemPrompt: string = '') {
  const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
  
  if (!OPENROUTER_API_KEY) {
    throw new Error('OPENROUTER_API_KEY is not configured');
  }

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
              'X-Title': 'Mai.cz Monstera Agent'
    },
    body: JSON.stringify({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenRouter API error: ${response.status} ${errorText}`);
  }

  const data = await response.json();
  
  if (!data.choices || !data.choices[0] || !data.choices[0].message) {
    throw new Error('Invalid response format from OpenRouter API');
  }

  return data.choices[0].message.content;
}

// Generate Bazoš.cz listing
async function generateBazosListing(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Jsi expert na vytváření inzerátů pro Bazoš.cz se specialitou na maximalizaci prodejnosti. Vytvoř přesný a přesvědčivý inzerát v češtině, který zaujme české kupce.

🎯 BAZOŠ SPECIFIKA:
- Bazoš uživatelé hledají výhodné nákupy a rychlé jednání
- Důraz na hodnotu za peníze a důvěryhodnost prodejce
- Přímočarý, ale přátelský tón
- Konkrétní detaily zvyšují důvěru

📋 POVINNÉ ELEMENTY:
- Poutavý nadpis (max 50 znaků) s klíčovým slovem a stavem
- Detailní popis využívající VŠECHNY informace z analýzy obrázku
- Konkrétní stav s detaily (opotřebení, funkčnost, vady)
- Důvod prodeje (buduje důvěru)
- Jasné cenové zdůvodnění
- Call-to-action s urgency

💡 PRODEJNÍ PSYCHOLOGIE:
- Zdůrazni unikátní vlastnosti produktu
- Používej konkrétní čísla a rozměry
- Vytvoř pocit výhodného nákupu
- Buduj důvěru konkrétními detaily

Cena: ${price} Kč | Kategorie: ${productData.category} | Stav: ${productData.condition === 'new' ? 'nový' : productData.condition === 'used' ? 'použitý' : 'repasovaný'}

FORMÁT:
NADPIS: [max 50 znaků, obsahuje značku a klíčové slovo]
POPIS: [200+ slov s využitím všech detailů z analýzy]
KONTAKT: [profesionální ale přátelský závěr]`;

  const prompt = `ZÁKLADNÍ INFO:
Produkt: ${productData.title}
Popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Specifikace: ${Object.entries(productData.specifications || {}).map(([k,v]) => `${k}: ${v}`).join(', ')}

DETAILNÍ ANALÝZA Z OBRÁZKU (využij vše!):
- Identifikované vlastnosti: ${imageAnalysis.features.join(', ')}
- Barva a design: ${imageAnalysis.color || 'neuvedeno'}
- Materiál a kvalita: ${imageAnalysis.material || 'neuvedeno'}
- Rozměry/velikost: ${imageAnalysis.size || 'neuvedeno'}
- Hodnocení stavu: ${imageAnalysis.condition || productData.condition}
- Odhadovaná hodnota: ${imageAnalysis.estimatedValue ? `${imageAnalysis.estimatedValue.min}-${imageAnalysis.estimatedValue.max} Kč` : 'neurčena'}

ÚKOL: Vytvoř inzerát, který využije VŠECHNY dostupné detaily z analýzy obrázku. Buď konkrétní v popisu stavu, rozměrů, materiálů a všech viditelných prvků. Zákazník by si měl po přečtení představit produkt, jako by ho viděl na vlastní oči!`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Sbazar.cz listing
async function generateSbazarListing(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Jsi expert na vytváření prémiových inzerátů pro Sbazar.cz se zaměřením na maximalizaci prodejnosti. Vytvoř profesionální a strukturovaný inzerát v češtině.

🎯 SBAZAR SPECIFIKA:
- Sbazar uživatelé preferují strukturované a přehledné inzeráty
- Důraz na kvalitu, profesionalitu a kompletní informace
- Bullet points pro snadné čtení
- Technické detaily jsou oceňovány
- Více prostoru pro detailní popis

📋 STRUKTURA INZERÁTU:
1. Přitažlivý nadpis (max 60 znaků) s brand a model
2. Úvodní věta zvýrazňující hlavní benefit/USP
3. Bullet points s klíčovými vlastnostmi
4. Detailní popis stavu s konkrétními pozorováními
5. Technické specifikace (pokud relevantní)
6. Cenové zdůvodnění a srovnání s trhem
7. Urgentní call-to-action

💡 PRODEJNÍ STRATEGIE:
- Používej konkrétní rozměry a technické údaje
- Zdůrazni investiční potenciál nebo úspory
- Porovnej s novou cenou nebo konkurencí
- Vytvoř důvěru detailním popisem stavu
- Použij profesionální terminologii

Cena: ${price} Kč | Kategorie: ${productData.category} | Stav: ${productData.condition === 'new' ? 'nový' : productData.condition === 'used' ? 'použitý' : 'repasovaný'}

VÝSLEDEK MUSÍ BÝT: Strukturovaný inzerát s bullet points, který využije každý detail z analýzy obrázku!`;

  const prompt = `PRODUKT K ANALÝZE:
Název: ${productData.title}
Základní popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Technické specs: ${Object.entries(productData.specifications || {}).map(([k,v]) => `${k}: ${v}`).join(', ')}

KOMPLETNÍ ANALÝZA Z OBRÁZKU (využij každý detail!):
✓ Všechny identifikované funkce: ${imageAnalysis.features.join(', ')}
✓ Detailní popis barev a designu: ${imageAnalysis.color || 'neuvedeno'}
✓ Materiály a kvalita zpracování: ${imageAnalysis.material || 'neuvedeno'}
✓ Přesné rozměry/velikosti: ${imageAnalysis.size || 'neuvedeno'}
✓ Aktuální stav a opotřebení: ${imageAnalysis.condition || productData.condition}
✓ Tržní hodnota: ${imageAnalysis.estimatedValue ? `${imageAnalysis.estimatedValue.min}-${imageAnalysis.estimatedValue.max} Kč` : 'neurčena'}

INSTRUKCE: Vytvoř strukturovaný Sbazar inzerát s bullet points, který obsahuje VŠECHNY detaily z analýzy. Buď maximálně specifický - uvedí konkrétní rozměry, materiály, stav každé části produktu, funkčnost, kvalitu zpracování. Zákazník musí mít po přečtení pocit, že zná produkt do detailu!`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Facebook/Instagram post
async function generateSocialPost(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig, platform: 'facebook' | 'instagram'): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Jsi expert na virální ${platform} content pro prodej produktů se specializací na češký trh. Vytvoř engaging post, který zaujme a prodá.

📱 ${platform.toUpperCase()} SPECIFIKA:
${platform === 'instagram' ? `- Visual-first platforma, důraz na lifestyle a estetiku
- Hashtags jsou klíčové (#czechrepublic #prodám #bazár)
- Stories formát pro urgency
- Influencer style language
- Max 2200 znaků` : `- Community-oriented, lokální prodej
- Sharing a komentáře jsou důležité
- Marketplace integrace
- Rodinné/přátelské publikum
- Delší posty jsou v pořádku`}

🎯 PRODEJNÍ PSYCHOLOGIE:
- Hook v prvních 5 slovech (scroll-stopping)
- FOMO a urgency techniky
- Social proof elementy
- Konkrétní benefity místo vlastností
- Emojis pro lepší engagement
- Lokální relevance (město, doprava)

📋 STRUKTURA:
1. 🪝 HOOK (zastaví scrollování)
2. 📸 Popis produktu s ALL detaily z analýzy
3. 💎 Unique value proposition
4. 💰 Cenová strategie/srovnání
5. ⏰ Urgency/scarcity element
6. 📞 Call-to-action s easy contact
7. 🏷️ Relevantní hashtags (8-12)

Cena: ${price} Kč | Styl: ${config.tone === 'professional' ? 'profesionální ale personální' : config.tone === 'casual' ? 'neformální a přátelský' : config.tone === 'enthusiastic' ? 'nadšený a energický' : 'přesvědčivý a urgentní'}`;

  const prompt = `PRODUKT PRO ${platform.toUpperCase()}:
🏷️ ${productData.title}
📝 ${productData.description}
🏭 ${productData.brand || 'neuvedeno'}
⚙️ ${Object.entries(productData.specifications || {}).map(([k,v]) => `${k}: ${v}`).join(', ')}

VYUŽIJ KAŽDÝ DETAIL Z ANALÝZY:
🔍 Viditelné prvky: ${imageAnalysis.features.join(', ')}
🎨 Barvy/design: ${imageAnalysis.color || 'neuvedeno'}
🧱 Materiály: ${imageAnalysis.material || 'neuvedeno'}
📏 Rozměry: ${imageAnalysis.size || 'neuvedeno'}
⭐ Stav: ${imageAnalysis.condition || productData.condition}
💵 Hodnota: ${imageAnalysis.estimatedValue ? `${imageAnalysis.estimatedValue.min}-${imageAnalysis.estimatedValue.max} Kč` : 'neurčena'}

ÚKOL: Vytvoř ${platform} post, který využije VŠECHNY detaily z analýzy obrázku! Buď konkrétní v popisu - materiály, rozměry, stav, funkčnost. Přidej lifestyle context proč by to zákazník chtěl. Vytvoř urgency a social proof. Použij relevantní emojis a hashtags pro český trh!`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Meta Ads content
async function generateMetaAds(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Jsi expert na vysoce konvertující Meta Ads se specializací na český e-commerce trh. Vytvoř reklamu optimalizovanou pro maximální CTR a konverze.

🎯 META ADS SPECIFIKA:
- Auctions jsou kompetitivní - každé slovo se počítá
- Mobile-first audience (90%+ na mobilech)
- Attention span 2-3 sekundy
- Důraz na value proposition a social proof
- A/B testing friendly (varianty)

📊 OPTIMALIZACE PRO KONVERZE:
- Headline testuje benefit vs features
- Primary text řeší pain point
- Description obsahuje všechny detaily z analýzy
- CTA matches user intent
- Price anchoring a value perception

📋 POVINNÉ KOMPONENTY:
HEADLINE: 40 znaků max - benefit nebo hook
PRIMARY TEXT: 125 znaků - pain point + solution
DESCRIPTION: 155 znaků - detaily z analýzy obrázku
CTA BUTTON: Learn More / Shop Now / Contact Us
AUDIENCE: Český zákazníci ${productData.category.toLowerCase()}

💡 CONVERSION HACKS:
- Čísla a procenta zvyšují důvěryhodnost
- Urgency (omezené množství, akce)
- Social proof (bestseller, popular choice)
- Risk reversal (záruka, vratka)
- Local relevance (česká pošta, platba kartou)

Cena: ${price} Kč | ${config.seoOptimization ? 'SEO keywords zahrnuty' : 'Performance focus'}`;

  const prompt = `PRODUKT PRO META REKLAMU:
${productData.title} | ${productData.brand || 'Bez značky'} | ${price} Kč

ZÁKLADNÍ INFO:
${productData.description}
Specifikace: ${Object.entries(productData.specifications || {}).map(([k,v]) => `${k}: ${v}`).join(', ')}

DETAILNÍ ANALÝZA PRO KOPÍROVÁNÍ (využij vše!):
🔍 Klíčové vlastnosti: ${imageAnalysis.features.join(', ')}
🎨 Barva/vzhled: ${imageAnalysis.color || 'neuvedeno'}
🧱 Materiál/kvalita: ${imageAnalysis.material || 'neuvedeno'}  
📐 Velikost/rozměry: ${imageAnalysis.size || 'neuvedeno'}
⚡ Stav/funkčnost: ${imageAnalysis.condition || productData.condition}
💰 Tržní pozice: ${imageAnalysis.estimatedValue ? `${imageAnalysis.estimatedValue.min}-${imageAnalysis.estimatedValue.max} Kč` : 'premium'}

ÚKOL: Vytvoř Meta Ads set (headline, primary text, description), který využije VŠECHNY detaily z analýzy. Buď konkrétní v benefitech - proč si zákazník koupí právě tento kus? Jaké problémy řeší? Co dostane za své peníze? Použij čísla, rozměry, materiály ze analýzy pro budování důvěry!

FORMÁT ODPOVĚDI:
HEADLINE: [40 znaků]
PRIMARY TEXT: [125 znaků]  
DESCRIPTION: [detailní popis s analýzou]
CTA: [doporučené tlačítko]`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate LinkedIn post
async function generateLinkedInPost(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř profesionální LinkedIn post v češtině pro prodej produktu.
  
Požadavky:
- Profesionální a business orientovaný tón
- Max 3000 znaků (optimálně 1300-1500)
- Struktura: Hook → Context → Value → CTA
- Minimal emojis, důraz na obsah
- Business hashtags relevantní pro český trh
- Zdůrazni hodnotu a ROI
- Cena: ${price} Kč

Styl: ${config.tone === 'professional' ? 'formální business' : config.tone === 'casual' ? 'přístupný profesionální' : config.tone === 'enthusiastic' ? 'motivující profesionální' : 'přesvědčivý business'}

Formát:
[Hook - upoutávka]
[Context - kontext a problém]
[Value proposition]
[Detaily produktu]
[CTA]
[Hashtags]`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}
Stav: ${productData.condition}
Barva: ${imageAnalysis.color || 'neuvedeno'}
Materiál: ${imageAnalysis.material || 'neuvedeno'}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Pinterest pin
async function generatePinterestPin(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř popis pro Pinterest pin v češtině pro prodej produktu.
  
Požadavky:
- Inspirativní a vizuálně orientovaný obsah
- Max 500 znaků pro popis
- SEO optimalizované klíčová slova
- Trendy hashtags (#)
- DIY/lifestyle zaměření pokud to má smysl
- Důraz na vizuální aspekty produktu
- Cena: ${price} Kč

Pinterest specifika:
- Klíčová slova na začátku
- Výzva k akci na konci
- Hashtags integrované do textu
- Lifestyle kontext

Formát:
TITLE: [Atraktivní nadpis]
DESCRIPTION: [Popis s klíčovými slovy a hashtags]`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}
Stav: ${productData.condition}
Barva: ${imageAnalysis.color || 'neuvedeno'}
Velikost: ${imageAnalysis.size || 'neuvedeno'}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Twitter post
async function generateTwitterPost(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř Twitter post v češtině pro prodej produktu.
  
Požadavky:
- Max 280 znaků (včetně hashtags)
- Stručný a výstižný
- 2-3 relevantní hashtags
- Clear call-to-action
- Trendy jazyk
- Jeden emoji max
- Cena: ${price} Kč

Twitter specifika:
- Immediacy a urgency
- Conversational tón
- Hashtags na konci
- Zkrácené odkazy

Styl: ${config.tone === 'professional' ? 'profesionální ale přístupný' : config.tone === 'casual' ? 'neformální a přátelský' : config.tone === 'enthusiastic' ? 'energický a vzrušený' : 'přesvědčivý a naléhavý'}`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}
Stav: ${productData.condition}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Google Ads content
async function generateGoogleAds(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř obsah pro Google Ads v češtině.
  
Požadavky:
- HEADLINE 1: Max 30 znaků, obsahuje klíčové slovo
- HEADLINE 2: Max 30 znaků, jiný úhel pohledu
- HEADLINE 3: Max 30 znaků, CTA nebo benefit
- DESCRIPTION 1: Max 90 znaků, hlavní value proposition
- DESCRIPTION 2: Max 90 znaků, doplňkové informace
- DISPLAY URL PATH: Krátká cesta (/kategorie)
- KEYWORDS: Top 5 klíčových slov
- Cena: ${price} Kč

Google Ads specifika:
- Search intent optimalizace
- Quality Score faktory
- CTR optimalizace
- Keyword relevance

Formát:
HEADLINE_1: [30 znaků]
HEADLINE_2: [30 znaků] 
HEADLINE_3: [30 znaků]
DESCRIPTION_1: [90 znaků]
DESCRIPTION_2: [90 znaků]
PATH_1: [kategorie]
PATH_2: [podkategorie]
KEYWORDS: [keyword1, keyword2, keyword3, keyword4, keyword5]`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}
Stav: ${productData.condition}
Cena: ${price}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Video Script
async function generateVideoScript(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř scénář pro propagační video v češtině.
  
Požadavky:
- Doba trvání: 30-60 sekund
- Hook v prvních 3 sekundách
- Jasná struktura: Hook → Problem → Solution → CTA
- Emocionální connection s produktem
- Vizuální instrukce pro každou scénu
- Cena: ${price} Kč

Formát:
SCÉNA 1 (0-3s): [Hook]
SCÉNA 2 (4-15s): [Problem/Context]
SCÉNA 3 (16-45s): [Product showcase]
SCÉNA 4 (46-60s): [CTA]

Pro každou scénu uveď:
- Text/dialog
- Vizuální instrukce
- Timing`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Press Release
async function generatePressRelease(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř profesionální tiskovou zprávu v češtině.
  
Požadavky:
- Nadpis: Newsworthy a poutavý
- Datum a místo
- Lead paragraph s 5W+H
- Supporting paragraphs s detaily
- Quotes od majitele/experta
- Firemní informace na konci
- Cena: ${price} Kč

Struktura:
[NADPIS]
[Město, datum] – [Lead paragraph]
[Supporting details]
[Expert quote]
[Dodatečné informace]
[Kontaktní informace]`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate TipCars.cz listing
async function generateTipCarsListing(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř prémiový inzerát pro TipCars.cz v češtině.
  
Požadavky:
- Luxusní a profesionální tón
- Důraz na kvalitu a prestíž
- Technické specifikace
- Historie vozidla
- Servisní záznamy
- Cena: ${price} Kč
- Prémiové positioning

TipCars specifika:
- Ověřené vozy
- Prémiové značky
- Detailní popis stavu
- Investiční potenciál`;

  const prompt = `Vozidlo: ${productData.title}
Popis: ${productData.description}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Stav: ${productData.condition}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Auto.cz listing
async function generateAutoCzListing(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř inzerát pro Auto.cz portál v češtině.
  
Požadavky:
- Strukturovaný a přehledný formát
- Technické parametry na začátku
- Popis stavu a historie
- Výbava a extras
- Financování možnosti
- Cena: ${price} Kč

Auto.cz specifika:
- Bullet points pro vlastnosti
- STK/EV informace
- Kilometráž a rok výroby
- Lokace a dostupnost`;

  const prompt = `Vozidlo: ${productData.title}
Popis: ${productData.description}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Stav: ${productData.condition}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate AAA Auto listing
async function generateAAAAutoListing(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř inzerát pro AAA Auto v češtině.
  
Požadavky:
- Důraz na ověření a záruku
- Transparentní informace o stavu
- Historie vozidla
- Certifikace a kontroly
- Záruka a servis
- Cena: ${price} Kč

AAA Auto specifika:
- Ověřené vozy s garancí
- Podrobná kontrola stavu
- Servisní historie
- Financování na místě`;

  const prompt = `Vozidlo: ${productData.title}
Popis: ${productData.description}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Stav: ${productData.condition}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Mobile.de listing
async function generateMobileDeListing(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř inzerát pro Mobile.de (německý trh) v němčině/češtině.
  
Požadavky:
- Německé standardy kvality
- Podrobné technické údaje
- Export/import informace
- EU certifikace
- Mezinárodní shipping
- Cena: ${price} EUR

Mobile.de specifika:
- Německy mluvící zákazníci
- Vysoké standardy kvality
- Podrobná dokumentace
- Export procedury`;

  const prompt = `Fahrzeug: ${productData.title}
Beschreibung: ${productData.description}
Eigenschaften: ${imageAnalysis.features.join(', ')}
Zustand: ${productData.condition}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Motobazar listing
async function generateMotobazarListing(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř specializovaný inzerát pro motocykly na Motobazar.cz v češtině.
  
Požadavky:
- Motocyklová terminologie
- Výkon a technické specs
- Úpravy a modifikace
- Servisní historie
- Bezpečnostní výbava
- Cena: ${price} Kč

Motobazar specifika:
- Motocyklová komunita
- Technické detaily
- Performance údaje
- Bezpečnost na prvním místě`;

  const prompt = `Motocykl: ${productData.title}
Popis: ${productData.description}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Stav: ${productData.condition}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Facebook Marketplace Auto listing
async function generateFacebookMarketplaceAuto(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř auto inzerát pro Facebook Marketplace v češtině.
  
Požadavky:
- Neformální ale důvěryhodný tón
- Emojis pro lepší vizuál
- Lokální komunita focus
- Rychlá prodejnost
- Personal touch
- Cena: ${price} Kč

Facebook Marketplace specifika:
- Lokální kupci
- Rychlá komunikace
- Osobní kontakt
- Community feel`;

  const prompt = `Auto: ${productData.title}
Popis: ${productData.description}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Stav: ${productData.condition}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Blog Post
async function generateBlogPost(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Napiš SEO optimalizovaný blogový článek v češtině.
  
Požadavky:
- Délka: 1500-2000 slov
- Cílová skupina: zákazníci hledající ${productData.category}
- Hlavní klíčová slova: ${productData.category}, ${productData.brand || ''}
- SEO fokus: vysoký
- Cena: ${price} Kč

Pokyny pro SEO:
- Použij klíčová slova přirozeně v textu
- Strukturuj s H1, H2, H3 nadpisy
- Zahrň meta description
- Optimalizuj pro featured snippets
- Přidej FAQ sekci
- Zahrň call-to-action

Formát odpovědi:
- SEO titulek (60 znaků max)
- Meta description (160 znaků max)
- Kompletní článek po sekcích
- FAQ sekce (5 otázek)
- Call-to-action`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Newsletter
async function generateNewsletter(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř newsletter v češtině pro zákazníky.
  
Požadavky:
- Téma: ${productData.title}
- Cílová skupina: zákazníci
- Call-to-action: Získat více informací
- Personalizace: ne
- Cena: ${price} Kč

Struktura:
- Předmět emailu
- Úvodní pozdrav
- Hlavní obsah s benefity
- Produktové informace
- Call-to-action
- Závěr s kontakty

Styl: ${config.tone === 'professional' ? 'profesionální' : config.tone === 'casual' ? 'přátelský' : config.tone === 'enthusiastic' ? 'nadšený' : 'přesvědčivý'}`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate TikTok Video description
async function generateTikTokVideo(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř trendy TikTok video popis v češtině.
  
Požadavky:
- Styl: trendy a zábavný
- Cílová skupina: mladá generace
- Hashtags: relevantní a trendy
- Max délka: 2200 znaků
- Emojis: ano
- Viral potenciál
- Cena: ${price} Kč

TikTok specifika:
- Hook v prvních vteřinách
- Trendy hashtags
- Community engagement
- Music sync tips
- Dance/trend suggestions

Formát:
- Popis videa
- Hashtags (#)
- Music suggestions
- Trend ideas`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate YouTube description
async function generateYouTubeDescription(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř YouTube video popis v češtině.
  
Požadavky:
- Délka videa: střední (10-15 minut)
- SEO optimalizace: ${config.seoOptimization ? 'ano' : 'ne'}
- Cílová skupina: zákazníci hledající ${productData.category}
- Timestamps: ano
- Cena: ${price} Kč

YouTube specifika:
- SEO optimalizovaný title
- Kompletní popis s chapters
- Relevantní tags
- Links v popisu
- Subscribe reminder
- Social media links

Struktura:
- Title (60 znaků)
- Description s timestamps
- Tags
- Call-to-action`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Product Description
async function generateProductDescription(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř přesvědčivý popis produktu pro e-shop v češtině.
  
Požadavky:
- Cílová skupina: zákazníci hledající ${productData.category}
- Cenová kategorie: ${price} Kč
- Unique selling points: kvalita a spolehlivost
- Conversion optimalizace
- Cena: ${price} Kč

Pokyny pro popis:
- Zaměř se na výhody, ne jen vlastnosti  
- Použij emotionální triggery
- Zahrň social proof elementy
- Vytvoř urgency a scarcity
- Optimalizuj pro konverze
- Použij persuasive copywriting techniky

Struktura:
- Hlavní headline
- Bullet points s benefity
- Detailní popis
- Technické specifikace
- Důvody ke koupi
- Call-to-action`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}
Značka: ${productData.brand || ''}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Email Marketing
async function generateEmailMarketing(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř propagační email v češtině.
  
Požadavky:
- Předmět: exkluzivní nabídka
- Obsah: ${productData.description}
- Tón: ${config.tone || 'persuasive'}
- Call-to-action: ano
- Cena: ${price} Kč

Email marketing specifika:
- Attention-grabbing subject line
- Personalized greeting
- Value proposition
- Product benefits
- Social proof
- Urgency/scarcity
- Clear CTA button
- Footer with unsubscribe

Struktura:
- Subject line
- Header
- Main content
- Product showcase
- Special offer
- CTA
- Footer`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate SMS Message
async function generateSMSMessage(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř SMS zprávu pro marketing v češtině.
  
Požadavky:
- Účel: prodej produktu ${productData.title}
- Kontext: ${productData.description}
- Tón: ${config.tone || 'casual'}
- Max délka: 160 znaků
- Cena: ${price} Kč

SMS specifika:
- Velmi krátké
- Clear CTA
- Urgency
- Personal touch
- Easy response
- No spam feeling

Formát:
- Hlavní zpráva (max 160 znaků)
- Alternativní verze (kratší)`;

  const prompt = `Produkt: ${productData.title}
Kategorie: ${productData.category}
Cena: ${price} Kč`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

// Generate Sauto listing
async function generateSautoListing(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Jsi expert na vysoce konvertující inzeráty pro Sauto.cz - největší český autobazar. Specializuješ se na prémiové prezentace vozidel, které prodávají rychle za dobrou cenu.

🚗 SAUTO.CZ SPECIFIKA:
- #1 auto platforma v ČR s vážnými kupci
- Uživatelé porovnávají detailně - technické specs jsou klíčové
- Financování a záruka zvyšují důvěru
- Profesionální prezentace = vyšší cena
- SEO optimalizace pro vyhledávání

🏆 PREMIUM POSITIONING:
- Použij profesionální auto terminologii
- Zdůrazni investiční hodnotu vozidla
- Porovnej s konkurencí na trhu
- Vytvoř pocit exkluzivity a kvality
- Technické detaily = expert credibility

📋 POVINNÁ STRUKTURA:
1. Atraktivní nadpis s rokem, značkou, modelem
2. Základní údaje (rok, km, motor, převodovka)
3. Kompletní výbava a extras (využij analýzu obrázku)
4. Detailní stav vozidla (karoserie, interiér, motor)
5. Servisní historie a dokumentace
6. Financování a záruka možnosti
7. Kontakt s urgency

💰 PRICING STRATEGY:
Cena: ${price} Kč - pozicionuj jako value for money nebo premium podle kategorie

VÝSLEDEK: Detailní, profesionální inzerát využívající VŠECHNY informace z analýzy obrázku!`;

  const prompt = `VOZIDLO PRO SAUTO.CZ:
${productData.title}
${productData.description}
Specifikace: ${Object.entries(productData.specifications || {}).map(([k,v]) => `${k}: ${v}`).join(', ')}

KOMPLETNÍ ANALÝZA Z OBRÁZKŮ (využij každý detail!):
🔧 Technické prvky: ${imageAnalysis.features.join(', ')}
🎨 Barva a lak: ${imageAnalysis.color || 'neuvedeno'}
🛞 Materiály/povrch: ${imageAnalysis.material || 'neuvedeno'}
📐 Rozměry/typ: ${imageAnalysis.size || 'neuvedeno'}
⭐ Celkový stav: ${imageAnalysis.condition || productData.condition}
💎 Odhadovaná hodnota: ${imageAnalysis.estimatedValue ? `${imageAnalysis.estimatedValue.min}-${imageAnalysis.estimatedValue.max} Kč` : 'premium segment'}

ÚKOL: Vytvoř Sauto.cz inzerát, který využije VŠECHNY viditelné detaily z analýzy obrázku! Buď maximálně konkrétní:
- Stav laku, čalounění, disků
- Viditelné prvky výbavy
- Známky opotřebení nebo naopak péče
- Technické detaily co jsou vidět
- Kvalita zpracování materiálů
- Funkční prvky (světla, kování, atd.)

Zákazník si musí po přečtení udělat jasnou představu o vozidle, jako by si ho prohlédl osobně!`;

  return await callOpenRouter(prompt, enhanceSystemPrompt(systemPrompt, config.customPrompt));
}

Deno.serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
      },
    });
  }

  try {
    console.log(`Received ${req.method} request to generate-marketplace-content`);
    
    // Validate request method
    if (req.method !== 'POST') {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: `Method ${req.method} not allowed. Use POST.` 
        }),
        { 
          status: 405,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    // Parse request body with detailed error handling
    let requestBody;
    const rawBody = await req.text();
    console.log(`Raw request body length: ${rawBody.length}`);
    
    if (!rawBody || rawBody.trim() === '') {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Neplatné nebo prázdné tělo požadavku' 
        }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    try {
      requestBody = JSON.parse(rawBody);
      console.log('Successfully parsed request body:', JSON.stringify(requestBody, null, 2));
    } catch (parseError) {
      console.error('Failed to parse JSON:', parseError);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Neplatný formát JSON v těle požadavku' 
        }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }



    // Validate required fields
    const { productData, imageAnalysis, config } = requestBody;
    
    if (!productData || !imageAnalysis || !config) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Chybí povinná data: productData, imageAnalysis, config' 
        }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    if (!config.outputFormats || !Array.isArray(config.outputFormats) || config.outputFormats.length === 0) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Chybí nebo jsou neplatné outputFormats' 
        }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    console.log(`Generating content for formats: ${config.outputFormats.join(', ')}`);

    // Generate content for each requested format
    const outputs: Record<string, any> = {};
    const errors: Record<string, string> = {};

    for (const format of config.outputFormats) {
      try {
        console.log(`Generating content for format: ${format}`);
        
        let content: string;
        
        switch (format) {
          case 'bazos-listing':
            content = await generateBazosListing(productData, imageAnalysis, config);
            break;
          case 'sbazar-listing':
            content = await generateSbazarListing(productData, imageAnalysis, config);
            break;
          case 'facebook-post':
            content = await generateSocialPost(productData, imageAnalysis, config, 'facebook');
            break;
          case 'instagram-post':
            content = await generateSocialPost(productData, imageAnalysis, config, 'instagram');
            break;
          case 'meta-ads':
            content = await generateMetaAds(productData, imageAnalysis, config);
            break;
          case 'linkedin-post':
            content = await generateLinkedInPost(productData, imageAnalysis, config);
            break;
          case 'pinterest-pin':
            content = await generatePinterestPin(productData, imageAnalysis, config);
            break;
          case 'twitter-post':
            content = await generateTwitterPost(productData, imageAnalysis, config);
            break;
          case 'google-ads':
            content = await generateGoogleAds(productData, imageAnalysis, config);
            break;
          case 'video-script':
            content = await generateVideoScript(productData, imageAnalysis, config);
            break;
          case 'press-release':
            content = await generatePressRelease(productData, imageAnalysis, config);
            break;
          case 'tipcars-listing':
            content = await generateTipCarsListing(productData, imageAnalysis, config);
            break;
          case 'auto-cz-listing':
            content = await generateAutoCzListing(productData, imageAnalysis, config);
            break;
          case 'aaa-auto-listing':
            content = await generateAAAAutoListing(productData, imageAnalysis, config);
            break;
          case 'mobile-de-listing':
            content = await generateMobileDeListing(productData, imageAnalysis, config);
            break;
          case 'motobazar-listing':
            content = await generateMotobazarListing(productData, imageAnalysis, config);
            break;
          case 'facebook-marketplace-auto':
            content = await generateFacebookMarketplaceAuto(productData, imageAnalysis, config);
            break;
          case 'blog-post':
            content = await generateBlogPost(productData, imageAnalysis, config);
            break;
          case 'newsletter':
            content = await generateNewsletter(productData, imageAnalysis, config);
            break;
          case 'tiktok-video':
            content = await generateTikTokVideo(productData, imageAnalysis, config);
            break;
          case 'youtube-description':
            content = await generateYouTubeDescription(productData, imageAnalysis, config);
            break;
          case 'product-description':
            content = await generateProductDescription(productData, imageAnalysis, config);
            break;
          case 'email-marketing':
            content = await generateEmailMarketing(productData, imageAnalysis, config);
            break;
          case 'sms-message':
            content = await generateSMSMessage(productData, imageAnalysis, config);
            break;
          case 'sauto-listing':
            content = await generateSautoListing(productData, imageAnalysis, config);
            break;
          default:
            throw new Error(`Nepodporovaný formát: ${format}`);
        }

        outputs[format] = {
          content,
          metadata: {
            format,
            language: config.language,
            generatedAt: new Date().toISOString(),
            price: productData.price || imageAnalysis.estimatedValue?.min,
            category: productData.category
          }
        };
        
        console.log(`Successfully generated content for ${format}`);
        
      } catch (error) {
        console.error(`Error generating ${format}:`, error);
        errors[format] = error instanceof Error ? error.message : 'Neznámá chyba';
      }
    }

    // Prepare response
    const hasSuccessfulOutputs = Object.keys(outputs).length > 0;
    const response = {
      success: hasSuccessfulOutputs,
      outputs,
      errors: Object.keys(errors).length > 0 ? errors : undefined,
      metadata: {
        requestedFormats: config.outputFormats,
        successfulFormats: Object.keys(outputs),
        failedFormats: Object.keys(errors),
        generatedAt: new Date().toISOString()
      }
    };

    console.log(`Completed generation. Success: ${hasSuccessfulOutputs}, Outputs: ${Object.keys(outputs).length}, Errors: ${Object.keys(errors).length}`);

    return new Response(
      JSON.stringify(response),
      {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );

  } catch (error) {
    console.error('Unexpected error in generate-marketplace-content:', error);
    
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Interní chyba serveru'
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