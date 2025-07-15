import { QuickFunction, FormField, FormData } from '../../types';
import { Home } from 'lucide-react';

const propertyListingFields: FormField[] = [
  {
    id: 'propertyType',
    label: 'Typ nemovitosti',
    type: 'select',
    required: true,
    options: [
      { label: 'Byt', value: 'byt' },
      { label: 'Rodinný dům', value: 'rodinny_dum' },
      { label: 'Chata/chalupa', value: 'chata_chalupa' },
      { label: 'Pozemek', value: 'pozemek' },
      { label: 'Komerční prostor', value: 'komercni' },
      { label: 'Garáž', value: 'garaz' }
    ],
    placeholder: 'Vyberte typ nemovitosti'
  },
  {
    id: 'transactionType',
    label: 'Typ transakce',
    type: 'select',
    required: true,
    options: [
      { label: 'Prodej', value: 'prodej' },
      { label: 'Pronájem', value: 'pronajem' }
    ],
    placeholder: 'Prodej nebo pronájem'
  },
  {
    id: 'location',
    label: 'Lokalita',
    type: 'text',
    required: true,
    placeholder: 'Praha 2, Vinohrady - konkrétní adresa nebo oblast',
    description: 'Uveďte město, městskou část a nejbližší orientační body'
  },
  {
    id: 'price',
    label: 'Cena',
    type: 'text',
    required: true,
    placeholder: '4 500 000 Kč nebo 25 000 Kč/měsíc',
    description: 'Uveďte celkovou cenu nebo měsíční nájem'
  },
  {
    id: 'size',
    label: 'Velikost',
    type: 'text',
    required: true,
    placeholder: '3+1, 85 m², zahrada 300 m²',
    description: 'Dispozice, užitná plocha, případně velikost pozemku'
  },
  {
    id: 'propertyDetails',
    label: 'Detaily nemovitosti',
    type: 'textarea',
    required: true,
    placeholder: 'Stav nemovitosti, rok výstavby, vybavení, parkování, energetická třída...',
    description: 'Technické parametry, stav, vybavení a další důležité informace'
  },
  {
    id: 'highlights',
    label: 'Hlavní výhody',
    type: 'textarea',
    required: true,
    placeholder: 'Výborná dostupnost MHD, klidná lokalita, moderní rekonstrukce...',
    description: 'Co dělá tuto nemovitost výjimečnou a atraktivní'
  },
  {
    id: 'amenities',
    label: 'Občanská vybavenost',
    type: 'textarea',
    required: false,
    placeholder: 'Školy, obchody, zdravotní zařízení, restaurace v okolí...',
    description: 'Infrastruktura a služby v okolí'
  },
  {
    id: 'targetAudience',
    label: 'Cílová skupina',
    type: 'select',
    required: true,
    options: [
      { label: 'Mladé páry/rodiny s dětmi', value: 'mladepary' },
      { label: 'Senioři', value: 'seniori' },
      { label: 'Investoři', value: 'investori' },
      { label: 'Studenti/mladí profesionálové', value: 'studenti' },
      { label: 'Podnikatelé', value: 'podnikatele' }
    ],
    placeholder: 'Komu je nemovitost určena'
  },
  {
    id: 'urgency',
    label: 'Naléhavost prodeje/pronájmu',
    type: 'select',
    required: false,
    options: [
      { label: 'Standardní', value: 'standard' },
      { label: 'Rychlý prodej/pronájem', value: 'rychly' },
      { label: 'Flexible termín', value: 'flexibilni' }
    ],
    placeholder: 'Jak rychle potřebujete nemovitost prodat/pronajmout'
  },
  {
    id: 'contactPreference',
    label: 'Preferovaný kontakt',
    type: 'select',
    required: false,
    options: [
      { label: 'Telefonicky', value: 'telefon' },
      { label: 'E-mailem', value: 'email' },
      { label: 'Osobní schůzka', value: 'osobne' },
      { label: 'Kdykoli', value: 'kdykoli' }
    ],
    placeholder: 'Jak vás mohou zájemci kontaktovat'
  }
];

function generatePropertyListingPrompt(data: FormData): string {
  return `Vytvoř profesionální inzerát na nemovitost s těmito informacemi:

TYP A TRANSAKCE:
- Typ nemovitosti: ${data.propertyType}
- Transakce: ${data.transactionType}

ZÁKLADNÍ ÚDAJE:
- Lokalita: ${data.location}
- Cena: ${data.price}
- Velikost: ${data.size}

DETAILY NEMOVITOSTI:
${data.propertyDetails}

HLAVNÍ VÝHODY:
${data.highlights}

${data.amenities ? `OBČANSKÁ VYBAVENOST:
${data.amenities}` : ''}

CÍLOVÁ SKUPINA: ${data.targetAudience}
${data.urgency ? `NALÉHAVOST: ${data.urgency}` : ''}
${data.contactPreference ? `PREFEROVANÝ KONTAKT: ${data.contactPreference}` : ''}

Požadavky na inzerát:
1. Vytvoř poutavý a profesionální nadpis
2. Napiš přitažlivý úvodní odstavec, který zaujme
3. Systematicky představ všechny klíčové informace
4. Zdůrazni jedinečné výhody a prodejní argumenty
5. Přizpůsob jazyk cílové skupině
6. Zahrň praktické informace o prohlídkách a kontaktu
7. Dodržuj etiku realitního trhu
8. Použij emocionální apely relevantní pro typ nemovitosti
9. Optimalizuj pro online realitní portály
10. Zahrň call-to-action na konci

Délka: 200-400 slov
Styl: Profesionální, přesvědčivý, konkrétní
Jazyk: Čeština`;
}

export const propertyListingFunction: QuickFunction = {
  id: 'property-listing',
  title: 'Inzeráty nemovitostí',
  description: 'Profesionální inzeráty pro prodej a pronájem nemovitostí s marketingovými prvky',
  icon: <Home className="w-4 h-4" />,
  image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'realiťáci',
  tier: 'high',
  badge: 'Realitní marketing',
  formFields: propertyListingFields,
  generatePrompt: generatePropertyListingPrompt,
  useCaseRelevance: ['realitni_makler', 'developer', 'investor_nemovitosti']
}; 