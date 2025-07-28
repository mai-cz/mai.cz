import React from "react";
import { MessageSquare } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'message_purpose',
    type: 'select',
    label: 'Účel zprávy',
    required: true,
    options: [
      { value: 'reminder', label: 'Připomínka' },
      { value: 'confirmation', label: 'Potvrzení' },
      { value: 'promotion', label: 'Promoce' },
      { value: 'notification', label: 'Notifikace' },
      { value: 'follow_up', label: 'Follow-up' },
      { value: 'appointment', label: 'Termín schůzky' }
    ],
    description: 'Vyberte hlavní účel SMS zprávy'
  },
  {
    id: 'target_audience',
    type: 'select',
    label: 'Cílová skupina',
    required: true,
    options: [
      { value: 'existing_customers', label: 'Stávající zákazníci' },
      { value: 'new_leads', label: 'Noví zájemci' },
      { value: 'employees', label: 'Zaměstnanci' },
      { value: 'partners', label: 'Partneři' },
      { value: 'general', label: 'Obecná skupina' }
    ],
    description: 'Komu je zpráva určena'
  },
  {
    id: 'key_message',
    type: 'textarea',
    label: 'Klíčová zpráva',
    placeholder: 'Napište hlavní obsah, který chcete sdělit...',
    required: true,
    rows: 3,
    maxLength: 120,
    description: 'Hlavní informace ve zprávě (max 120 znaků)'
  },
  {
    id: 'call_to_action',
    type: 'text',
    label: 'Call to Action',
    placeholder: 'Například: Volejte nyní, Navštivte náš web...',
    description: 'Co má příjemce udělat po přečtení'
  },
  {
    id: 'include_link',
    type: 'switch',
    label: 'Zahrnout odkaz',
    description: 'Přidat odkaz do zprávy'
  },
  {
    id: 'link_url',
    type: 'url',
    label: 'URL odkazu',
    placeholder: 'https://...',
    description: 'Odkaz, který bude ve zprávě'
  },
  {
    id: 'urgency_level',
    type: 'select',
    label: 'Úroveň urgence',
    options: [
      { value: 'low', label: 'Nízká' },
      { value: 'medium', label: 'Střední' },
      { value: 'high', label: 'Vysoká' },
      { value: 'urgent', label: 'Naléhavé' }
    ]
  }
];

const generatePrompt = (data: any): string => {
  const { message_purpose, target_audience, key_message, call_to_action, include_link, link_url, urgency_level } = data;
  
  let prompt = `Napište stručnou a efektivní SMS zprávu s následujícími parametry:\n\n`;
  
  prompt += `Účel: ${message_purpose}\n`;
  prompt += `Cílová skupina: ${target_audience}\n`;
  prompt += `Klíčová zpráva: ${key_message}\n`;
  
  if (call_to_action) {
    prompt += `Call to Action: ${call_to_action}\n`;
  }
  
  if (urgency_level) {
    prompt += `Úroveň urgence: ${urgency_level}\n`;
  }
  
  if (include_link && link_url) {
    prompt += `Zahrnout odkaz: ${link_url}\n`;
  }
  
  prompt += `\nRequirements pro SMS:
- Maximálně 160 znaků
- Jasný a stručný jazyk
- Přesvědčivý call to action
- Vhodný tón pro ${target_audience}
- Optimalizovaná pro ${message_purpose}`;
  
  if (include_link) {
    prompt += `\n- Zkrácený odkaz pokud je to možné`;
  }
  
  return prompt;
};

export const smsFunction: QuickFunction = {
  id: 'sms-message',
  title: 'SMS zprávy',
  description: 'Krátké a výstižné SMS zprávy pro různé účely - marketing, pozvánky, připomínky',
  icon: React.createElement(MessageSquare, { className: "h-4 w-4" }),
  image: '/email-odpoved.png', // Použiju existující obrázek pro komunikaci
  category: 'ai-tools',
  tier: 'high',
  badge: 'SMS',
  useCaseRelevance: ['sms-marketing', 'customer-communication'],
  formFields,
  generatePrompt,
  roiScore: 7
}; 