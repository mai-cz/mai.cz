import React from 'react';
import { Instagram } from 'lucide-react';
import { QuickFunction, FormField } from '../../types';

const formFields: FormField[] = [
  {
    id: 'topic',
    label: 'Téma postu',
    type: 'text',
    placeholder: 'Např. lifestyle, móda, jídlo, cestování...',
    required: true
  },
  {
    id: 'style',
    label: 'Styl',
    type: 'select',
    options: [
      { value: 'aesthetic', label: 'Estetický' },
      { value: 'minimal', label: 'Minimalistický' },
      { value: 'vibrant', label: 'Živý a barevný' },
      { value: 'storytelling', label: 'Storytelling' },
      { value: 'motivational', label: 'Motivační' }
    ]
  },
  {
    id: 'target_audience',
    label: 'Cílová skupina',
    type: 'text',
    placeholder: 'Gen Z, mileniálové, profesionálové...'
  },
  {
    id: 'include_hashtags',
    label: 'Zahrnout hashtags',
    type: 'switch'
  }
];

const generatePrompt = (data: { [key: string]: any }): string => {
  let prompt = `Vytvoř poutavý Instagram post na téma: ${data.topic}

Požadavky:
- Styl: ${data.style || 'aesthetic'}
- Délka: ideální pro Instagram (krátký a výstižný)`;

  if (data.target_audience) {
    prompt += `\n- Cílová skupina: ${data.target_audience}`;
  }

  if (data.include_hashtags) {
    prompt += `\n- Přidat relevantní hashtags`;
  }

  prompt += `\n- Optimalizováno pro engagement
- Používat trendy způsoby komunikace
- Být vizuálně přitažlivý`;

  return prompt;
};

export const instagramFunction: QuickFunction = {
  id: 'instagram',
  title: 'Instagram post',
  description: 'Vytvoř virální Instagram post, který získá maximum lajků.',
  icon: React.createElement(Instagram, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'ai-tools',
  tier: 'high',
  badge: '📸 Instagram',
  useCaseRelevance: ['social-media', 'content'],
  formFields,
  generatePrompt
}; 