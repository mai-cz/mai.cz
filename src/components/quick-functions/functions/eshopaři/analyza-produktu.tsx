import React from "react";
import { Eye } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'product_input_type',
    type: 'select',
    label: 'Způsob zadání produktu',
    required: true,
    options: [
      { value: 'url', label: 'URL produktu' },
      { value: 'image', label: 'Nahrát obrázek' },
      { value: 'description', label: 'Textový popis' }
    ],
    description: 'Jak chcete produkt zadat'
  },
  {
    id: 'product_url',
    type: 'url',
    label: 'URL produktu',
    placeholder: 'https://example.com/produkt',
    description: 'Odkaz na stránku produktu'
  },
  {
    id: 'product_image',
    type: 'file',
    label: 'Obrázek produktu',
    description: 'Nahrajte fotku produktu'
  },
  {
    id: 'product_description',
    type: 'textarea',
    label: 'Popis produktu',
    placeholder: 'Popište produkt, který chcete analyzovat...',
    rows: 4,
    description: 'Detailní popis produktu'
  },
  {
    id: 'analysis_purpose',
    type: 'select',
    label: 'Účel analýzy',
    required: true,
    options: [
      { value: 'selling', label: 'Příprava k prodeji' },
      { value: 'buying', label: 'Rozhodnutí o nákupu' },
      { value: 'market_research', label: 'Výzkum trhu' },
      { value: 'pricing', label: 'Stanovení ceny' },
      { value: 'competition', label: 'Konkurenční analýza' },
      { value: 'improvement', label: 'Vylepšení produktu' }
    ],
    description: 'K čemu analýzu potřebujete'
  },
  {
    id: 'target_market',
    type: 'select',
    label: 'Cílový trh',
    required: true,
    options: [
      { value: 'czech', label: 'Český trh' },
      { value: 'slovakia', label: 'Slovenský trh' },
      { value: 'european', label: 'Evropský trh' },
      { value: 'global', label: 'Globální trh' }
    ],
    description: 'Pro který trh analýzu děláte'
  },
  {
    id: 'product_category',
    type: 'select',
    label: 'Kategorie produktu',
    options: [
      { value: 'electronics', label: 'Elektronika' },
      { value: 'fashion', label: 'Móda a oblečení' },
      { value: 'home_garden', label: 'Dům a zahrada' },
      { value: 'sports', label: 'Sport a fitness' },
      { value: 'beauty', label: 'Krása a zdraví' },
      { value: 'automotive', label: 'Auto-moto' },
      { value: 'books_media', label: 'Knihy a média' },
      { value: 'toys_kids', label: 'Hračky a děti' },
      { value: 'food_beverages', label: 'Potraviny a nápoje' },
      { value: 'jewelry', label: 'Šperky a hodinky' },
      { value: 'unknown', label: 'Neznámá/Určit automaticky' }
    ],
    description: 'Kategorie produktu (volitelné)'
  },
  {
    id: 'competitor_analysis',
    type: 'switch',
    label: 'Zahrnout analýzu konkurence',
    description: 'Přidat srovnání s podobnými produkty na trhu'
  },
  {
    id: 'pricing_analysis',
    type: 'switch',
    label: 'Cenová analýza',
    description: 'Analyzovat cenové rozpětí a doporučit cenu'
  },
  {
    id: 'market_trends',
    type: 'switch',
    label: 'Tržní trendy',
    description: 'Zahrnout aktuální trendy v kategorii'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    product_input_type,
    product_url,
    product_description,
    analysis_purpose,
    target_market,
    product_category,
    competitor_analysis,
    pricing_analysis,
    market_trends
  } = data;
  
  let prompt = `Proveďte komplexní analýzu produktu s následujícími parametry:\n\n`;
  
  // Zdroj produktu
  if (product_input_type === 'url' && product_url) {
    prompt += `ZDROJ: URL produktu - ${product_url}\n`;
  } else if (product_input_type === 'description' && product_description) {
    prompt += `POPIS PRODUKTU:\n${product_description}\n\n`;
  } else if (product_input_type === 'image') {
    prompt += `ZDROJ: Obrázek produktu (analyzujte na základě vizuálních informací)\n`;
  }
  
  prompt += `PARAMETRY ANALÝZY:\n`;
  prompt += `- Účel: ${analysis_purpose}\n`;
  prompt += `- Cílový trh: ${target_market}\n`;
  if (product_category && product_category !== 'unknown') {
    prompt += `- Kategorie: ${product_category}\n`;
  }
  prompt += `\n`;
  
  prompt += `PROVEĎTE ANALÝZU V TĚCHTO OBLASTECH:\n\n`;
  
  prompt += `1. ZÁKLADNÍ IDENTIFIKACE PRODUKTU:\n`;
  prompt += `- Název a typ produktu\n`;
  prompt += `- Hlavní funkce a účel\n`;
  prompt += `- Kategorie a podkategorie\n`;
  prompt += `- Brand/výrobce (pokud je identifikovatelný)\n`;
  prompt += `- Model/varianta\n\n`;
  
  prompt += `2. TECHNICKÉ SPECIFIKACE:\n`;
  prompt += `- Klíčové technické parametry\n`;
  prompt += `- Materiály a kvalita zpracování\n`;
  prompt += `- Rozměry a hmotnost\n`;
  prompt += `- Certifikace a standardy\n`;
  prompt += `- Životnost a udržitelnost\n\n`;
  
  prompt += `3. FUNKCIONALITA A POUŽITÍ:\n`;
  prompt += `- Hlavní benefity pro uživatele\n`;
  prompt += `- Způsoby použití\n`;
  prompt += `- Cílová skupina zákazníků\n`;
  prompt += `- Problémy které řeší\n`;
  prompt += `- Unique selling proposition (USP)\n\n`;
  
  prompt += `4. KVALITA A STAV:\n`;
  prompt += `- Celkové hodnocení kvality\n`;
  prompt += `- Stav produktu (nový/použitý)\n`;
  prompt += `- Známé nedostatky nebo problémy\n`;
  prompt += `- Očekávaná životnost\n`;
  prompt += `- Záruční podmínky\n\n`;
  
  if (pricing_analysis) {
    prompt += `5. CENOVÁ ANALÝZA:\n`;
    prompt += `- Aktuální ceny na trhu pro "${target_market}"\n`;
    prompt += `- Cenové rozpětí (min-max)\n`;
    prompt += `- Doporučená prodejní cena\n`;
    prompt += `- Value for money hodnocení\n`;
    prompt += `- Cenové pozorování podle sezóny\n\n`;
  }
  
  if (competitor_analysis) {
    prompt += `6. KONKURENČNÍ ANALÝZA:\n`;
    prompt += `- Hlavní konkurenční produkty\n`;
    prompt += `- Srovnání vlastností a cen\n`;
    prompt += `- Výhody oproti konkurenci\n`;
    prompt += `- Nevýhody oproti konkurenci\n`;
    prompt += `- Pozice na trhu\n\n`;
  }
  
  if (market_trends) {
    prompt += `7. TRŽNÍ TRENDY:\n`;
    prompt += `- Aktuální trendy v kategorii\n`;
    prompt += `- Poptávka a popularita\n`;
    prompt += `- Sezónní výkyvy\n`;
    prompt += `- Budoucí vývoj kategorie\n`;
    prompt += `- Příležitosti na trhu\n\n`;
  }
  
  // Specifické požadavky podle účelu
  switch (analysis_purpose) {
    case 'selling':
      prompt += `8. DOPORUČENÍ PRO PRODEJ:\n`;
      prompt += `- Optimální prodejní kanály\n`;
      prompt += `- Klíčové selling pointy\n`;
      prompt += `- Target audience profil\n`;
      prompt += `- Marketingová strategie\n`;
      prompt += `- Timing prodeje\n\n`;
      break;
    case 'buying':
      prompt += `8. DOPORUČENÍ PRO NÁKUP:\n`;
      prompt += `- Je nákup doporučený?\n`;
      prompt += `- Nejlepší doba pro nákup\n`;
      prompt += `- Kde koupit (doporučené prodejce)\n`;
      prompt += `- Na co si dát pozor\n`;
      prompt += `- Alternativní možnosti\n\n`;
      break;
    case 'improvement':
      prompt += `8. NÁVRHY NA VYLEPŠENÍ:\n`;
      prompt += `- Identifikované nedostatky\n`;
      prompt += `- Možnosti upgradu\n`;
      prompt += `- Doporučené modifikace\n`;
      prompt += `- Doplňkové produkty\n`;
      prompt += `- Inovační příležitosti\n\n`;
      break;
  }
  
  prompt += `FORMÁT VÝSTUPU:\n`;
  prompt += `- Strukturovaný report s číslovanými sekcemi\n`;
  prompt += `- Executive summary na začátku\n`;
  prompt += `- Konkrétní data a čísla kde je to možné\n`;
  prompt += `- Jasná doporučení a závěry\n`;
  prompt += `- Hodnocení na škále 1-10 pro klíčové aspekty\n`;
  prompt += `- Akční kroky pro "${analysis_purpose}"\n\n`;
  
  prompt += `STYL ANALÝZY:\n`;
  prompt += `- Objektívní a faktické informace\n`;
  prompt += `- Konkrétní příklady a údaje\n`;
  prompt += `- Profesionální ale srozumitelný jazyk\n`;
  prompt += `- Zaměření na praktické využití\n`;
  prompt += `- Přizpůsobení pro trh "${target_market}"`;
  
  return prompt;
};

export const analyzaProduktuFunction: QuickFunction = {
  id: 'analyza-produktu',
  title: 'Analýza produktu',
  description: 'Kompletní analýza produktu z URL nebo obrázku - podobně jako Monstera agent.',
  icon: React.createElement(Eye, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'eshopaři',
  tier: 'top',
  badge: '🔍 Analýza',
  useCaseRelevance: ['product-analysis', 'market-research'],
  formFields,
  generatePrompt,
  roiScore: 9
}; 