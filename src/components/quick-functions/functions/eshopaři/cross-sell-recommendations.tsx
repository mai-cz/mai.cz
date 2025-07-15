import React from "react";
import { ShoppingBasket } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'purchased_product',
    type: 'textarea',
    label: 'Zakoupený produkt',
    placeholder: 'Popište produkt, který zákazník koupil...',
    required: true,
    rows: 3,
    description: 'Detail o hlavním produktu v košíku nebo objednávce'
  },
  {
    id: 'product_category',
    type: 'select',
    label: 'Kategorie produktu',
    required: true,
    options: [
      { value: 'electronics', label: 'Elektronika' },
      { value: 'clothing', label: 'Oblečení' },
      { value: 'home_garden', label: 'Dům a zahrada' },
      { value: 'beauty_health', label: 'Krása a zdraví' },
      { value: 'sports_outdoor', label: 'Sport a venkovní aktivity' },
      { value: 'books_media', label: 'Knihy a média' },
      { value: 'automotive', label: 'Auto-moto' },
      { value: 'food_beverages', label: 'Potraviny a nápoje' },
      { value: 'toys_games', label: 'Hračky a hry' },
      { value: 'jewelry_accessories', label: 'Šperky a doplňky' }
    ],
    description: 'Hlavní kategorie zakoupeného produktu'
  },
  {
    id: 'recommendation_type',
    type: 'select',
    label: 'Typ doporučení',
    required: true,
    options: [
      { value: 'complementary', label: 'Doplňkové produkty' },
      { value: 'upgrade', label: 'Upgrade/Premium verze' },
      { value: 'accessories', label: 'Příslušenství' },
      { value: 'bundle', label: 'Výhodný set' },
      { value: 'consumables', label: 'Spotřební materiál' },
      { value: 'related_category', label: 'Související kategorie' },
      { value: 'seasonal', label: 'Sezónní doporučení' }
    ],
    description: 'Jaký typ produktů chcete doporučit'
  },
  {
    id: 'customer_profile',
    type: 'select',
    label: 'Profil zákazníka',
    options: [
      { value: 'first_time', label: 'Nový zákazník' },
      { value: 'returning', label: 'Vracející se zákazník' },
      { value: 'vip', label: 'VIP zákazník' },
      { value: 'price_sensitive', label: 'Citlivý na cenu' },
      { value: 'premium_buyer', label: 'Nakupuje premium' },
      { value: 'bulk_buyer', label: 'Velkoodběratel' }
    ],
    description: 'Typ zákazníka pro personalizaci'
  },
  {
    id: 'available_products',
    type: 'textarea',
    label: 'Dostupné produkty k doporučení',
    placeholder: 'Uveďte produkty, které máte na skladě a chcete doporučit...',
    rows: 4,
    description: 'Konkrétní produkty z vašeho sortimentu'
  },
  {
    id: 'promotion_available',
    type: 'textarea',
    label: 'Dostupné akce',
    placeholder: 'Máte nějaké slevy nebo speciální nabídky?',
    rows: 2,
    description: 'Volitelné - aktuální promo akce'
  },
  {
    id: 'urgency_trigger',
    type: 'select',
    label: 'Urgence nabídky',
    options: [
      { value: 'none', label: 'Bez urgence' },
      { value: 'limited_stock', label: 'Omezené množství' },
      { value: 'time_limited', label: 'Časově omezené' },
      { value: 'price_increase', label: 'Zvýšení ceny' },
      { value: 'seasonal_end', label: 'Konec sezóny' }
    ],
    description: 'Důvod pro rychlé rozhodnutí'
  },
  {
    id: 'delivery_context',
    type: 'select',
    label: 'Kontext doručení',
    options: [
      { value: 'same_shipment', label: 'Stejná zásilka' },
      { value: 'free_shipping', label: 'Doprava zdarma' },
      { value: 'express_delivery', label: 'Expresní doručení' },
      { value: 'pickup_point', label: 'Výdejní místo' }
    ],
    description: 'Jak bude doporučený produkt doručen'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    purchased_product,
    product_category,
    recommendation_type,
    customer_profile,
    available_products,
    promotion_available,
    urgency_trigger = 'none',
    delivery_context
  } = data;
  
  let prompt = `Vytvořte atraktivní cross-sell doporučení pro e-shop s následujícími parametry:\n\n`;
  
  prompt += `Zakoupený produkt: ${purchased_product}\n`;
  prompt += `Kategorie: ${product_category}\n`;
  prompt += `Typ doporučení: ${recommendation_type}\n`;
  
  if (customer_profile) {
    prompt += `Profil zákazníka: ${customer_profile}\n`;
  }
  
  if (delivery_context) {
    prompt += `Kontext doručení: ${delivery_context}\n`;
  }
  
  prompt += `\nDostupné produkty k doporučení:\n${available_products}\n`;
  
  if (promotion_available) {
    prompt += `\nDostupné akce:\n${promotion_available}\n`;
  }
  
  if (urgency_trigger !== 'none') {
    prompt += `\nUrgence: ${urgency_trigger}\n`;
  }
  
  prompt += `\nPožadavky na doporučení:\n`;
  prompt += `- Vytvořte přesvědčivý nadpis/hook\n`;
  prompt += `- Logicky spojte doporučené produkty se zakoupeným\n`;
  prompt += `- Zdůrazněte výhody kombinace produktů\n`;
  prompt += `- Používejte FOMO (fear of missing out) techniky\n`;
  
  // Specifické požadavky podle typu doporučení
  switch (recommendation_type) {
    case 'complementary':
      prompt += `- Vysvětlete, jak produkty dohromady fungují lépe\n`;
      break;
    case 'upgrade':
      prompt += `- Porovnejte výhody premium verze\n`;
      prompt += `- Ukažte value za investici\n`;
      break;
    case 'accessories':
      prompt += `- Zdůrazněte nutnost/užitečnost příslušenství\n`;
      break;
    case 'bundle':
      prompt += `- Vypočítejte úspory při nákupu setu\n`;
      break;
    case 'consumables':
      prompt += `- Zdůrazněte praktičnost a úsporu času\n`;
      break;
  }
  
  if (promotion_available) {
    prompt += `- Zvýrazněte speciální nabídku\n`;
  }
  
  if (urgency_trigger !== 'none') {
    prompt += `- Vytvořte pocit urgence kvůli "${urgency_trigger}"\n`;
  }
  
  if (delivery_context) {
    prompt += `- Zmíněte výhody doručení "${delivery_context}"\n`;
  }
  
  prompt += `- Přizpůsobte tón pro "${customer_profile || 'běžného zákazníka'}"\n`;
  prompt += `- Přidejte silný call-to-action\n`;
  prompt += `- Formátujte jako email nebo web banner\n`;
  prompt += `- Používejte persuasivní copywriting\n`;
  prompt += `- Buďte konkrétní ohledně benefitů\n`;
  prompt += `- Tón: nadšený ale ne agresivní`;
  
  return prompt;
};

export const crossSellRecommendationsFunction: QuickFunction = {
  id: 'cross-sell-recommendations',
  title: 'Cross-sell doporučení',
  description: 'Doporučte zákazníkům produkty, které si opravdu koupí.',
  icon: React.createElement(ShoppingBasket, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'eshopaři',
  tier: 'high',
  badge: '🛒 Cross-sell',
  useCaseRelevance: ['sales-optimization', 'revenue-growth'],
  formFields,
  generatePrompt
}; 