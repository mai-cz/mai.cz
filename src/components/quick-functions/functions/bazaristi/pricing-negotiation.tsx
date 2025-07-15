import React from "react";
import { Calculator } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'item_name',
    type: 'text',
    label: 'Název předmětu',
    placeholder: 'MacBook Pro 2022 M2',
    required: true,
    description: 'Co prodáváte'
  },
  {
    id: 'original_price',
    type: 'text',
    label: 'Původní cena (nový)',
    placeholder: '75000 Kč',
    required: true,
    description: 'Cena při koupi nového'
  },
  {
    id: 'current_condition',
    type: 'select',
    label: 'Aktuální stav',
    required: true,
    options: [
      { value: 'like_new', label: 'Jako nový (95-99%)' },
      { value: 'excellent', label: 'Výborný (85-94%)' },
      { value: 'very_good', label: 'Velmi dobrý (75-84%)' },
      { value: 'good', label: 'Dobrý (60-74%)' },
      { value: 'fair', label: 'Uspokojivý (40-59%)' },
      { value: 'poor', label: 'Špatný (<40%)' }
    ],
    description: 'Objektivní stav předmětu'
  },
  {
    id: 'age_months',
    type: 'number',
    label: 'Stáří (měsíce)',
    placeholder: '18',
    required: true,
    description: 'Kolik měsíců je starý'
  },
  {
    id: 'urgency_level',
    type: 'select',
    label: 'Urgence prodeje',
    required: true,
    options: [
      { value: 'no_rush', label: 'Bez spěchu - mohu čekat' },
      { value: 'moderate', label: 'Střední - chtěl bych do měsíce' },
      { value: 'urgent', label: 'Urgentní - do týdne' },
      { value: 'immediate', label: 'Okamžitě - do pár dní' }
    ],
    description: 'Jak rychle potřebujete prodat'
  },
  {
    id: 'market_research',
    type: 'textarea',
    label: 'Ceny na trhu',
    placeholder: 'Našel jsem podobné za 45-55k...',
    rows: 3,
    description: 'Jaké ceny vidíte u podobných předmětů'
  },
  {
    id: 'negotiation_scenario',
    type: 'select',
    label: 'Situace vyjednávání',
    options: [
      { value: 'initial_pricing', label: 'Stanovení počáteční ceny' },
      { value: 'lowball_offer', label: 'Dostali nabídku hodně pod cenou' },
      { value: 'reasonable_offer', label: 'Rozumná nabídka k vyjednání' },
      { value: 'multiple_offers', label: 'Více zájemců současně' },
      { value: 'long_time_listed', label: 'Dlouho bez zájmu' },
      { value: 'final_negotiation', label: 'Finální vyjednávání' }
    ],
    description: 'V jaké fázi prodeje se nacházíte'
  },
  {
    id: 'buyers_offer',
    type: 'text',
    label: 'Nabídka kupujícího',
    placeholder: '40000 Kč',
    description: 'Volitelné - konkrétní nabídka'
  },
  {
    id: 'minimum_acceptable',
    type: 'text',
    label: 'Minimální přijatelná cena',
    placeholder: '45000 Kč',
    description: 'Nejnižší cena, za kterou jste ochotni prodat'
  },
  {
    id: 'unique_features',
    type: 'textarea',
    label: 'Výjimečné vlastnosti',
    placeholder: 'Speciální konfigurace, záruka, příslušenství...',
    rows: 2,
    description: 'Co dělá váš předmět výjimečný'
  },
  {
    id: 'include_accessories',
    type: 'switch',
    label: 'Bohaté příslušenství',
    description: 'Máte hodnotné doplňky v ceně'
  },
  {
    id: 'warranty_remaining',
    type: 'switch',
    label: 'Zbývající záruka',
    description: 'Je na předmět ještě záruka'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    item_name,
    original_price,
    current_condition,
    age_months,
    urgency_level,
    market_research,
    negotiation_scenario = 'initial_pricing',
    buyers_offer,
    minimum_acceptable,
    unique_features,
    include_accessories,
    warranty_remaining
  } = data;
  
  let prompt = `Vytvořte cenovou strategii a vyjednávací odpověď pro bazarový prodej s následujícími parametry:\n\n`;
  
  prompt += `Předmět: ${item_name}\n`;
  prompt += `Původní cena: ${original_price}\n`;
  prompt += `Stav: ${current_condition}\n`;
  prompt += `Stáří: ${age_months} měsíců\n`;
  prompt += `Urgence: ${urgency_level}\n`;
  prompt += `Situace: ${negotiation_scenario}\n`;
  
  if (buyers_offer) {
    prompt += `Nabídka kupujícího: ${buyers_offer}\n`;
  }
  
  if (minimum_acceptable) {
    prompt += `Minimální přijatelná cena: ${minimum_acceptable}\n`;
  }
  
  if (market_research) {
    prompt += `\nCeny na trhu:\n${market_research}\n`;
  }
  
  if (unique_features) {
    prompt += `\nVýjimečné vlastnosti:\n${unique_features}\n`;
  }
  
  if (include_accessories) {
    prompt += `\nBohaté příslušenství: Ano\n`;
  }
  
  if (warranty_remaining) {
    prompt += `Zbývající záruka: Ano\n`;
  }
  
  prompt += `\nPožadavky na strategii:\n`;
  
  // Různé požadavky podle situace
  switch (negotiation_scenario) {
    case 'initial_pricing':
      prompt += `- Navrhněte optimální počáteční cenu\n`;
      prompt += `- Vysvětlete cenovou strategii\n`;
      prompt += `- Nastavte realistické očekávání\n`;
      break;
    case 'lowball_offer':
      prompt += `- Zdvořile odmítněte nízkou nabídku\n`;
      prompt += `- Obhajte svou cenu argumenty\n`;
      prompt += `- Nabídněte protinabídku\n`;
      break;
    case 'reasonable_offer':
      prompt += `- Vyhodnoťte nabídku objektívně\n`;
      prompt += `- Navrhněte kompromis pokud je to možné\n`;
      prompt += `- Ukažte flexibilitu ale zachovejte hodnotu\n`;
      break;
    case 'multiple_offers':
      prompt += `- Využijte konkurence mezi kupujícími\n`;
      prompt += `- Buďte fair ale maximalizujte cenu\n`;
      break;
    case 'long_time_listed':
      prompt += `- Analyzujte proč se neprodává\n`;
      prompt += `- Navrhněte úpravu ceny či strategie\n`;
      break;
    case 'final_negotiation':
      prompt += `- Pokuste se uzavřít obchod\n`;
      prompt += `- Buďte rozhodní ale rozumní\n`;
      break;
  }
  
  prompt += `- Zdůrazněte výhody a kvalitu předmětu\n`;
  prompt += `- Použijte market research jako podporu\n`;
  prompt += `- Buďte profesionální ale lidští\n`;
  prompt += `- Přizpůsobte urgenci "${urgency_level}"\n`;
  prompt += `- Tón: sebevědomý, odborný, spravedlivý\n`;
  prompt += `- Vysvětlete value proposition\n`;
  prompt += `- Nabídněte konkrétní kroky\n`;
  prompt += `- Udržte pozitivní atmosféru`;
  
  return prompt;
};

export const pricingNegotiationFunction: QuickFunction = {
  id: 'pricing-negotiation',
  title: 'Cenová strategie',
  description: 'Nastavte cenu a vyjednávejte jako profík.',
  icon: React.createElement(Calculator, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'bazaristi',
  tier: 'high',
  badge: '💰 Cena',
  useCaseRelevance: ['negotiation', 'pricing-strategy'],
  formFields,
  generatePrompt
}; 