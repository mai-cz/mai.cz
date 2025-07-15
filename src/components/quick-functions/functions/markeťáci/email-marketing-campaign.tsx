import React from "react";
import { Mail } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'campaign_type',
    type: 'select',
    label: 'Typ kampaně',
    required: true,
    options: [
      { value: 'welcome', label: 'Uvítací série' },
      { value: 'promotional', label: 'Promo kampaň' },
      { value: 'nurturing', label: 'Lead nurturing' },
      { value: 'reactivation', label: 'Reaktivace' },
      { value: 'upsell', label: 'Upsell/Cross-sell' },
      { value: 'educational', label: 'Vzdělávací obsah' }
    ],
    description: 'Účel emailové kampaně'
  },
  {
    id: 'target_segment',
    type: 'select',
    label: 'Cílový segment',
    required: true,
    options: [
      { value: 'new_subscribers', label: 'Noví odběratelé' },
      { value: 'existing_customers', label: 'Stávající zákazníci' },
      { value: 'cold_leads', label: 'Chladní leadové' },
      { value: 'warm_leads', label: 'Teplí leadové' },
      { value: 'inactive_subscribers', label: 'Neaktivní odběratelé' }
    ],
    description: 'Komu posíláte'
  },
  {
    id: 'product_service',
    type: 'textarea',
    label: 'Produkt/služba',
    placeholder: 'Online marketing kurzy...',
    required: true,
    rows: 2,
    description: 'Co propagujete'
  },
  {
    id: 'main_goal',
    type: 'select',
    label: 'Hlavní cíl',
    required: true,
    options: [
      { value: 'sales', label: 'Prodej' },
      { value: 'signup', label: 'Registrace' },
      { value: 'engagement', label: 'Zapojení' },
      { value: 'awareness', label: 'Povědomí' },
      { value: 'retention', label: 'Udržení' }
    ],
    description: 'Co chcete dosáhnout'
  },
  {
    id: 'special_offer',
    type: 'textarea',
    label: 'Speciální nabídka',
    placeholder: '30% sleva, bonus zdarma...',
    rows: 2,
    description: 'Volitelné - aktuální promo'
  },
  {
    id: 'brand_tone',
    type: 'select',
    label: 'Tón komunikace',
    options: [
      { value: 'professional', label: 'Profesionální' },
      { value: 'friendly', label: 'Přátelský' },
      { value: 'casual', label: 'Neformální' },
      { value: 'authoritative', label: 'Autoritativní' },
      { value: 'playful', label: 'Hravý' }
    ],
    description: 'Styl vaší značky'
  }
];

const generatePrompt = (data: any): string => {
  const { campaign_type, target_segment, product_service, main_goal, special_offer, brand_tone = 'professional' } = data;
  
  let prompt = `Vytvořte email marketing kampaň s následujícími parametry:\n\n`;
  prompt += `Typ kampaně: ${campaign_type}\n`;
  prompt += `Cílový segment: ${target_segment}\n`;
  prompt += `Hlavní cíl: ${main_goal}\n`;
  prompt += `Tón: ${brand_tone}\n`;
  prompt += `Produkt: ${product_service}\n`;
  
  if (special_offer) {
    prompt += `Nabídka: ${special_offer}\n`;
  }
  
  prompt += `\nVytvořte:\n`;
  prompt += `- Poutavý předmět emailu\n`;
  prompt += `- Preheader text\n`;
  prompt += `- Strukturovaný obsah emailu\n`;
  prompt += `- Silný call-to-action\n`;
  prompt += `- Personalizaci pro segment\n`;
  prompt += `- Optimalizace pro mobile\n`;
  prompt += `- Dodržení GDPR požadavků`;
  
  return prompt;
};

export const emailMarketingCampaignFunction: QuickFunction = {
  id: 'email-marketing-campaign',
  title: 'Email marketing kampaň',
  description: 'Kampaně s vysokým open rate a CTR.',
  icon: React.createElement(Mail, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'markeťáci',
  tier: 'high',
  badge: '📧 Email',
  useCaseRelevance: ['email-marketing', 'lead-nurturing'],
  formFields,
  generatePrompt
}; 