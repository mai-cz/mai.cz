import React from "react";
import { Mail } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'original_email',
    type: 'textarea',
    label: 'Původní email',
    placeholder: 'Vložte text emailu, na který chcete odpovědět...',
    required: true,
    rows: 4,
    description: 'Zkopírujte sem obsah emailu, na který potřebujete odpovědět'
  },
  {
    id: 'response_type',
    type: 'select',
    label: 'Typ odpovědi',
    required: true,
    options: [
      { value: 'professional', label: 'Profesionální' },
      { value: 'friendly', label: 'Přátelská' },
      { value: 'formal', label: 'Formální' },
      { value: 'brief', label: 'Stručná' },
      { value: 'detailed', label: 'Detailní' }
    ],
    description: 'Vyberte tón a styl odpovědi'
  },
  {
    id: 'key_points',
    type: 'textarea',
    label: 'Klíčové body k odpovědi',
    placeholder: 'Napište hlavní body, které chcete v odpovědi zmínit...',
    rows: 3,
    description: 'Specifické informace, které má odpověď obsahovat'
  },
  {
    id: 'urgency',
    type: 'select',
    label: 'Urgence',
    options: [
      { value: 'low', label: 'Nízká' },
      { value: 'medium', label: 'Střední' },
      { value: 'high', label: 'Vysoká' }
    ],
    description: 'Nastavte prioritu a urgenci odpovědi'
  },
  {
    id: 'include_next_steps',
    type: 'switch',
    label: 'Zahrnout další kroky',
    description: 'Přidat návrh dalších kroků nebo akcí'
  }
];

const generatePrompt = (data: any, personalizationContext?: any): string => {
  const { original_email, response_type, key_points, urgency, include_next_steps } = data;
  
  let prompt = `Napište profesionální emailovou odpověď na následující email:\n\n${original_email}\n\n`;
  
  // Přidání personalizace pokud je dostupná
  if (personalizationContext) {
    if (personalizationContext.business_type) {
      prompt += `Kontext: Píšete jako zástupce "${personalizationContext.business_type}".\n`;
    }
    
    if (personalizationContext.communication_style) {
      prompt += `Preferovaný komunikační styl: ${personalizationContext.communication_style}.\n`;
    }
    
    if (personalizationContext.target_customers) {
      prompt += `Cílová skupina: ${personalizationContext.target_customers}.\n`;
    }
  }
  
  prompt += `Styl odpovědi: ${response_type}\n`;
  
  if (urgency) {
    prompt += `Úroveň urgence: ${urgency}\n`;
  }
  
  if (key_points) {
    prompt += `Klíčové body k zahrnutí:\n${key_points}\n\n`;
  }
  
  if (include_next_steps) {
    prompt += `Prosím zahrňte návrh dalších kroků nebo akcí.\n`;
  }
  
  prompt += `Odpověď by měla být:
- Profesionální a zdvořilá
- Jasná a srozumitelná
- Odpovídající na všechny klíčové body z původního emailu
- Vhodná pro ${response_type} komunikaci`;

  // Přizpůsobení tónu podle personalizace
  if (personalizationContext?.communication_style) {
    switch (personalizationContext.communication_style) {
      case 'Neformální':
        prompt += `\n- Používejte neformální oslovení a zakončení (např. "Ahoj", "Čau")`;
        break;
      case 'Přátelský':
        prompt += `\n- Používejte přátelský ale profesionální tón`;
        break;
      case 'Profesionální':
        prompt += `\n- Používejte formální oslovení a struktura`;
        break;
      case 'Direktní':
        prompt += `\n- Buďte přímí a konkrétní, bez zbytečných zdvořilostních frází`;
        break;
    }
  }
  
  return prompt;
};

export const emailFunction: QuickFunction = {
  id: 'email',
  title: 'Email odpověď',
  description: 'Nemáte čas odpovídat na emaily? Napíšeme za vás.',
  icon: React.createElement(Mail, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'podnikatelé',
  tier: 'top',
  badge: '⚡ Nejrychlejší',
  useCaseRelevance: ['customer-service', 'marketing', 'automation'],
  formFields,
  generatePrompt
}; 