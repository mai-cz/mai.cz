import React from 'react';
import { FileText } from 'lucide-react';
import { QuickFunction, FormField } from '../../types';

const formFields: FormField[] = [
  {
    id: 'topic',
    label: 'Téma článku',
    type: 'text',
    placeholder: 'Např. AI v marketingu, tipy pro produktivitu...',
    required: true
  },
  {
    id: 'keywords',
    label: 'Klíčová slova',
    type: 'text',
    placeholder: 'Klíčová slova oddělená čárkami...'
  },
  {
    id: 'article_length',
    label: 'Délka článku',
    type: 'select',
    options: [
      { value: 'short', label: 'Krátký (500-800 slov)' },
      { value: 'medium', label: 'Střední (800-1500 slov)' },
      { value: 'long', label: 'Dlouhý (1500+ slov)' }
    ]
  },
  {
    id: 'target_audience',
    label: 'Cílová skupina',
    type: 'text',
    placeholder: 'Pro koho článek píšete...'
  }
];

const generatePrompt = (data: { [key: string]: any }): string => {
  let prompt = `Napište poutavý blog článek na téma: ${data.topic}

Požadavky:
- Délka: ${data.article_length || 'střední'}`;

  if (data.keywords) {
    prompt += `\n- SEO klíčová slova: ${data.keywords}`;
  }

  if (data.target_audience) {
    prompt += `\n- Cílová skupina: ${data.target_audience}`;
  }

  prompt += `\n- Struktura: nadpis, úvod, hlavní část s podnadpisy, závěr
- SEO optimalizováno
- Zahrnout call-to-action
- Tone: informativní a poutavý`;

  return prompt;
};

export const blogFunction: QuickFunction = {
  id: 'blog',
  title: 'Blog článek',
  description: 'Napište blog článek, který čtenáře zaujme a udrží.',
  icon: React.createElement(FileText, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'ai-tools',
  tier: 'medium',
  badge: '📝 Blog',
  useCaseRelevance: ['content', 'seo'],
  formFields,
  generatePrompt
}; 