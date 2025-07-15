import React from "react";
import { Camera } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'item_type',
    type: 'select',
    label: 'Typ předmětu',
    required: true,
    options: [
      { value: 'electronics', label: 'Elektronika (telefony, notebooky)' },
      { value: 'clothing', label: 'Oblečení a doplňky' },
      { value: 'furniture', label: 'Nábytek' },
      { value: 'jewelry', label: 'Šperky a hodinky' },
      { value: 'automotive', label: 'Auto/moto' },
      { value: 'books', label: 'Knihy a média' },
      { value: 'sports', label: 'Sportovní vybavení' },
      { value: 'appliances', label: 'Spotřebiče' },
      { value: 'collectibles', label: 'Sběratelské předměty' },
      { value: 'tools', label: 'Nářadí' }
    ],
    description: 'Kategorie prodávaného předmětu'
  },
  {
    id: 'item_condition',
    type: 'select',
    label: 'Stav předmětu',
    required: true,
    options: [
      { value: 'new', label: 'Nový v balení' },
      { value: 'like_new', label: 'Jako nový' },
      { value: 'excellent', label: 'Výborný' },
      { value: 'good', label: 'Dobrý s mírnými známkami používání' },
      { value: 'fair', label: 'Používaný s viditelnými vadami' },
      { value: 'damaged', label: 'Poškozený' }
    ],
    description: 'Aktuální stav věci'
  },
  {
    id: 'specific_issues',
    type: 'textarea',
    label: 'Specifické problémy/vady',
    placeholder: 'Škrábance na zadní straně, nefunguje jedna klávesa...',
    rows: 3,
    description: 'Konkrétní vady, které je třeba zdokumentovat'
  },
  {
    id: 'key_features',
    type: 'textarea',
    label: 'Klíčové vlastnosti k ukázání',
    placeholder: 'Originální balení, všechny porty, obrazovka...',
    rows: 3,
    description: 'Důležité detaily, které chcete zvýraznit'
  },
  {
    id: 'included_accessories',
    type: 'textarea',
    label: 'Příslušenství v ceně',
    placeholder: 'Nabíječka, sluchátka, originální krabice...',
    rows: 2,
    description: 'Co vše dostane kupující'
  },
  {
    id: 'photo_platform',
    type: 'select',
    label: 'Kde budete fotky používat',
    options: [
      { value: 'bazos', label: 'Bazos.cz' },
      { value: 'facebook', label: 'Facebook Marketplace' },
      { value: 'aukro', label: 'Aukro.cz' },
      { value: 'vinted', label: 'Vinted' },
      { value: 'multiple', label: 'Více platforem' },
      { value: 'instagram', label: 'Instagram prodej' }
    ],
    description: 'Platforma ovlivní styl fotografií'
  },
  {
    id: 'available_equipment',
    type: 'select',
    label: 'Fotografické vybavení',
    options: [
      { value: 'phone_only', label: 'Pouze telefon' },
      { value: 'phone_tripod', label: 'Telefon + stativ' },
      { value: 'camera_basic', label: 'Základní fotoaparát' },
      { value: 'camera_advanced', label: 'Pokročilé vybavení' }
    ],
    description: 'Co máte k dispozici pro fotografování'
  },
  {
    id: 'lighting_situation',
    type: 'select',
    label: 'Světelné podmínky',
    options: [
      { value: 'natural_window', label: 'Přirozené světlo z okna' },
      { value: 'outdoor_shade', label: 'Venku ve stínu' },
      { value: 'indoor_artificial', label: 'Vnitřní umělé osvětlení' },
      { value: 'mixed_lighting', label: 'Kombinace světel' },
      { value: 'poor_lighting', label: 'Špatné světelné podmínky' }
    ],
    description: 'Jaké máte světelné podmínky'
  },
  {
    id: 'target_price_range',
    type: 'select',
    label: 'Cenová kategorie',
    options: [
      { value: 'budget', label: 'Do 2000 Kč' },
      { value: 'mid_range', label: '2000-10000 Kč' },
      { value: 'premium', label: '10000-50000 Kč' },
      { value: 'luxury', label: '50000+ Kč' }
    ],
    description: 'Ovlivní kvalitu fotografií'
  },
  {
    id: 'time_available',
    type: 'select',
    label: 'Čas na focení',
    options: [
      { value: 'quick', label: '15 minut - rychle' },
      { value: 'moderate', label: '30-45 minut' },
      { value: 'thorough', label: '1+ hodina - důkladně' }
    ],
    description: 'Kolik času můžete věnovat'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    item_type,
    item_condition,
    specific_issues,
    key_features,
    included_accessories,
    photo_platform = 'multiple',
    available_equipment = 'phone_only',
    lighting_situation,
    target_price_range,
    time_available = 'moderate'
  } = data;
  
  let prompt = `Vytvořte detailní průvodce fotografováním pro bazarový prodej s následujícími parametry:\n\n`;
  
  prompt += `Typ předmětu: ${item_type}\n`;
  prompt += `Stav: ${item_condition}\n`;
  prompt += `Platforma: ${photo_platform}\n`;
  prompt += `Vybavení: ${available_equipment}\n`;
  prompt += `Světlo: ${lighting_situation}\n`;
  prompt += `Cenová kategorie: ${target_price_range}\n`;
  prompt += `Čas: ${time_available}\n`;
  
  if (specific_issues) {
    prompt += `\nProblematické body:\n${specific_issues}\n`;
  }
  
  prompt += `\nKlíčové vlastnosti k ukázání:\n${key_features}\n`;
  
  if (included_accessories) {
    prompt += `\nPříslušenství v ceně:\n${included_accessories}\n`;
  }
  
  prompt += `\nVytvořte průvodce který obsahuje:\n\n`;
  
  prompt += `1. SEZNAM POVINNÝCH FOTEK:\n`;
  prompt += `- Navrhněte konkrétní úhly a záběry\n`;
  prompt += `- Přizpůsobte typu "${item_type}"\n`;
  prompt += `- Zvažte stav "${item_condition}"\n`;
  
  if (specific_issues) {
    prompt += `- Zdokumentujte všechny vady\n`;
  }
  
  prompt += `\n2. TECHNICKÉ POKYNY:\n`;
  prompt += `- Optimalizujte pro "${available_equipment}"\n`;
  prompt += `- Využijte dostupné světlo "${lighting_situation}"\n`;
  prompt += `- Nastavení podle platformy "${photo_platform}"\n`;
  
  prompt += `\n3. KOMPOZICE A STYLING:\n`;
  prompt += `- Pozadí a uspořádání\n`;
  prompt += `- Jak ukázat vlastnosti produktu\n`;
  prompt += `- Profesionální vzhled pro cenovou kategorii "${target_price_range}"\n`;
  
  prompt += `\n4. ČASOVÝ PLÁN:\n`;
  prompt += `- Rozložte práci na "${time_available}"\n`;
  prompt += `- Prioritizace nejdůležitějších záběrů\n`;
  
  prompt += `\n5. POPISKY K FOTKÁM:\n`;
  prompt += `- Napište popisky pro každou fotku\n`;
  prompt += `- Zdůrazněte klíčové body\n`;
  prompt += `- Buďte upřímní ohledně stavu\n`;
  
  prompt += `\n6. ČEHO SE VYVAROVAT:\n`;
  prompt += `- Časté chyby při focení\n`;
  prompt += `- Co snižuje důvěryhodnost\n`;
  
  prompt += `\nStylistický tón: praktický, přesný, step-by-step instrukce\n`;
  prompt += `Zaměření: maximalizace prodejnosti při zachování transparency`;
  
  return prompt;
};

export const photoDescriptionGuideFunction: QuickFunction = {
  id: 'photo-description-guide',
  title: 'Fotky průvodce',
  description: 'Jak vyfotit předmět aby se rychle prodal.',
  icon: React.createElement(Camera, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'bazaristi',
  tier: 'high',
  badge: '📸 Fotky',
  useCaseRelevance: ['photography', 'sales-optimization'],
  formFields,
  generatePrompt
}; 