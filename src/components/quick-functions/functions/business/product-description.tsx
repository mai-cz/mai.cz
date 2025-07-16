import React from "react";
import { ShoppingBag } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'product_name',
    type: 'text',
    label: 'Název produktu',
    placeholder: 'Zadejte název vašeho produktu...',
    required: true,
    description: 'Oficiální název produktu'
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
      { value: 'sports', label: 'Sport a volný čas' },
      { value: 'beauty', label: 'Krása a zdraví' },
      { value: 'books', label: 'Knihy' },
      { value: 'food', label: 'Potraviny' },
      { value: 'automotive', label: 'Auto-moto' },
      { value: 'services', label: 'Služby' },
      { value: 'software', label: 'Software' },
      { value: 'other', label: 'Ostatní' }
    ],
    description: 'Do které kategorie produkt patří'
  },
  {
    id: 'key_features',
    type: 'textarea',
    label: 'Klíčové vlastnosti',
    placeholder: 'Vypište hlavní funkce a vlastnosti produktu...',
    required: true,
    rows: 4,
    description: 'Nejdůležitější features a benefity'
  },
  {
    id: 'target_customer',
    type: 'select',
    label: 'Cílový zákazník',
    required: true,
    options: [
      { value: 'general_consumer', label: 'Běžný spotřebitel' },
      { value: 'professionals', label: 'Profesionálové' },
      { value: 'businesses', label: 'Firmy/B2B' },
      { value: 'students', label: 'Studenti' },
      { value: 'seniors', label: 'Senioři' },
      { value: 'parents', label: 'Rodiče' },
      { value: 'young_adults', label: 'Mladí dospělí' },
      { value: 'enthusiasts', label: 'Nadšenci/Hobbyisti' }
    ],
    description: 'Kdo je hlavní cílová skupina'
  },
  {
    id: 'unique_selling_point',
    type: 'textarea',
    label: 'Jedinečná prodejní výhoda (USP)',
    placeholder: 'Co dělá váš produkt jedinečný oproti konkurenci...',
    rows: 3,
    description: 'Hlavní diferenciátor od konkurence'
  },
  {
    id: 'price_range',
    type: 'select',
    label: 'Cenová kategorie',
    options: [
      { value: 'budget', label: 'Rozpočtová (do 1000 Kč)' },
      { value: 'mid_range', label: 'Střední (1000-5000 Kč)' },
      { value: 'premium', label: 'Premium (5000-20000 Kč)' },
      { value: 'luxury', label: 'Luxusní (20000+ Kč)' },
      { value: 'enterprise', label: 'Enterprise/B2B' }
    ],
    description: 'Cenové umístění produktu'
  },
  {
    id: 'description_style',
    type: 'select',
    label: 'Styl popisu',
    required: true,
    options: [
      { value: 'persuasive', label: 'Přesvědčivý' },
      { value: 'informative', label: 'Informativní' },
      { value: 'emotional', label: 'Emocionální' },
      { value: 'technical', label: 'Technický' },
      { value: 'casual', label: 'Neformální' },
      { value: 'professional', label: 'Profesionální' }
    ],
    description: 'Jaký tón má popis mít'
  },
  {
    id: 'description_length',
    type: 'select',
    label: 'Délka popisu',
    options: [
      { value: 'short', label: 'Krátký (50-100 slov)' },
      { value: 'medium', label: 'Střední (100-200 slov)' },
      { value: 'long', label: 'Dlouhý (200-300 slov)' },
      { value: 'detailed', label: 'Detailní (300+ slov)' }
    ],
    description: 'Požadovaná délka popisu'
  },
  {
    id: 'include_benefits',
    type: 'switch',
    label: 'Zdůraznit benefity',
    description: 'Zaměřit se na výhody pro zákazníka'
  },
  {
    id: 'include_specifications',
    type: 'switch',
    label: 'Zahrnout specifikace',
    description: 'Přidat technické parametry'
  },
  {
    id: 'call_to_action',
    type: 'switch',
    label: 'Přidat call-to-action',
    description: 'Zakončit výzvou k nákupu'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    product_name, 
    product_category, 
    key_features, 
    target_customer, 
    unique_selling_point, 
    price_range,
    description_style,
    description_length,
    include_benefits,
    include_specifications,
    call_to_action
  } = data;
  
  let prompt = `Napište atraktivní popis produktu pro e-shop s následujícími parametry:\n\n`;
  
  prompt += `Název produktu: ${product_name}\n`;
  prompt += `Kategorie: ${product_category}\n`;
  prompt += `Cílový zákazník: ${target_customer}\n`;
  prompt += `Styl popisu: ${description_style}\n`;
  
  if (description_length) {
    prompt += `Délka: ${description_length}\n`;
  }
  
  if (price_range) {
    prompt += `Cenová kategorie: ${price_range}\n`;
  }
  
  prompt += `\nKlíčové vlastnosti:\n${key_features}\n`;
  
  if (unique_selling_point) {
    prompt += `\nJedinečná prodejní výhoda:\n${unique_selling_point}\n`;
  }
  
  prompt += `\nPopis by měl:
- Být přesvědčivý a poutavý
- Oslovovat ${target_customer}
- Mít ${description_style} tón
- Zvýrazňovat hlavní výhody produktu`;
  
  if (include_benefits) {
    prompt += `\n- Zaměřit se na benefity pro zákazníka`;
  }
  
  if (include_specifications) {
    prompt += `\n- Zahrnovat relevantní technické specifikace`;
  }
  
  if (call_to_action) {
    prompt += `\n- Končit silnou výzvou k akci/nákupu`;
  }
  
  prompt += `\n- Být optimalizovaný pro SEO a e-commerce
- Používat přesvědčivé copywriterské techniky`;
  
  return prompt;
};

export const productDescriptionFunction: QuickFunction = {
  id: 'product',
  title: 'Popis produktu',
  description: 'Nevíte jak popsat produkt v e-shopu? My ano.',
  icon: React.createElement(ShoppingBag, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'ai-tools',
  tier: 'top',
  badge: '💰 Prodej',
  useCaseRelevance: ['marketing', 'content'],
  formFields,
  generatePrompt
}; 