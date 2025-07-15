import React from "react";
import { Facebook } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'item_title',
    type: 'text',
    label: 'Název předmětu',
    placeholder: 'Samsung Galaxy S23 Ultra 256GB',
    required: true,
    description: 'Stručný název pro Facebook'
  },
  {
    id: 'price',
    type: 'text',
    label: 'Cena',
    placeholder: '18500 Kč',
    required: true,
    description: 'Požadovaná prodejní cena'
  },
  {
    id: 'item_condition',
    type: 'select',
    label: 'Stav',
    required: true,
    options: [
      { value: 'brand_new', label: 'Úplně nový' },
      { value: 'like_new', label: 'Jako nový' },
      { value: 'excellent', label: 'Výborný' },
      { value: 'good', label: 'Dobrý' },
      { value: 'fair', label: 'Průměrný' },
      { value: 'poor', label: 'Špatný' }
    ],
    description: 'Stav předmětu'
  },
  {
    id: 'item_description',
    type: 'textarea',
    label: 'Popis předmětu',
    placeholder: 'Popište předmět, specifikace, funkce...',
    required: true,
    rows: 4,
    description: 'Detailní popis vlastností a stavu'
  },
  {
    id: 'purchase_info',
    type: 'textarea',
    label: 'Info o koupi',
    placeholder: 'Kdy a kde koupeno, záruka...',
    rows: 2,
    description: 'Původ předmětu a záruka'
  },
  {
    id: 'reason_selling',
    type: 'select',
    label: 'Důvod prodeje',
    options: [
      { value: 'upgrade', label: 'Upgrade na novější' },
      { value: 'unused', label: 'Nepoužívám' },
      { value: 'moving', label: 'Stěhování' },
      { value: 'financial', label: 'Finanční důvody' },
      { value: 'gift', label: 'Nevhodný dárek' },
      { value: 'downsizing', label: 'Zmenšování' }
    ],
    description: 'Proč předmět prodáváte'
  },
  {
    id: 'included_items',
    type: 'textarea',
    label: 'Co je v ceně',
    placeholder: 'Originální krabice, nabíječka, příslušenství...',
    rows: 2,
    description: 'Vše co dostane kupující'
  },
  {
    id: 'pickup_location',
    type: 'text',
    label: 'Místo vyzvednutí',
    placeholder: 'Praha 6, Brno centrum...',
    description: 'Kde lze předmět vyzvednout'
  },
  {
    id: 'shipping_available',
    type: 'switch',
    label: 'Možnost zaslání',
    description: 'Můžete předmět zaslat poštou'
  },
  {
    id: 'price_firm',
    type: 'switch',
    label: 'Fixní cena',
    description: 'Cena není dohodou (smlouvání)'
  },
  {
    id: 'urgent_sale',
    type: 'switch',
    label: 'Rychlý prodej',
    description: 'Potřebujete prodat rychle'
  },
  {
    id: 'accepting_offers',
    type: 'switch',
    label: 'Přijímám nabídky',
    description: 'Jste otevřeni k vyjednávání'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    item_title,
    price,
    item_condition,
    item_description,
    purchase_info,
    reason_selling,
    included_items,
    pickup_location,
    shipping_available,
    price_firm,
    urgent_sale,
    accepting_offers
  } = data;
  
  let prompt = `Napište atraktivní popis pro Facebook Marketplace s následujícími parametry:\n\n`;
  
  prompt += `Název: ${item_title}\n`;
  prompt += `Cena: ${price}`;
  
  if (price_firm) {
    prompt += ` (pevná cena)`;
  } else if (accepting_offers) {
    prompt += ` (přijímám nabídky)`;
  }
  prompt += `\n`;
  
  prompt += `Stav: ${item_condition}\n`;
  
  if (pickup_location) {
    prompt += `Lokalita: ${pickup_location}\n`;
  }
  
  prompt += `\nPopis předmětu:\n${item_description}\n`;
  
  if (purchase_info) {
    prompt += `\nInfo o koupi:\n${purchase_info}\n`;
  }
  
  if (included_items) {
    prompt += `\nV ceně zahrnuto:\n${included_items}\n`;
  }
  
  if (reason_selling) {
    prompt += `\nDůvod prodeje: ${reason_selling}\n`;
  }
  
  prompt += `\nPožadavky na popis:\n`;
  prompt += `- Začněte poutavou úvodní větou\n`;
  prompt += `- Používejte emojis pro lepší čitelnost (ale ne přehnaně)\n`;
  prompt += `- Strukturujte text pro Facebook formát\n`;
  prompt += `- Zdůrazněte hlavní benefity a výhody\n`;
  prompt += `- Buďte upřímní ohledně stavu\n`;
  prompt += `- Přidejte důvěryhodnost (důvod prodeje, původ)\n`;
  
  if (urgent_sale) {
    prompt += `- Zdůrazněte potřebu rychlého prodeje\n`;
  }
  
  if (shipping_available) {
    prompt += `- Zmíněte možnost zaslání\n`;
  }
  
  if (accepting_offers) {
    prompt += `- Uveďte, že přijímáte rozumné nabídky\n`;
  } else if (price_firm) {
    prompt += `- Jasně uveďte, že cena je fixní\n`;
  }
  
  prompt += `- Vyzvěte k rychlému kontaktu\n`;
  prompt += `- Použijte Facebook Marketplace best practices\n`;
  prompt += `- Tón: přátelský, důvěryhodný, lokální\n`;
  prompt += `- Délka: 100-150 slov\n`;
  prompt += `- Formát optimalizovaný pro mobilní čtení\n`;
  prompt += `- Přidejte call-to-action na konec`;
  
  return prompt;
};

export const facebookMarketplaceFunction: QuickFunction = {
  id: 'facebook-marketplace',
  title: 'Facebook Marketplace',
  description: 'Popis který přiláká místní kupující.',
  icon: React.createElement(Facebook, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'bazaristi',
  tier: 'high',
  badge: '📘 Facebook',
  useCaseRelevance: ['local-sales', 'social-selling'],
  formFields,
  generatePrompt
}; 