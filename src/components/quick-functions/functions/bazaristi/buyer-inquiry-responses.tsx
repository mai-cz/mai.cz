import React from "react";
import { MessageCircle } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'inquiry_type',
    type: 'select',
    label: 'Typ dotazu',
    required: true,
    options: [
      { value: 'general_interest', label: 'Obecný zájem' },
      { value: 'price_negotiation', label: 'Vyjednávání ceny' },
      { value: 'condition_questions', label: 'Dotazy na stav' },
      { value: 'technical_specs', label: 'Technické parametry' },
      { value: 'pickup_delivery', label: 'Vyzvednutí/doručení' },
      { value: 'warranty_return', label: 'Záruka/vrácení' },
      { value: 'authenticity', label: 'Ověření pravosti' },
      { value: 'bundle_deals', label: 'Balíčkové nabídky' },
      { value: 'urgent_sale', label: 'Rychlý nákup' },
      { value: 'lowball_offer', label: 'Nízká nabídka' }
    ],
    description: 'O co se kupující ptá'
  },
  {
    id: 'buyer_message',
    type: 'textarea',
    label: 'Zpráva od kupujícího',
    placeholder: 'Zkopírujte sem přesnou zprávu od kupujícího...',
    required: true,
    rows: 4,
    description: 'Originální text dotazu'
  },
  {
    id: 'your_asking_price',
    type: 'text',
    label: 'Vaše inzerovaná cena',
    placeholder: '15000 Kč',
    description: 'Za kolik máte předmět inzerovaný'
  },
  {
    id: 'lowest_acceptable',
    type: 'text',
    label: 'Nejnižší přijatelná cena',
    placeholder: '12000 Kč',
    description: 'Minimální částka, za kterou prodáte'
  },
  {
    id: 'item_condition',
    type: 'select',
    label: 'Skutečný stav předmětu',
    options: [
      { value: 'perfect', label: 'Perfektní stav' },
      { value: 'minor_wear', label: 'Drobné známky používání' },
      { value: 'normal_wear', label: 'Normální opotřebení' },
      { value: 'visible_issues', label: 'Viditelné problémy' },
      { value: 'significant_damage', label: 'Významné poškození' }
    ],
    description: 'Realný stav pro upřímnou odpověď'
  },
  {
    id: 'urgency_to_sell',
    type: 'select',
    label: 'Vaše urgence prodeje',
    options: [
      { value: 'patient', label: 'Mohu počkat - nejsem nucen prodat' },
      { value: 'moderate', label: 'Chtěl bych prodat do měsíce' },
      { value: 'urgent', label: 'Potřebuji prodat rychle' },
      { value: 'immediate', label: 'Musím prodat okamžitě' }
    ],
    description: 'Jak moc nutně potřebujete prodat'
  },
  {
    id: 'additional_info',
    type: 'textarea',
    label: 'Další důležité info',
    placeholder: 'Speciální okolnosti, jedinečnosti předmětu...',
    rows: 3,
    description: 'Volitelné - context který může pomoct'
  },
  {
    id: 'response_tone',
    type: 'select',
    label: 'Tón odpovědi',
    options: [
      { value: 'friendly', label: 'Přátelský a otevřený' },
      { value: 'professional', label: 'Profesionální' },
      { value: 'firm_but_polite', label: 'Pevný ale zdvořilý' },
      { value: 'enthusiastic', label: 'Nadšený pro prodej' },
      { value: 'cautious', label: 'Opatrný a ověřující' }
    ],
    description: 'Jaký style komunikace preferujete'
  },
  {
    id: 'buyer_seems',
    type: 'select',
    label: 'Kupující vypadá jako',
    options: [
      { value: 'serious_buyer', label: 'Vážný zájemce' },
      { value: 'price_hunter', label: 'Lovec slev' },
      { value: 'uncertain', label: 'Nerozhodný' },
      { value: 'scammer_risk', label: 'Možný podvodník' },
      { value: 'bulk_buyer', label: 'Velkoodběratel' },
      { value: 'collector', label: 'Sběratel' }
    ],
    description: 'Váš dojem z kupujícího'
  },
  {
    id: 'include_sales_pressure',
    type: 'switch',
    label: 'Vytvořit mírný tlak',
    description: 'Přidat zmínku o dalších zájemcích či urgenci'
  },
  {
    id: 'offer_extras',
    type: 'switch',
    label: 'Nabídnout bonusy',
    description: 'Zmínit dodatečné výhody (rychlé předání, příslušenství)'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    inquiry_type,
    buyer_message,
    your_asking_price,
    lowest_acceptable,
    item_condition,
    urgency_to_sell = 'moderate',
    additional_info,
    response_tone = 'friendly',
    buyer_seems = 'serious_buyer',
    include_sales_pressure,
    offer_extras
  } = data;
  
  let prompt = `Napište profesionální odpověď na dotaz kupujícího v bazarovém prodeji s následujícími parametry:\n\n`;
  
  prompt += `Typ dotazu: ${inquiry_type}\n`;
  prompt += `Zpráva kupujícího: "${buyer_message}"\n`;
  prompt += `Vaše inzerovaná cena: ${your_asking_price}\n`;
  
  if (lowest_acceptable) {
    prompt += `Minimální přijatelná cena: ${lowest_acceptable}\n`;
  }
  
  if (item_condition) {
    prompt += `Skutečný stav: ${item_condition}\n`;
  }
  
  prompt += `Vaše urgence: ${urgency_to_sell}\n`;
  prompt += `Tón komunikace: ${response_tone}\n`;
  prompt += `Typ kupujícího: ${buyer_seems}\n`;
  
  if (additional_info) {
    prompt += `\nDalší kontext:\n${additional_info}\n`;
  }
  
  prompt += `\nPožadavky na odpověď:\n`;
  
  // Specifické pokyny podle typu dotazu
  switch (inquiry_type) {
    case 'price_negotiation':
      prompt += `- Reagujte na cenovou nabídku strategicky\n`;
      prompt += `- Obhajte svou cenu ale ukažte flexibilitu\n`;
      if (lowest_acceptable) {
        prompt += `- Nepadejte pod ${lowest_acceptable}\n`;
      }
      break;
    case 'condition_questions':
      prompt += `- Buďte transparentní ohledně stavu\n`;
      prompt += `- Poskytněte detailní a upřímné informace\n`;
      break;
    case 'lowball_offer':
      prompt += `- Zdvořile odmítněte neadekvátní nabídku\n`;
      prompt += `- Vysvětlete hodnotu předmětu\n`;
      prompt += `- Nabídněte rozumný kompromis\n`;
      break;
    case 'urgent_sale':
      prompt += `- Využijte jejich urgence ale buďte fair\n`;
      prompt += `- Navrhněte rychlé vyřízení\n`;
      break;
  }
  
  prompt += `- Přizpůsobte se tónu "${response_tone}"\n`;
  prompt += `- Reagujte na typ kupujícího "${buyer_seems}"\n`;
  prompt += `- Odpovězte na všechny položené otázky\n`;
  prompt += `- Buďte konkrétní a užiteční\n`;
  
  if (include_sales_pressure) {
    prompt += `- Jemně zmíněte další zájemce nebo časovou urgenci\n`;
  }
  
  if (offer_extras) {
    prompt += `- Nabídněte dodatečné výhody (rychlé předání, bonusy)\n`;
  }
  
  prompt += `- Zakončete jasným next step (schůzka, kontakt)\n`;
  prompt += `- Buďte profesionální ale lidští\n`;
  prompt += `- Udržte pozitivní vztah s kupujícím\n`;
  prompt += `- Přílen prodejní ale ne agresivní\n`;
  prompt += `- Délka: 50-150 slov podle složitosti dotazu`;
  
  return prompt;
};

export const buyerInquiryResponsesFunction: QuickFunction = {
  id: 'buyer-inquiry-responses',
  title: 'Odpovědi kupujícím',
  description: 'Odpovídejte na dotazy tak, aby se prodalo.',
  icon: React.createElement(MessageCircle, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'bazaristi',
  tier: 'high',
  badge: '💬 Odpovědi',
  useCaseRelevance: ['customer-communication', 'sales-closing'],
  formFields,
  generatePrompt
}; 