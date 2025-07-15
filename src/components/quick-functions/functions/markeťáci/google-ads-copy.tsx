import React from "react";
import { Search } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'keyword',
    type: 'text',
    label: 'Hlavní klíčové slovo',
    placeholder: 'online kurz angličtiny',
    required: true,
    description: 'Primary keyword pro kampaň'
  },
  {
    id: 'product_service',
    type: 'textarea',
    label: 'Produkt/služba',
    placeholder: 'Online kurz angličtiny pro dospělé...',
    required: true,
    rows: 3,
    description: 'Co inzerujete'
  },
  {
    id: 'target_audience',
    type: 'text',
    label: 'Cílová skupina',
    placeholder: 'Dospělí 25-45 let, Praha',
    required: true,
    description: 'Kdo je vaše cílová skupina'
  },
  {
    id: 'unique_selling_point',
    type: 'textarea',
    label: 'Hlavní výhoda',
    placeholder: 'Naučte se anglicky za 3 měsíce...',
    required: true,
    rows: 2,
    description: 'USP - co vás odliší'
  },
  {
    id: 'special_offer',
    type: 'text',
    label: 'Speciální nabídka',
    placeholder: '50% sleva, první lekce zdarma',
    description: 'Aktuální akce nebo promo'
  },
  {
    id: 'ad_type',
    type: 'select',
    label: 'Typ reklamy',
    required: true,
    options: [
      { value: 'search', label: 'Vyhledávací reklama' },
      { value: 'responsive', label: 'Responzivní reklama' },
      { value: 'call_only', label: 'Pouze volání' },
      { value: 'discovery', label: 'Discovery reklama' }
    ],
    description: 'Formát Google Ads'
  }
];

const generatePrompt = (data: any): string => {
  const { keyword, product_service, target_audience, unique_selling_point, special_offer, ad_type } = data;
  
  let prompt = `Vytvořte vysoce konvertující Google Ads copy s následujícími parametry:\n\n`;
  prompt += `Klíčové slovo: ${keyword}\n`;
  prompt += `Typ: ${ad_type}\n`;
  prompt += `Cílová skupina: ${target_audience}\n`;
  prompt += `Produkt: ${product_service}\n`;
  prompt += `USP: ${unique_selling_point}\n`;
  
  if (special_offer) {
    prompt += `Nabídka: ${special_offer}\n`;
  }
  
  prompt += `\nVytvořte:\n`;
  prompt += `- 3 varianty nadpisů (max 30 znaků)\n`;
  prompt += `- 2 popisy (max 90 znaků)\n`;
  prompt += `- URL cestu\n`;
  prompt += `- Extensions návrhy\n`;
  prompt += `- Používejte klíčové slovo v nadpisu\n`;
  prompt += `- Buďte konkrétní a relevantní\n`;
  prompt += `- Silný call-to-action`;
  
  return prompt;
};

export const googleAdsCopyFunction: QuickFunction = {
  id: 'google-ads-copy',
  title: 'Google Ads copy',
  description: 'Reklamy s vysokým CTR a Quality Score.',
  icon: React.createElement(Search, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'markeťáci',
  tier: 'high',
  badge: '🔍 Google',
  useCaseRelevance: ['paid-search', 'ppc-advertising'],
  formFields,
  generatePrompt
}; 