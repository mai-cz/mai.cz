import React from "react";
import { Target } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'campaign_objective',
    type: 'select',
    label: 'Cíl kampaně',
    required: true,
    options: [
      { value: 'brand_awareness', label: 'Povědomí o značce' },
      { value: 'reach', label: 'Dosah' },
      { value: 'traffic', label: 'Návštěvnost webu' },
      { value: 'engagement', label: 'Zapojení' },
      { value: 'app_installs', label: 'Instalace aplikace' },
      { value: 'video_views', label: 'Zhlédnutí videa' },
      { value: 'lead_generation', label: 'Generování kontaktů' },
      { value: 'messages', label: 'Zprávy' },
      { value: 'conversions', label: 'Konverze' },
      { value: 'sales', label: 'Prodeje' }
    ],
    description: 'Hlavní cíl reklamní kampaně'
  },
  {
    id: 'target_audience',
    type: 'textarea',
    label: 'Cílová skupina',
    placeholder: 'Ženy 25-45 let, zájemkyně o fitness, Praha a okolí...',
    required: true,
    rows: 3,
    description: 'Detailní popis vaší cílové skupiny'
  },
  {
    id: 'product_service',
    type: 'textarea',
    label: 'Produkt/služba',
    placeholder: 'Online kurz španělštiny pro začátečníky...',
    required: true,
    rows: 3,
    description: 'Co inzerujete'
  },
  {
    id: 'unique_value_prop',
    type: 'textarea',
    label: 'Hlavní výhoda',
    placeholder: 'Naučte se španělsky za 30 dní díky AI personalizaci...',
    required: true,
    rows: 2,
    description: 'Jedinečná nabídka hodnoty (USP)'
  },
  {
    id: 'ad_format',
    type: 'select',
    label: 'Formát reklamy',
    required: true,
    options: [
      { value: 'single_image', label: 'Jeden obrázek' },
      { value: 'carousel', label: 'Karusel (více obrázků)' },
      { value: 'video', label: 'Video' },
      { value: 'collection', label: 'Kolekce' },
      { value: 'instant_experience', label: 'Instant Experience' },
      { value: 'stories', label: 'Stories' },
      { value: 'reels', label: 'Reels' }
    ],
    description: 'Typ reklamního formátu'
  },
  {
    id: 'call_to_action',
    type: 'select',
    label: 'Call-to-Action',
    required: true,
    options: [
      { value: 'learn_more', label: 'Zjistit více' },
      { value: 'shop_now', label: 'Nakupovat' },
      { value: 'sign_up', label: 'Zaregistrovat se' },
      { value: 'download', label: 'Stáhnout' },
      { value: 'book_now', label: 'Rezervovat' },
      { value: 'contact_us', label: 'Kontaktovat' },
      { value: 'get_quote', label: 'Získat nabídku' },
      { value: 'watch_more', label: 'Sledovat více' },
      { value: 'apply_now', label: 'Přihlásit se' }
    ],
    description: 'Tlačítko k akci'
  },
  {
    id: 'pain_points',
    type: 'textarea',
    label: 'Problémy cílové skupiny',
    placeholder: 'Nemají čas na klasické kurzy, bojí se mluvit...',
    rows: 3,
    description: 'Jaké problémy řešíte'
  },
  {
    id: 'social_proof',
    type: 'textarea',
    label: 'Sociální důkaz',
    placeholder: '500+ spokojených studentů, 4.8* hodnocení...',
    rows: 2,
    description: 'Důvěryhodnost (reference, čísla, certifikace)'
  },
  {
    id: 'special_offer',
    type: 'textarea',
    label: 'Speciální nabídka',
    placeholder: '50% sleva jen tento týden, první lekce zdarma...',
    rows: 2,
    description: 'Volitelné - aktuální akce nebo promo'
  },
  {
    id: 'urgency_scarcity',
    type: 'select',
    label: 'Urgence/vzácnost',
    options: [
      { value: 'none', label: 'Bez urgence' },
      { value: 'limited_time', label: 'Omezený čas' },
      { value: 'limited_quantity', label: 'Omezené množství' },
      { value: 'exclusive', label: 'Exkluzivní nabídka' },
      { value: 'last_chance', label: 'Poslední šance' }
    ],
    description: 'Vytvoření pocitu naléhavosti'
  },
  {
    id: 'competitor_angle',
    type: 'switch',
    label: 'Zmínit konkurenci',
    description: 'Porovnat s konkurencí nebo zmínit převahu'
  },
  {
    id: 'emotional_appeal',
    type: 'select',
    label: 'Emocionální apel',
    options: [
      { value: 'aspiration', label: 'Aspirace/sen' },
      { value: 'fear', label: 'Strach ze ztráty' },
      { value: 'belonging', label: 'Sounáležitost' },
      { value: 'achievement', label: 'Úspěch/výkon' },
      { value: 'security', label: 'Bezpečí/jistota' },
      { value: 'convenience', label: 'Pohodlí' }
    ],
    description: 'Hlavní emoce kterou chcete vyvolat'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    campaign_objective,
    target_audience,
    product_service,
    unique_value_prop,
    ad_format,
    call_to_action,
    pain_points,
    social_proof,
    special_offer,
    urgency_scarcity = 'none',
    competitor_angle,
    emotional_appeal
  } = data;
  
  let prompt = `Vytvořte vysoce konvertující Facebook/Instagram reklamu s následujícími parametry:\n\n`;
  
  prompt += `Cíl kampaně: ${campaign_objective}\n`;
  prompt += `Formát reklamy: ${ad_format}\n`;
  prompt += `Call-to-Action: ${call_to_action}\n`;
  
  if (emotional_appeal) {
    prompt += `Emocionální apel: ${emotional_appeal}\n`;
  }
  
  prompt += `\nCílová skupina:\n${target_audience}\n`;
  prompt += `\nProdukt/služba:\n${product_service}\n`;
  prompt += `\nHlavní výhoda (USP):\n${unique_value_prop}\n`;
  
  if (pain_points) {
    prompt += `\nProblémy cílové skupiny:\n${pain_points}\n`;
  }
  
  if (social_proof) {
    prompt += `\nSociální důkaz:\n${social_proof}\n`;
  }
  
  if (special_offer) {
    prompt += `\nSpeciální nabídka:\n${special_offer}\n`;
  }
  
  prompt += `\nPožadavky na reklamu:\n`;
  prompt += `- Vytvořte hook který zastaví scrollování\n`;
  prompt += `- Oslovte přímo cílovou skupinu\n`;
  prompt += `- Zdůrazněte hlavní výhodu/benefit\n`;
  prompt += `- Řešte konkrétní problémy zákazníků\n`;
  
  if (social_proof) {
    prompt += `- Využijte sociální důkaz pro credibilitu\n`;
  }
  
  if (competitor_angle) {
    prompt += `- Jemně porovnejte s konkurencí\n`;
  }
  
  if (urgency_scarcity !== 'none') {
    prompt += `- Vytvořte urgenci/vzácnost typu "${urgency_scarcity}"\n`;
  }
  
  if (emotional_appeal) {
    prompt += `- Apelujte na "${emotional_appeal}"\n`;
  }
  
  prompt += `- Strukturujte pro formát "${ad_format}"\n`;
  prompt += `- Optimalizujte pro cíl "${campaign_objective}"\n`;
  prompt += `- Zakončete silným "${call_to_action}"\n`;
  prompt += `- Používejte jazyk cílové skupiny\n`;
  prompt += `- Buďte konkrétní a relevantní\n`;
  prompt += `- Dodržte Facebook/Instagram copywriting best practices\n`;
  prompt += `- Délka přizpůsobená formátu (krátce pro Stories, detailněji pro Feed)\n`;
  prompt += `- Tón: přesvědčivý, vztažný k cílové skupině, action-oriented`;
  
  return prompt;
};

export const facebookInstagramAdsFunction: QuickFunction = {
  id: 'facebook-instagram-ads',
  title: 'Facebook/Instagram reklamy',
  description: 'Reklamy které skutečně konvertují.',
  icon: React.createElement(Target, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'markeťáci',
  tier: 'top',
  badge: '📱 Social Ads',
  useCaseRelevance: ['paid-advertising', 'social-media-marketing'],
  formFields,
  generatePrompt
}; 