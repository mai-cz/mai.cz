import React from 'react';
import { Mail } from 'lucide-react';
import { QuickFunction, FormField } from '../../types';

const formFields: FormField[] = [
  {
    id: 'topic',
    label: 'Hlavní téma newsletteru',
    type: 'text',
    placeholder: 'Např. měsíční update, produktové novinky...',
    required: true
  },
  {
    id: 'key_content',
    label: 'Klíčový obsah',
    type: 'textarea',
    placeholder: 'Hlavní body, které chcete zahrnout...',
    rows: 4
  },
  {
    id: 'audience_type',
    label: 'Typ publika',
    type: 'select',
    options: [
      { value: 'customers', label: 'Zákazníci' },
      { value: 'subscribers', label: 'Subscribers' },
      { value: 'employees', label: 'Zaměstnanci' },
      { value: 'partners', label: 'Partneři' }
    ]
  },
  {
    id: 'call_to_action',
    label: 'Hlavní CTA',
    type: 'text',
    placeholder: 'Co mají čtenáři udělat...'
  }
];

const generatePrompt = (data: { [key: string]: any }): string => {
  let prompt = `Napište poutavý newsletter na téma: ${data.topic}

Požadavky:
- Cílová skupina: ${data.audience_type || 'subscribers'}
- Formát: profesionální email newsletter`;

  if (data.key_content) {
    prompt += `\n- Klíčový obsah: ${data.key_content}`;
  }

  if (data.call_to_action) {
    prompt += `\n- CTA: ${data.call_to_action}`;
  }

  prompt += `\n- Zahrnout poutavý předmět emailu
- Struktura: úvod, hlavní obsah, CTA, závěr
- Ton: přátelský ale profesionální
- Optimalizováno pro čtení na mobilu`;

  return prompt;
};

export const newsletterFunction: QuickFunction = {
  id: 'newsletter',
  title: 'Newsletter',
  description: 'Vytvoř newsletter, který si lidé skutečně přečtou.',
  icon: React.createElement(Mail, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'ai-tools',
  tier: 'high',
  badge: '📧 Newsletter',
  useCaseRelevance: ['marketing', 'communication'],
  formFields,
  generatePrompt
}; 