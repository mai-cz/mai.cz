import React from "react";
import { Linkedin } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'post_type',
    type: 'select',
    label: 'Typ příspěvku',
    required: true,
    options: [
      { value: 'personal_story', label: 'Osobní příběh' },
      { value: 'industry_insight', label: 'Oborový vhled' },
      { value: 'company_update', label: 'Firemní novinka' },
      { value: 'thought_leadership', label: 'Thought Leadership' },
      { value: 'achievement', label: 'Úspěch/Ocenění' },
      { value: 'tips_advice', label: 'Tipy a rady' },
      { value: 'event_promotion', label: 'Propagace události' }
    ],
    description: 'Vyberte typ obsahu pro LinkedIn'
  },
  {
    id: 'main_topic',
    type: 'text',
    label: 'Hlavní téma',
    placeholder: 'O čem chcete psát...',
    required: true,
    description: 'Stručně popište hlavní téma příspěvku'
  },
  {
    id: 'key_message',
    type: 'textarea',
    label: 'Klíčová zpráva',
    placeholder: 'Co je hlavní myšlenka, kterou chcete sdělit...',
    required: true,
    rows: 3,
    description: 'Hlavní myšlenka nebo poselství příspěvku'
  },
  {
    id: 'target_audience',
    type: 'select',
    label: 'Cílová skupina',
    required: true,
    options: [
      { value: 'professionals', label: 'Profesionálové v oboru' },
      { value: 'entrepreneurs', label: 'Podnikatelé' },
      { value: 'job_seekers', label: 'Hledající práci' },
      { value: 'students', label: 'Studenti' },
      { value: 'general_network', label: 'Obecná síť' },
      { value: 'potential_clients', label: 'Potenciální klienti' }
    ],
    description: 'Komu je příspěvek určen'
  },
  {
    id: 'tone',
    type: 'select',
    label: 'Tón příspěvku',
    required: true,
    options: [
      { value: 'professional', label: 'Profesionální' },
      { value: 'inspirational', label: 'Inspirativní' },
      { value: 'conversational', label: 'Konverzační' },
      { value: 'educational', label: 'Vzdělávací' },
      { value: 'motivational', label: 'Motivační' }
    ]
  },
  {
    id: 'include_call_to_action',
    type: 'switch',
    label: 'Zahrnout výzvu k akci',
    description: 'Přidat call-to-action na konec příspěvku'
  },
  {
    id: 'call_to_action_type',
    type: 'select',
    label: 'Typ výzvy k akci',
    options: [
      { value: 'comment', label: 'Komentář' },
      { value: 'share', label: 'Sdílení' },
      { value: 'connect', label: 'Propojení' },
      { value: 'visit_website', label: 'Navštívit web' },
      { value: 'dm', label: 'Napsat zprávu' },
      { value: 'follow', label: 'Sledovat' }
    ],
    description: 'Jak mají lidé reagovat'
  },
  {
    id: 'include_hashtags',
    type: 'switch',
    label: 'Generovat hashtags',
    description: 'Přidat relevantní hashtags'
  },
  {
    id: 'post_length',
    type: 'select',
    label: 'Délka příspěvku',
    options: [
      { value: 'short', label: 'Krátký (do 300 znaků)' },
      { value: 'medium', label: 'Střední (300-600 znaků)' },
      { value: 'long', label: 'Dlouhý (600+ znaků)' }
    ],
    description: 'Preferovaná délka obsahu'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    post_type, 
    main_topic, 
    key_message, 
    target_audience, 
    tone, 
    include_call_to_action, 
    call_to_action_type, 
    include_hashtags,
    post_length 
  } = data;
  
  let prompt = `Napište poutavý LinkedIn příspěvek s následujícími parametry:\n\n`;
  
  prompt += `Typ příspěvku: ${post_type}\n`;
  prompt += `Hlavní téma: ${main_topic}\n`;
  prompt += `Klíčová zpráva: ${key_message}\n`;
  prompt += `Cílová skupina: ${target_audience}\n`;
  prompt += `Tón: ${tone}\n`;
  
  if (post_length) {
    prompt += `Délka: ${post_length}\n`;
  }
  
  prompt += `\nPříspěvek by měl:
- Být autentický a engaging
- Vyprávět příběh nebo sdílet cenný vhled
- Být vhodný pro ${target_audience}
- Mít ${tone} tón
- Dodržovat best practices pro LinkedIn`;
  
  if (include_call_to_action && call_to_action_type) {
    prompt += `\n- Obsahovat výzvu k akci: ${call_to_action_type}`;
  }
  
  if (include_hashtags) {
    prompt += `\n- Zahrnout 3-5 relevantních hashtags na konci`;
  }
  
  prompt += `\n\nFormát:
- Začít hook-em který zaujme
- Rozvinout hlavní myšlenku
- Zakončit silným závěrem`;
  
  if (include_call_to_action) {
    prompt += ` a call-to-action`;
  }
  
  return prompt;
};

export const linkedinFunction: QuickFunction = {
  id: 'linkedin',
  title: 'LinkedIn post',
  description: 'Napíšeme post, který na LinkedIn funguje.',
  icon: React.createElement(Linkedin, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'ai-tools',
  tier: 'top',
  badge: '🚀 Virální',
  useCaseRelevance: ['marketing', 'personal-branding'],
  formFields,
  generatePrompt,
  creditCost: 4 // 0.4 Kč - sociální sítě
}; 