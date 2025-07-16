import React from 'react';
import { Target } from 'lucide-react';
import { QuickFunction, FormField } from '../../types';

const formFields: FormField[] = [
  {
    id: 'campaign_goal',
    label: 'Cíl kampaně',
    type: 'select',
    required: true,
    options: [
      { value: 'awareness', label: 'Povědomí o značce' },
      { value: 'traffic', label: 'Návštěvnost' },
      { value: 'leads', label: 'Generování leadů' },
      { value: 'sales', label: 'Prodeje' },
      { value: 'app_install', label: 'Instalace aplikace' }
    ]
  },
  {
    id: 'product_service',
    label: 'Produkt/služba',
    type: 'text',
    placeholder: 'Co inzerujete...'
  },
  {
    id: 'target_audience',
    label: 'Cílová skupina',
    type: 'text',
    placeholder: 'Demografie, zájmy, chování...'
  },
  {
    id: 'ad_platform',
    label: 'Platforma',
    type: 'select',
    options: [
      { value: 'google', label: 'Google Ads' },
      { value: 'facebook', label: 'Facebook Ads' },
      { value: 'instagram', label: 'Instagram Ads' },
      { value: 'linkedin', label: 'LinkedIn Ads' },
      { value: 'universal', label: 'Univerzální' }
    ]
  }
];

const generatePrompt = (data: { [key: string]: any }): string => {
  let prompt = `Vytvoř efektivní reklamní text pro kampaň s cílem: ${data.campaign_goal}

Požadavky:
- Platforma: ${data.ad_platform || 'univerzální'}`;

  if (data.product_service) {
    prompt += `\n- Produkt/služba: ${data.product_service}`;
  }

  if (data.target_audience) {
    prompt += `\n- Cílová skupina: ${data.target_audience}`;
  }

  prompt += `\n- Zahrnout poutavý nadpis
- Přesvědčivý popis
- Silný call-to-action
- Optimalizováno pro konverze
- Respektovat limity znaků pro platformu`;

  return prompt;
};

export const adsFunction: QuickFunction = {
  id: 'ads',
  title: 'Reklamní copy',
  description: 'Vytvoř reklamní texty, které skutečně konvertují.',
  icon: React.createElement(Target, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'ai-tools',
  tier: 'high',
  badge: '🎯 Reklama',
  useCaseRelevance: ['advertising', 'marketing'],
  formFields,
  generatePrompt
}; 