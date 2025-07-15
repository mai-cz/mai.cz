import React from "react";
import { Star } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'review_text',
    type: 'textarea',
    label: 'Text recenze',
    placeholder: 'Vložte text recenze od zákazníka...',
    required: true,
    rows: 4,
    description: 'Zkopírujte sem celý text recenze'
  },
  {
    id: 'review_rating',
    type: 'select',
    label: 'Hodnocení recenze',
    required: true,
    options: [
      { value: '1', label: '1 hvězdička' },
      { value: '2', label: '2 hvězdičky' },
      { value: '3', label: '3 hvězdičky' },
      { value: '4', label: '4 hvězdičky' },
      { value: '5', label: '5 hvězdiček' }
    ],
    description: 'Kolik hvězdiček zákazník dal'
  },
  {
    id: 'response_tone',
    type: 'select',
    label: 'Tón odpovědi',
    required: true,
    options: [
      { value: 'grateful', label: 'Vděčný' },
      { value: 'professional', label: 'Profesionální' },
      { value: 'apologetic', label: 'Omluvný' },
      { value: 'helpful', label: 'Nápomocný' },
      { value: 'friendly', label: 'Přátelský' }
    ],
    description: 'Jaký tón má odpověď mít'
  },
  {
    id: 'specific_points',
    type: 'textarea',
    label: 'Specifické body k zmínění',
    placeholder: 'Pokud chcete zmínit konkrétní body v odpovědi...',
    rows: 3,
    description: 'Volitelné - specifické informace nebo opravy'
  },
  {
    id: 'include_solution',
    type: 'switch',
    label: 'Nabídnout řešení',
    description: 'Přidat konkrétní řešení problému (u negativních recenzí)'
  },
  {
    id: 'promote_products',
    type: 'switch',
    label: 'Doporučit další produkty',
    description: 'Jemně zmínit podobné nebo doplňkové produkty'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    review_text, 
    review_rating, 
    response_tone, 
    specific_points, 
    include_solution,
    promote_products
  } = data;
  
  let prompt = `Napište profesionální odpověď na tuto recenze produktu:\n\n"${review_text}"\n\n`;
  
  prompt += `Hodnocení: ${review_rating}/5 hvězdiček\n`;
  prompt += `Tón odpovědi: ${response_tone}\n\n`;
  
  if (specific_points) {
    prompt += `Specifické body k zmínění:\n${specific_points}\n\n`;
  }
  
  prompt += `Požadavky na odpověď:\n`;
  prompt += `- Buďte upřímní a autentičtí\n`;
  prompt += `- Poděkujte zákazníkovi za čas věnovaný recenzi\n`;
  
  if (parseInt(review_rating) <= 3) {
    prompt += `- Omlouvejte se za negativní zkušenost\n`;
    if (include_solution) {
      prompt += `- Nabídněte konkrétní řešení problému\n`;
    }
    prompt += `- Ukažte, že berete feedback vážně\n`;
  } else {
    prompt += `- Vyjádřete radost z pozitivní zkušenosti\n`;
    prompt += `- Zdůrazněte aspekty, které zákazník ocenil\n`;
  }
  
  if (promote_products) {
    prompt += `- Jemně zmíněte podobné nebo doplňkové produkty\n`;
  }
  
  prompt += `- Pozváněte k dalším nákupům\n`;
  prompt += `- Udržte odpověď stručnou ale osobní\n`;
  prompt += `- Používejte česky v ${response_tone} tónu`;
  
  return prompt;
};

export const productReviewsResponseFunction: QuickFunction = {
  id: 'product-reviews-response',
  title: 'Odpověď na recenzi',
  description: 'Profíci odpověď na recenzi zákazníka za pár sekund.',
  icon: React.createElement(Star, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'eshopaři',
  tier: 'high',
  badge: '⭐ Recenze',
  useCaseRelevance: ['customer-service', 'reputation-management'],
  formFields,
  generatePrompt
}; 