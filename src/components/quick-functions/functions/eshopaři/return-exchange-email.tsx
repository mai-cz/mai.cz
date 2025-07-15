import React from "react";
import { RotateCcw } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'email_type',
    type: 'select',
    label: 'Typ emailu',
    required: true,
    options: [
      { value: 'return_confirmation', label: 'Potvrzení vrácení' },
      { value: 'exchange_approval', label: 'Schválení výměny' },
      { value: 'return_instructions', label: 'Návod na vrácení' },
      { value: 'refund_processed', label: 'Refundace provedena' },
      { value: 'exchange_shipped', label: 'Výměna odeslána' },
      { value: 'return_received', label: 'Vrácené zboží přijato' },
      { value: 'return_denied', label: 'Vrácení zamítnuto' },
      { value: 'partial_refund', label: 'Částečná refundace' }
    ],
    description: 'Typ komunikace ohledně reklamace'
  },
  {
    id: 'customer_name',
    type: 'text',
    label: 'Jméno zákazníka',
    placeholder: 'Jméno zákazníka...',
    required: true,
    description: 'Jméno pro personalizaci emailu'
  },
  {
    id: 'order_number',
    type: 'text',
    label: 'Číslo objednávky',
    placeholder: 'Např. #2024-001234',
    required: true,
    description: 'Číslo objednávky pro referenci'
  },
  {
    id: 'product_details',
    type: 'textarea',
    label: 'Detaily produktu',
    placeholder: 'Název produktu, variantu, důvod vrácení...',
    required: true,
    rows: 3,
    description: 'Informace o vráceném/vyměňovaném produktu'
  },
  {
    id: 'return_reason',
    type: 'select',
    label: 'Důvod vrácení',
    options: [
      { value: 'defective', label: 'Vadný produkt' },
      { value: 'wrong_size', label: 'Špatná velikost' },
      { value: 'not_as_described', label: 'Neodpovídá popisu' },
      { value: 'changed_mind', label: 'Změna názoru' },
      { value: 'damaged_shipping', label: 'Poškození při dopravě' },
      { value: 'wrong_item', label: 'Špatný produkt' },
      { value: 'quality_issues', label: 'Problémy s kvalitou' },
      { value: 'other', label: 'Jiný důvod' }
    ],
    description: 'Proč zákazník zboží vrací'
  },
  {
    id: 'refund_amount',
    type: 'text',
    label: 'Výše refundace',
    placeholder: 'Např. 1250 Kč',
    description: 'Částka, kterou zákazník dostane zpět'
  },
  {
    id: 'processing_time',
    type: 'select',
    label: 'Doba vyřízení',
    options: [
      { value: '1-2_days', label: '1-2 pracovní dny' },
      { value: '3-5_days', label: '3-5 pracovních dní' },
      { value: '5-7_days', label: '5-7 pracovních dní' },
      { value: '7-14_days', label: '1-2 týdny' },
      { value: 'immediate', label: 'Okamžitě' }
    ],
    description: 'Jak dlouho bude vyřízení trvat'
  },
  {
    id: 'next_steps',
    type: 'textarea',
    label: 'Další kroky',
    placeholder: 'Co má zákazník udělat dál...',
    rows: 3,
    description: 'Instrukce pro zákazníka'
  },
  {
    id: 'compensation_offered',
    type: 'switch',
    label: 'Nabídnout kompenzaci',
    description: 'Přidat slevu nebo bonus za nepříjemnosti'
  },
  {
    id: 'track_return',
    type: 'switch',
    label: 'Sledování vrácení',
    description: 'Přidat informace o sledování vráceného zboží'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    email_type,
    customer_name,
    order_number,
    product_details,
    return_reason,
    refund_amount,
    processing_time,
    next_steps,
    compensation_offered,
    track_return
  } = data;
  
  let prompt = `Napište profesionální email týkající se reklamace/vrácení zboží s následujícími parametry:\n\n`;
  
  prompt += `Typ emailu: ${email_type}\n`;
  prompt += `Jméno zákazníka: ${customer_name}\n`;
  prompt += `Číslo objednávky: ${order_number}\n`;
  
  if (return_reason) {
    prompt += `Důvod vrácení: ${return_reason}\n`;
  }
  
  if (processing_time) {
    prompt += `Doba vyřízení: ${processing_time}\n`;
  }
  
  prompt += `\nDetaily produktu:\n${product_details}\n`;
  
  if (refund_amount) {
    prompt += `\nVýše refundace: ${refund_amount}\n`;
  }
  
  if (next_steps) {
    prompt += `\nDalší kroky:\n${next_steps}\n`;
  }
  
  prompt += `\nPožadavky na email:\n`;
  prompt += `- Začněte osobním oslovením zákazníka\n`;
  prompt += `- Referencujte číslo objednávky a produkt\n`;
  
  // Specifické požadavky podle typu emailu
  switch (email_type) {
    case 'return_confirmation':
      prompt += `- Potvrďte přijetí žádosti o vrácení\n`;
      prompt += `- Ujasněte další postup\n`;
      break;
    case 'exchange_approval':
      prompt += `- Potvrďte schválení výměny\n`;
      prompt += `- Uveďte nový produkt a rozdíl v ceně\n`;
      break;
    case 'return_instructions':
      prompt += `- Poskytněte jasné instrukce k vrácení\n`;
      prompt += `- Uveďte adresu a způsob balení\n`;
      break;
    case 'refund_processed':
      prompt += `- Potvrďte provedení refundace\n`;
      prompt += `- Uveďte způsob a dobu převodu\n`;
      break;
    case 'return_denied':
      prompt += `- Zdvořile vysvětlete důvod zamítnutí\n`;
      prompt += `- Nabídněte alternativní řešení\n`;
      break;
  }
  
  if (compensation_offered) {
    prompt += `- Nabídněte kompenzaci za nepříjemnosti (sleva, bonus)\n`;
  }
  
  if (track_return) {
    prompt += `- Přidejte informace o sledování vrácení\n`;
  }
  
  prompt += `- Vyjádřete pochopení a omluvu za nepříjemnosti\n`;
  prompt += `- Poskytněte kontakt pro případné dotazy\n`;
  prompt += `- Ukažte, že si zákazníka vážíte\n`;
  prompt += `- Tón: empatický, profesionální a vstřícný\n`;
  prompt += `- Buďte transparentní ohledně procesu a časových rámců\n`;
  prompt += `- Zakončete pozitivní notou a pozvánkou k dalším nákupům`;
  
  return prompt;
};

export const returnExchangeEmailFunction: QuickFunction = {
  id: 'return-exchange-email',
  title: 'Reklamační email',
  description: 'Profesionální komunikace při vracení zboží.',
  icon: React.createElement(RotateCcw, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'eshopaři',
  tier: 'high',
  badge: '🔄 Reklamace',
  useCaseRelevance: ['customer-service', 'retention'],
  formFields,
  generatePrompt
}; 