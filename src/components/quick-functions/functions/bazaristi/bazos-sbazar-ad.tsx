import React from "react";
import { Tag } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'item_name',
    type: 'text',
    label: 'Název předmětu',
    placeholder: 'Např. iPhone 13 Pro 128GB Space Gray',
    required: true,
    description: 'Stručný ale výstižný název'
  },
  {
    id: 'item_category',
    type: 'select',
    label: 'Kategorie',
    required: true,
    options: [
      { value: 'electronics', label: 'Elektronika' },
      { value: 'phones', label: 'Mobily a telefony' },
      { value: 'computers', label: 'Počítače' },
      { value: 'automotive', label: 'Auto a moto' },
      { value: 'clothing', label: 'Oblečení' },
      { value: 'home_garden', label: 'Dům a zahrada' },
      { value: 'sports', label: 'Sport' },
      { value: 'hobbies', label: 'Hobby a volný čas' },
      { value: 'books', label: 'Knihy' },
      { value: 'toys', label: 'Hračky' },
      { value: 'furniture', label: 'Nábytek' },
      { value: 'other', label: 'Ostatní' }
    ],
    description: 'Kategorie pro lepší vyhledatelnost'
  },
  {
    id: 'item_condition',
    type: 'select',
    label: 'Stav',
    required: true,
    options: [
      { value: 'new', label: 'Nový' },
      { value: 'like_new', label: 'Jako nový' },
      { value: 'very_good', label: 'Velmi dobrý' },
      { value: 'good', label: 'Dobrý' },
      { value: 'fair', label: 'Uspokojivý' },
      { value: 'for_parts', label: 'Na náhradní díly' }
    ],
    description: 'Aktuální stav předmětu'
  },
  {
    id: 'asking_price',
    type: 'text',
    label: 'Požadovaná cena',
    placeholder: 'Např. 25000 Kč',
    required: true,
    description: 'Vaše představa o ceně'
  },
  {
    id: 'item_details',
    type: 'textarea',
    label: 'Detaily předmětu',
    placeholder: 'Popište vlastnosti, specifikace, příslušenství...',
    required: true,
    rows: 4,
    description: 'Důležité technické údaje a vlastnosti'
  },
  {
    id: 'reason_for_sale',
    type: 'select',
    label: 'Důvod prodeje',
    options: [
      { value: 'upgrade', label: 'Upgrade na novější model' },
      { value: 'no_longer_used', label: 'Již nepoužívám' },
      { value: 'duplicate', label: 'Mám duplikát' },
      { value: 'moving', label: 'Stěhování' },
      { value: 'need_money', label: 'Potřebuji peníze' },
      { value: 'gift', label: 'Nevhodný dárek' },
      { value: 'other', label: 'Jiný důvod' }
    ],
    description: 'Proč předmět prodáváte'
  },
  {
    id: 'included_accessories',
    type: 'textarea',
    label: 'Příslušenství v ceně',
    placeholder: 'Co vše je součástí prodeje...',
    rows: 2,
    description: 'Volitelné - co je zahrnuto v ceně'
  },
  {
    id: 'defects_issues',
    type: 'textarea',
    label: 'Vady nebo problémy',
    placeholder: 'Jakékoliv známé vady nebo nedostatky...',
    rows: 2,
    description: 'Volitelné - buďte transparentní'
  },
  {
    id: 'negotiable',
    type: 'switch',
    label: 'Cena dohodou',
    description: 'Je možné o ceně vyjednávat'
  },
  {
    id: 'delivery_pickup',
    type: 'select',
    label: 'Předání',
    options: [
      { value: 'pickup_only', label: 'Pouze osobní odběr' },
      { value: 'delivery_possible', label: 'Možné zaslání' },
      { value: 'both', label: 'Odběr i zaslání' }
    ],
    description: 'Jak bude předmět předán'
  },
  {
    id: 'location',
    type: 'text',
    label: 'Lokalita',
    placeholder: 'Město nebo oblast',
    description: 'Kde se předmět nachází'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    item_name,
    item_category,
    item_condition,
    asking_price,
    item_details,
    reason_for_sale,
    included_accessories,
    defects_issues,
    negotiable,
    delivery_pickup,
    location
  } = data;
  
  let prompt = `Napište atraktivní inzerát pro Bazos/Sbazar s následujícími parametry:\n\n`;
  
  prompt += `Název: ${item_name}\n`;
  prompt += `Kategorie: ${item_category}\n`;
  prompt += `Stav: ${item_condition}\n`;
  prompt += `Cena: ${asking_price}`;
  
  if (negotiable) {
    prompt += ` (cena dohodou)`;
  }
  prompt += `\n`;
  
  if (location) {
    prompt += `Lokalita: ${location}\n`;
  }
  
  if (delivery_pickup) {
    prompt += `Předání: ${delivery_pickup}\n`;
  }
  
  prompt += `\nDetaily předmětu:\n${item_details}\n`;
  
  if (included_accessories) {
    prompt += `\nPříslušenství v ceně:\n${included_accessories}\n`;
  }
  
  if (defects_issues) {
    prompt += `\nZnámé vady/problémy:\n${defects_issues}\n`;
  }
  
  if (reason_for_sale) {
    prompt += `\nDůvod prodeje: ${reason_for_sale}\n`;
  }
  
  prompt += `\nPožadavky na inzerát:\n`;
  prompt += `- Začněte poutavým nadpisem\n`;
  prompt += `- Buďte upřímní a transparentní\n`;
  prompt += `- Zdůrazněte klíčové výhody a vlastnosti\n`;
  prompt += `- Používejte klíčová slova pro lepší vyhledatelnost\n`;
  prompt += `- Buďte konkrétní ohledně stavu a příslušenství\n`;
  
  if (defects_issues) {
    prompt += `- Jasně zmíněte všechny vady nebo problémy\n`;
  }
  
  prompt += `- Přidejte důvěryhodné informace (důvod prodeje, původ)\n`;
  prompt += `- Uveďte jasné podmínky předání\n`;
  prompt += `- Buďte profesionální ale přátelští\n`;
  prompt += `- Vyzvěte k rychlému kontaktu\n`;
  prompt += `- Formátujte pro snadné čtení (odrážky, odstavce)\n`;
  prompt += `- Délka: 100-200 slov\n`;
  prompt += `- Tón: důvěryhodný, přímý, prodejní`;
  
  return prompt;
};

export const bazosAbarAdsFunction: QuickFunction = {
  id: 'bazos-sbazar-ad',
  title: 'Bazos/Sbazar inzerát',
  description: 'Napíšeme inzerát, který se rychle prodá.',
  icon: React.createElement(Tag, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'bazaristi',
  tier: 'top',
  badge: '🏷️ Inzerát',
  useCaseRelevance: ['sales', 'marketplace'],
  formFields,
  generatePrompt
}; 