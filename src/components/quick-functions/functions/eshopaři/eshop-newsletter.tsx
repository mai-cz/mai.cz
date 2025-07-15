import React from "react";
import { Mail } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'newsletter_type',
    type: 'select',
    label: 'Typ newsletteru',
    required: true,
    options: [
      { value: 'product_launch', label: 'Představení nového produktu' },
      { value: 'sale_promo', label: 'Akce a slevy' },
      { value: 'seasonal', label: 'Sezónní nabídka' },
      { value: 'abandoned_cart', label: 'Opuštěný košík' },
      { value: 'back_in_stock', label: 'Produkt zpět na skladě' },
      { value: 'monthly_roundup', label: 'Měsíční přehled' },
      { value: 'loyalty_program', label: 'Věrnostní program' },
      { value: 'educational', label: 'Edukaní obsah' }
    ],
    description: 'Účel tohoto newsletteru'
  },
  {
    id: 'target_audience',
    type: 'select',
    label: 'Cílová skupina',
    required: true,
    options: [
      { value: 'new_customers', label: 'Noví zákazníci' },
      { value: 'existing_customers', label: 'Stávající zákazníci' },
      { value: 'vip_customers', label: 'VIP zákazníci' },
      { value: 'inactive_customers', label: 'Neaktivní zákazníci' },
      { value: 'cart_abandoners', label: 'Opustili košík' },
      { value: 'all_subscribers', label: 'Všichni odběratelé' }
    ],
    description: 'Komu newsletter posíláte'
  },
  {
    id: 'products_to_feature',
    type: 'textarea',
    label: 'Produkty k představení',
    placeholder: 'Uveďte produkty, které chcete v newsletteru představit...',
    required: true,
    rows: 3,
    description: 'Konkrétní produkty nebo kategorie'
  },
  {
    id: 'special_offer',
    type: 'textarea',
    label: 'Speciální nabídka',
    placeholder: 'Máte slevu, akci nebo speciální nabídku?',
    rows: 2,
    description: 'Volitelné - konkrétní promo akce'
  },
  {
    id: 'seasonal_context',
    type: 'select',
    label: 'Sezónní kontext',
    options: [
      { value: 'spring', label: 'Jarní' },
      { value: 'summer', label: 'Letní' },
      { value: 'autumn', label: 'Podzimní' },
      { value: 'winter', label: 'Zimní' },
      { value: 'christmas', label: 'Vánoční' },
      { value: 'valentine', label: 'Valentýnský' },
      { value: 'back_to_school', label: 'Návrat do školy' },
      { value: 'none', label: 'Bez sezónního kontextu' }
    ],
    description: 'Sezónní téma newsletteru'
  },
  {
    id: 'urgency_level',
    type: 'select',
    label: 'Urgence',
    options: [
      { value: 'low', label: 'Nízká - informativní' },
      { value: 'medium', label: 'Střední - doporučení' },
      { value: 'high', label: 'Vysoká - limitovaná nabídka' },
      { value: 'urgent', label: 'Akutní - poslední šance' }
    ],
    description: 'Jak urgentní má newsletter působit'
  },
  {
    id: 'include_social_proof',
    type: 'switch',
    label: 'Zahrnout social proof',
    description: 'Přidat recenze, testimonials nebo počty spokojených zákazníků'
  },
  {
    id: 'include_cross_sell',
    type: 'switch',
    label: 'Cross-sell produkty',
    description: 'Doporučit doplňkové nebo související produkty'
  },
  {
    id: 'personalize_greeting',
    type: 'switch',
    label: 'Personalizované oslovení',
    description: 'Použít osobní oslovení podle typu zákazníka'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    newsletter_type,
    target_audience,
    products_to_feature,
    special_offer,
    seasonal_context,
    urgency_level = 'medium',
    include_social_proof,
    include_cross_sell,
    personalize_greeting
  } = data;
  
  let prompt = `Napište atraktivní newsletter pro e-shop s následujícími parametry:\n\n`;
  
  prompt += `Typ newsletteru: ${newsletter_type}\n`;
  prompt += `Cílová skupina: ${target_audience}\n`;
  prompt += `Úroveň urgence: ${urgency_level}\n`;
  
  if (seasonal_context && seasonal_context !== 'none') {
    prompt += `Sezónní kontext: ${seasonal_context}\n`;
  }
  
  prompt += `\nProdukty k představení:\n${products_to_feature}\n`;
  
  if (special_offer) {
    prompt += `\nSpeciální nabídka:\n${special_offer}\n`;
  }
  
  prompt += `\nPožadavky na newsletter:\n`;
  
  if (personalize_greeting) {
    prompt += `- Začněte personalizovaným oslovením pro "${target_audience}"\n`;
  }
  
  prompt += `- Vytvořte poutavý předmět emailu\n`;
  prompt += `- Napište krátký úvodní text\n`;
  prompt += `- Představte hlavní produkty atraktivním způsobem\n`;
  
  if (special_offer) {
    prompt += `- Zdůrazněte speciální nabídku\n`;
  }
  
  if (include_social_proof) {
    prompt += `- Přidejte social proof (spokojenost zákazníků, počty prodejů)\n`;
  }
  
  if (include_cross_sell) {
    prompt += `- Navrhněte doplňkové produkty\n`;
  }
  
  prompt += `- Přidejte silný call-to-action\n`;
  prompt += `- Používejte ${urgency_level} urgenci\n`;
  prompt += `- Tón: přátelský ale profesionální\n`;
  prompt += `- Formát: HTML email se strukturou (předmět, úvod, sekce produktů, CTA)\n`;
  prompt += `- Přizpůsobte obsah typu "${newsletter_type}" a skupině "${target_audience}"\n`;
  prompt += `- Používejte persuasivní copywriterské techniky`;
  
  return prompt;
};

export const eshopNewsletterFunction: QuickFunction = {
  id: 'eshop-newsletter',
  title: 'E-shop newsletter',
  description: 'Napíšeme newsletter, který zákazníci otevřou.',
  icon: React.createElement(Mail, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'eshopaři',
  tier: 'high',
  badge: '📧 Newsletter',
  useCaseRelevance: ['marketing', 'customer-retention'],
  formFields,
  generatePrompt
}; 