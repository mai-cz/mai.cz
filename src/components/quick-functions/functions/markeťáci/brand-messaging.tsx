import React from "react";
import { MessageSquare } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'brand_name',
    type: 'text',
    label: 'Název značky',
    placeholder: 'EcoLife',
    required: true,
    description: 'Název vaší značky nebo produktu'
  },
  {
    id: 'target_audience',
    type: 'textarea',
    label: 'Cílová skupina',
    placeholder: 'Mladí profesionálové 25-35 let, ekologicky smýšlející...',
    required: true,
    rows: 2,
    description: 'Kdo je vaše hlavní cílová skupina'
  },
  {
    id: 'brand_values',
    type: 'textarea',
    label: 'Hodnoty značky',
    placeholder: 'Udržitelnost, kvalita, inovace, transparentnost...',
    required: true,
    rows: 2,
    description: 'Klíčové hodnoty které reprezentujete'
  },
  {
    id: 'unique_position',
    type: 'textarea',
    label: 'Jedinečná pozice',
    placeholder: 'Jediný certifikovaný bio výrobce v ČR s vlastní farmou...',
    required: true,
    rows: 2,
    description: 'Co vás odliší od konkurence'
  },
  {
    id: 'brand_personality',
    type: 'select',
    label: 'Osobnost značky',
    required: true,
    options: [
      { value: 'professional', label: 'Profesionální a důvěryhodná' },
      { value: 'friendly', label: 'Přátelská a přístupná' },
      { value: 'innovative', label: 'Inovativní a pokroková' },
      { value: 'luxury', label: 'Luxusní a exkluzivní' },
      { value: 'playful', label: 'Hravá a kreativní' },
      { value: 'authoritative', label: 'Autoritativní a expertní' }
    ],
    description: 'Jaká je osobnost vaší značky'
  },
  {
    id: 'emotional_benefit',
    type: 'textarea',
    label: 'Emocionální benefit',
    placeholder: 'Pocit, že dělám něco dobrého pro planetu...',
    required: true,
    rows: 2,
    description: 'Jaké emoce vaše značka vyvolává'
  },
  {
    id: 'messaging_context',
    type: 'select',
    label: 'Kontext použití',
    required: true,
    options: [
      { value: 'website', label: 'Webové stránky' },
      { value: 'social_media', label: 'Sociální sítě' },
      { value: 'advertising', label: 'Reklamní kampaně' },
      { value: 'presentation', label: 'Prezentace/pitch' },
      { value: 'all_channels', label: 'Všechny kanály' }
    ],
    description: 'Kde bude messaging používán'
  }
];

const generatePrompt = (data: any): string => {
  const { brand_name, target_audience, brand_values, unique_position, brand_personality, emotional_benefit, messaging_context } = data;
  
  let prompt = `Vytvořte komplexní brand messaging strategii s následujícími parametry:\n\n`;
  prompt += `Značka: ${brand_name}\n`;
  prompt += `Cílová skupina: ${target_audience}\n`;
  prompt += `Hodnoty: ${brand_values}\n`;
  prompt += `Jedinečná pozice: ${unique_position}\n`;
  prompt += `Osobnost: ${brand_personality}\n`;
  prompt += `Emocionální benefit: ${emotional_benefit}\n`;
  prompt += `Kontext: ${messaging_context}\n`;
  
  prompt += `\nVytvořte messaging framework obsahující:\n`;
  prompt += `- Hlavní brand message (1 věta)\n`;
  prompt += `- Value proposition\n`;
  prompt += `- 3 klíčové podporující zprávy\n`;
  prompt += `- Tone of voice guidelines\n`;
  prompt += `- Slovník značky (DO a NEDĚLEJTE)\n`;
  prompt += `- Příklady konkrétních zpráv\n`;
  prompt += `- Přizpůsobte pro kontext "${messaging_context}"\n`;
  prompt += `- Konzistentní s osobností "${brand_personality}"`;
  
  return prompt;
};

export const brandMessagingFunction: QuickFunction = {
  id: 'brand-messaging',
  title: 'Brand messaging',
  description: 'Konzistentní komunikace napříč kanály.',
  icon: React.createElement(MessageSquare, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'markeťáci',
  tier: 'high',
  badge: '💬 Brand',
  useCaseRelevance: ['brand-strategy', 'content-strategy'],
  formFields,
  generatePrompt
}; 