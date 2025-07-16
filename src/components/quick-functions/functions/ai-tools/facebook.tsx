import React from 'react';
import { Facebook } from 'lucide-react';
import { QuickFunction, FormField } from '../../types';

const formFields: FormField[] = [
  {
    id: 'topic',
    label: 'Téma příspěvku',
    type: 'text',
    placeholder: 'Např. nový produkt, událost, tip...',
    required: true
  },
  {
    id: 'tone',
    label: 'Ton komunikace',
    type: 'select',
    options: [
      { value: 'friendly', label: 'Přátelský' },
      { value: 'professional', label: 'Profesionální' },
      { value: 'casual', label: 'Neformální' },
      { value: 'humorous', label: 'Humorný' },
      { value: 'inspirational', label: 'Inspirativní' }
    ]
  },
  {
    id: 'target_audience',
    label: 'Cílová skupina',
    type: 'text',
    placeholder: 'Např. mladí lidé, rodiče, profesionálové...'
  },
  {
    id: 'include_hashtags',
    label: 'Zahrnout hashtags',
    type: 'switch'
  }
];

const generatePrompt = (data: { [key: string]: any }): string => {
  let prompt = `Vytvoř poutavý Facebook příspěvek na téma: ${data.topic}

Požadavky:
- Délka: 100-300 slov
- Ton: ${data.tone || 'přátelský'}`;

  if (data.target_audience) {
    prompt += `\n- Cílová skupina: ${data.target_audience}`;
  }

  if (data.include_hashtags) {
    prompt += `\n- Přidat relevantní hashtags`;
  }

  prompt += `\n- Zahrnout call-to-action pro zvýšení engagementu
- Být optimalizovaný pro Facebook algoritmus`;

  return prompt;
};

export const facebookFunction: QuickFunction = {
  id: 'facebook',
  title: 'Facebook příspěvek',
  description: 'Vytvoř poutavý příspěvek pro Facebook s vysokým engagementem.',
  icon: React.createElement(Facebook, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'ai-tools',
  tier: 'high',
  badge: '📱 Sociální sítě',
  useCaseRelevance: ['marketing', 'content'],
  formFields,
  generatePrompt
}; 