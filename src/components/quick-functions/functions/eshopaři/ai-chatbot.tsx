import React from "react";
import { MessageCircle } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'coming_soon_notice',
    type: 'textarea',
    label: 'AI Chatbot - Připravuje se',
    placeholder: 'Tato funkce je ve vývoji a bude brzy dostupná.\n\nAI Chatbot bude umět:\n- Automaticky odpovídat na dotazy zákazníků\n- Pomáhat s výběrem produktů\n- Řešit reklamace a stížnosti\n- Poskytovat informace o objednávkách\n- Sbírat kontaktní údaje potenciálních zákazníků',
    required: false,
    rows: 8,
    description: 'Funkce je v přípravě'
  }
];

const generatePrompt = (data: any): string => {
  return `AI Chatbot pro e-shop je momentálně ve vývoji.

Plánované funkce:
- Inteligentní odpovědi na zákaznické dotazy
- Produktové doporučení na míru
- Automatizace zákaznického servisu
- Sběr leadů a kontaktních údajů
- Integrace s e-shop systémy
- Český jazyk a lokalizace

Očekávaný termín spuštění: Q2 2024

Pro více informací o dostupnosti této funkce nás kontaktujte.`;
};

export const aiChatbotFunction: QuickFunction = {
  id: 'ai-chatbot',
  title: 'AI Chatbot',
  description: 'Inteligentní chatbot pro automatizaci zákaznického servisu. (Připravuje se)',
  icon: React.createElement(MessageCircle, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'eshopaři',
  tier: 'medium',
  badge: '🚧 Připravuje se',
  useCaseRelevance: ['customer-service', 'automation'],
  formFields,
  generatePrompt,
  roiScore: 8
}; 