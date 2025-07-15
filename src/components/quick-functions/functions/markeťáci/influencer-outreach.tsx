import React from "react";
import { Users } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'outreach_type',
    type: 'select',
    label: 'Typ oslovení',
    required: true,
    options: [
      { value: 'collaboration', label: 'Nabídka spolupráce' },
      { value: 'product_review', label: 'Produktová recenze' },
      { value: 'brand_ambassador', label: 'Brand ambasador' },
      { value: 'event_promotion', label: 'Propagace události' },
      { value: 'content_creation', label: 'Tvorba obsahu' }
    ],
    description: 'Typ požadované spolupráce'
  },
  {
    id: 'influencer_name',
    type: 'text',
    label: 'Jméno influencera',
    placeholder: 'Jana Nováková',
    required: true,
    description: 'Jméno osoby kterou oslovujete'
  },
  {
    id: 'brand_company',
    type: 'text',
    label: 'Vaše značka/firma',
    placeholder: 'Zdravá strava s.r.o.',
    required: true,
    description: 'Kdo jste'
  },
  {
    id: 'product_service',
    type: 'textarea',
    label: 'Produkt/služba',
    placeholder: 'Organické smoothie mixky...',
    required: true,
    rows: 2,
    description: 'Co nabízíte k propagaci'
  },
  {
    id: 'why_chosen',
    type: 'textarea',
    label: 'Proč jste si je vybrali',
    placeholder: 'Vaš obsah o zdravém životním stylu...',
    required: true,
    rows: 2,
    description: 'Personalizace - proč právě oni'
  },
  {
    id: 'compensation',
    type: 'select',
    label: 'Kompenzace',
    required: true,
    options: [
      { value: 'monetary', label: 'Finanční odměna' },
      { value: 'product_only', label: 'Pouze produkty' },
      { value: 'mixed', label: 'Kombinace produkty + peníze' },
      { value: 'negotiable', label: 'K dohodě' }
    ],
    description: 'Typ odměny'
  },
  {
    id: 'deliverables',
    type: 'textarea',
    label: 'Požadované výstupy',
    placeholder: '2 Instagram posty, 1 Stories série...',
    rows: 2,
    description: 'Co konkrétně očekáváte'
  }
];

const generatePrompt = (data: any): string => {
  const { outreach_type, influencer_name, brand_company, product_service, why_chosen, compensation, deliverables } = data;
  
  let prompt = `Napište profesionální influencer outreach email s následujícími parametry:\n\n`;
  prompt += `Typ: ${outreach_type}\n`;
  prompt += `Influencer: ${influencer_name}\n`;
  prompt += `Značka: ${brand_company}\n`;
  prompt += `Produkt: ${product_service}\n`;
  prompt += `Důvod výběru: ${why_chosen}\n`;
  prompt += `Kompenzace: ${compensation}\n`;
  prompt += `Výstupy: ${deliverables}\n`;
  
  prompt += `\nVytvořte email který:\n`;
  prompt += `- Začne personalizovaným oslovením\n`;
  prompt += `- Vysvětlí důvod kontaktu\n`;
  prompt += `- Představí značku stručně\n`;
  prompt += `- Nabídne konkrétní spolupráci\n`;
  prompt += `- Bude profesionální ale přátelský\n`;
  prompt += `- Zakončí jasným call-to-action`;
  
  return prompt;
};

export const influencerOutreachFunction: QuickFunction = {
  id: 'influencer-outreach',
  title: 'Influencer outreach',
  description: 'Oslovení, na které influenceři odpovídají.',
  icon: React.createElement(Users, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'markeťáci',
  tier: 'high',
  badge: '👥 Influencer',
  useCaseRelevance: ['influencer-marketing', 'partnerships'],
  formFields,
  generatePrompt
}; 