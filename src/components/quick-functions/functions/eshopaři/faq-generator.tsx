import React from "react";
import { HelpCircle } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'product_category',
    type: 'select',
    label: 'Kategorie produktů',
    required: true,
    options: [
      { value: 'electronics', label: 'Elektronika' },
      { value: 'clothing', label: 'Oblečení' },
      { value: 'home_garden', label: 'Dům a zahrada' },
      { value: 'beauty', label: 'Krása a kosmetika' },
      { value: 'sports', label: 'Sport a volný čas' },
      { value: 'books', label: 'Knihy' },
      { value: 'food', label: 'Potraviny' },
      { value: 'toys', label: 'Hračky' },
      { value: 'automotive', label: 'Auto-moto' },
      { value: 'jewelry', label: 'Šperky' },
      { value: 'general', label: 'Obecné/Mix kategorií' }
    ],
    description: 'Hlavní kategorie produktů ve vašem e-shopu'
  },
  {
    id: 'business_type',
    type: 'select',
    label: 'Typ obchodu',
    required: true,
    options: [
      { value: 'b2c', label: 'B2C (pro koncové zákazníky)' },
      { value: 'b2b', label: 'B2B (pro firmy)' },
      { value: 'mixed', label: 'Smíšené (B2C + B2B)' }
    ],
    description: 'Komu primárně prodáváte'
  },
  {
    id: 'shipping_info',
    type: 'textarea',
    label: 'Informace o dopravě',
    placeholder: 'Popište vaše možnosti dopravy (Česká pošta, Zásilkovna, DPD...)...',
    required: true,
    rows: 3,
    description: 'Klíčové informace o dostupných způsobech dopravy'
  },
  {
    id: 'payment_methods',
    type: 'textarea',
    label: 'Platební metody',
    placeholder: 'Uveďte dostupné platební metody (karta, převod, hotově...)...',
    required: true,
    rows: 2,
    description: 'Způsoby, jakými můžou zákazníci platit'
  },
  {
    id: 'return_policy',
    type: 'textarea',
    label: 'Reklamační podmínky',
    placeholder: 'Základní informace o možnostech vrácení zboží...',
    rows: 3,
    description: 'Stručně popište vaši reklamační politiku'
  },
  {
    id: 'specific_questions',
    type: 'textarea',
    label: 'Specifické otázky',
    placeholder: 'Máte specifické otázky, které chcete do FAQ zahrnout?',
    rows: 4,
    description: 'Volitelné - otázky typické pro váš obor'
  },
  {
    id: 'faq_sections',
    type: 'select',
    label: 'Počet sekcí FAQ',
    options: [
      { value: '5', label: '5 základních otázek' },
      { value: '10', label: '10 otázek (doporučeno)' },
      { value: '15', label: '15 detailních otázek' }
    ],
    description: 'Kolik otázek má FAQ obsahovat'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    product_category, 
    business_type, 
    shipping_info, 
    payment_methods, 
    return_policy,
    specific_questions,
    faq_sections = '10'
  } = data;
  
  let prompt = `Vytvořte kompletní FAQ sekci pro e-shop s následujícími parametry:\n\n`;
  
  prompt += `Kategorie produktů: ${product_category}\n`;
  prompt += `Typ obchodu: ${business_type}\n`;
  prompt += `Počet otázek: ${faq_sections}\n\n`;
  
  prompt += `Informace o dopravě:\n${shipping_info}\n\n`;
  prompt += `Platební metody:\n${payment_methods}\n\n`;
  
  if (return_policy) {
    prompt += `Reklamační podmínky:\n${return_policy}\n\n`;
  }
  
  if (specific_questions) {
    prompt += `Specifické otázky k zahrnutí:\n${specific_questions}\n\n`;
  }
  
  prompt += `Požadavky na FAQ:\n`;
  prompt += `- Napište ${faq_sections} nejčastějších otázek a odpovědí\n`;
  prompt += `- Zaměřte se na praktické informace, které zákazníky nejvíce zajímají\n`;
  prompt += `- Používejte jasný a srozumitelný jazyk\n`;
  prompt += `- Strukturujte otázky logicky (objednávání → platba → doprava → reklamace)\n`;
  prompt += `- Odpovědi buďte konkrétní a užitečné\n`;
  prompt += `- Přizpůsobte obsah kategorii "${product_category}" a typu "${business_type}"\n`;
  prompt += `- Formátujte jako HTML se správnou strukturou <div>, <h3>, <p>\n`;
  prompt += `- Každou otázku označte jako <h3> a odpověď jako <p>\n`;
  prompt += `- Buďte profesionální ale přátelští v tónu`;
  
  return prompt;
};

export const faqGeneratorFunction: QuickFunction = {
  id: 'faq-generator',
  title: 'FAQ generátor',
  description: 'Vytvořte kompletní FAQ sekci pro váš e-shop.',
  icon: React.createElement(HelpCircle, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'eshopaři',
  tier: 'high',
  badge: '❓ FAQ',
  useCaseRelevance: ['customer-service', 'content'],
  formFields,
  generatePrompt
}; 