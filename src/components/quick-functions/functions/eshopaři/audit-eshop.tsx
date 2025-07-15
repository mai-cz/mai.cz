import React from "react";
import { Search } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'shop_url',
    type: 'text',
    label: 'URL e-shopu',
    placeholder: 'https://www.vas-eshop.cz',
    required: true,
    description: 'Zadejte adresu vašeho e-shopu'
  },
  {
    id: 'shop_category',
    type: 'select',
    label: 'Kategorie e-shopu',
    required: true,
    options: [
      { value: 'fashion', label: 'Móda a oblečení' },
      { value: 'electronics', label: 'Elektronika' },
      { value: 'home_garden', label: 'Dům a zahrada' },
      { value: 'beauty', label: 'Krása a kosmetika' },
      { value: 'sports', label: 'Sport a fitness' },
      { value: 'books_media', label: 'Knihy a média' },
      { value: 'food_beverages', label: 'Potraviny a nápoje' },
      { value: 'automotive', label: 'Auto-moto' },
      { value: 'toys_kids', label: 'Hračky a děti' },
      { value: 'jewelry', label: 'Šperky a hodinky' },
      { value: 'general', label: 'Obecně/Mix kategorií' }
    ],
    description: 'Hlavní kategorie produktů'
  },
  {
    id: 'business_size',
    type: 'select',
    label: 'Velikost podnikání',
    required: true,
    options: [
      { value: 'solo', label: 'Sólo podnikatel' },
      { value: 'small_team', label: 'Malý tým (2-10 lidí)' },
      { value: 'medium', label: 'Střední firma (11-50 lidí)' },
      { value: 'large', label: 'Velká firma (50+ lidí)' }
    ],
    description: 'Velikost vašeho týmu/firmy'
  },
  {
    id: 'audit_focus',
    type: 'textarea',
    label: 'Zaměření auditu',
    required: true,
    placeholder: 'Design a UX, SEO a výkonnost, Konverze a prodeje, Obsahová strategie...',
    rows: 3,
    description: 'Na co se má audit zaměřit - vyberte oblasti oddělené čárkami'
  },
  {
    id: 'main_goals',
    type: 'textarea',
    label: 'Hlavní cíle e-shopu',
    placeholder: 'Chceme zvýšit konverze, zlepšit SEO, modernizovat design...',
    required: true,
    rows: 3,
    description: 'Co chcete s e-shopem dosáhnout'
  },
  {
    id: 'current_challenges',
    type: 'textarea',
    label: 'Současné problémy',
    placeholder: 'Nízké konverze, špatné pozice ve vyhledávání, vysoká bounce rate...',
    rows: 3,
    description: 'Jaké problémy aktuálně řešíte'
  },
  {
    id: 'target_audience',
    type: 'textarea',
    label: 'Cílová skupina',
    placeholder: 'Ženy 25-45 let, rodiče, profesionálové...',
    rows: 2,
    description: 'Kdo jsou vaši hlavní zákazníci'
  },
  {
    id: 'competitors',
    type: 'textarea',
    label: 'Hlavní konkurenti',
    placeholder: 'alza.cz, mall.cz, lokalni-eshop.cz...',
    rows: 2,
    description: 'Vaši největší konkurenti (volitelné)'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    shop_url,
    shop_category,
    business_size,
    audit_focus,
    main_goals,
    current_challenges,
    target_audience,
    competitors
  } = data;
  
  let prompt = `Proveďte kompletní audit e-shopu ${shop_url} s následujícími parametry:\n\n`;
  
  prompt += `ZÁKLADNÍ INFORMACE:\n`;
  prompt += `- Kategorie: ${shop_category}\n`;
  prompt += `- Velikost podnikání: ${business_size}\n`;
  prompt += `- Cílová skupina: ${target_audience}\n\n`;
  
  prompt += `HLAVNÍ CÍLE:\n${main_goals}\n\n`;
  
  if (current_challenges) {
    prompt += `SOUČASNÉ PROBLÉMY:\n${current_challenges}\n\n`;
  }
  
  if (competitors) {
    prompt += `HLAVNÍ KONKURENTI:\n${competitors}\n\n`;
  }
  
  prompt += `ZAMĚŘENÍ AUDITU:\n${audit_focus}\n\n`;
  
  prompt += `PROVEĎTE KOMPLETNÍ AUDIT V TĚCHTO OBLASTECH:\n\n`;
  
  prompt += `1. DESIGN A UŽIVATELSKÁ ZKUŠENOST:\n`;
  prompt += `- Celkový dojem a profesionalita\n`;
  prompt += `- Navigace a struktura webu\n`;
  prompt += `- Barvy, fonty a vizuální identita\n`;
  prompt += `- Responzivita a mobilní verze\n`;
  prompt += `- Rychlost načítání stránek\n\n`;

  prompt += `2. KONVERZE A PRODEJNÍ PROCES:\n`;
  prompt += `- Proces objednávání (checkout)\n`;
  prompt += `- Call-to-action tlačítka\n`;
  prompt += `- Produktové stránky\n`;
  prompt += `- Košík a platební metody\n`;
  prompt += `- Trust signály a záruky\n\n`;

  prompt += `3. SEO A TECHNICKÁ OPTIMALIZACE:\n`;
  prompt += `- Meta tagy a strukturovaná data\n`;
  prompt += `- URL struktura\n`;
  prompt += `- Rychlost webu a Core Web Vitals\n`;
  prompt += `- Interní linkování\n`;
  prompt += `- Sitemap a robots.txt\n\n`;

  prompt += `4. OBSAHOVÁ STRATEGIE:\n`;
  prompt += `- Kvalita popisů produktů\n`;
  prompt += `- Blog a edukaní obsah\n`;
  prompt += `- FAQ a zákaznický servis\n`;
  prompt += `- O nás a brand story\n\n`;

  prompt += `5. MARKETING A PROPAGACE:\n`;
  prompt += `- Social media integrace\n`;
  prompt += `- Email marketing\n`;
  prompt += `- Newsletter a lead magnety\n`;
  prompt += `- Retargeting možnosti\n\n`;

  prompt += `6. KONKURENČNÍ ANALÝZA:\n`;
  prompt += `- Porovnání s hlavními konkurenty\n`;
  prompt += `- Cenová politika\n`;
  prompt += `- Unikátní výhody a diferenciace\n`;
  prompt += `- Gap analýza trhu\n\n`;
  
  prompt += `FORMÁT VÝSTUPU:\n`;
  prompt += `1. Executive Summary (klíčová zjištění)\n`;
  prompt += `2. Detailní analýza pro každou oblast\n`;
  prompt += `3. Seznam konkrétních problémů s prioritou (high/medium/low)\n`;
  prompt += `4. Akční plán s doporučeními\n`;
  prompt += `5. Očekávané benefity jednotlivých změn\n`;
  prompt += `6. Časový harmonogram implementace\n\n`;
  
  prompt += `STYL REPORTU:\n`;
  prompt += `- Profesionální ale srozumitelný jazyk\n`;
  prompt += `- Konkrétní a akční doporučení\n`;
  prompt += `- Zdůrazněte quick wins i dlouhodobé strategie\n`;
  prompt += `- Přizpůsobte doporučení velikosti podnikání "${business_size}"\n`;
  prompt += `- Zaměřte se na ROI a měřitelné výsledky`;
  
  return prompt;
};

export const auditEshopFunction: QuickFunction = {
  id: 'audit-eshop',
  title: 'Audit E-shopu',
  description: 'Kompletní analýza vašeho e-shopu s konkrétními doporučeními pro zlepšení.',
  icon: React.createElement(Search, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'eshopaři',
  tier: 'top',
  badge: '🔍 Audit',
  useCaseRelevance: ['ecommerce-optimization', 'business-analysis'],
  formFields,
  generatePrompt,
  roiScore: 10
}; 