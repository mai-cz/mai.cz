import { QuickFunction, FormField, FormData } from '../../types';
import { Presentation } from 'lucide-react';

const propertyPresentationFields: FormField[] = [
  {
    id: 'propertyType',
    label: 'Typ nemovitosti',
    type: 'select',
    required: true,
    options: [
      { label: 'Byt', value: 'byt' },
      { label: 'Rodinný dům', value: 'rodinny_dum' },
      { label: 'Komerční prostor', value: 'komercni' },
      { label: 'Pozemek', value: 'pozemek' },
      { label: 'Investiční projekt', value: 'investicni' }
    ],
    placeholder: 'Vyberte typ nemovitosti'
  },
  {
    id: 'presentationType',
    label: 'Typ prezentace',
    type: 'select',
    required: true,
    options: [
      { label: 'Prezentace pro klienty', value: 'klienti' },
      { label: 'Materiály pro investory', value: 'investori' },
      { label: 'Marketingová brožura', value: 'brozura' },
      { label: 'Online virtuální prohlídka', value: 'virtualni' }
    ],
    placeholder: 'Účel prezentace'
  },
  {
    id: 'propertyAddress',
    label: 'Adresa nemovitosti',
    type: 'text',
    required: true,
    placeholder: 'Praha 2, Vinohrady, Korunní 12',
    description: 'Přesná adresa nebo lokalita nemovitosti'
  },
  {
    id: 'keyFeatures',
    label: 'Klíčové vlastnosti',
    type: 'textarea',
    required: true,
    placeholder: 'Dispozice 3+1, 85 m², balkon, parkování, výtah...',
    description: 'Hlavní technické parametry a vybavení'
  },
  {
    id: 'uniqueSellingPoints',
    label: 'Jedinečné prodejní argumenty',
    type: 'textarea',
    required: true,
    placeholder: 'Výhled na park, historická budova, moderní rekonstrukce...',
    description: 'Co dělá tuto nemovitost výjimečnou'
  },
  {
    id: 'locationBenefits',
    label: 'Výhody lokality',
    type: 'textarea',
    required: true,
    placeholder: 'Dostupnost MHD, školy, obchody, kultura...',
    description: 'Infrastruktura a služby v okolí'
  },
  {
    id: 'investmentPotential',
    label: 'Investiční potenciál',
    type: 'textarea',
    required: false,
    placeholder: 'Růst cen v oblasti, pronájmy, budoucí rozvoj...',
    description: 'Pro investorské prezentace'
  },
  {
    id: 'priceRange',
    label: 'Cenové rozpětí',
    type: 'text',
    required: true,
    placeholder: '4 500 000 - 5 000 000 Kč',
    description: 'Cena nebo cenové rozpětí'
  },
  {
    id: 'targetAudience',
    label: 'Cílová skupina',
    type: 'select',
    required: true,
    options: [
      { label: 'Mladé rodiny', value: 'mladepary' },
      { label: 'Profesionálové', value: 'profesionalove' },
      { label: 'Investoři', value: 'investori' },
      { label: 'Senioři', value: 'seniori' },
      { label: 'Podnikatelé', value: 'podnikatele' }
    ],
    placeholder: 'Komu je prezentace určena'
  },
  {
    id: 'presentationStyle',
    label: 'Styl prezentace',
    type: 'select',
    required: true,
    options: [
      { label: 'Profesionální a formální', value: 'formalni' },
      { label: 'Přátelský a osobní', value: 'osobni' },
      { label: 'Luxusní a exkluzivní', value: 'luxusni' },
      { label: 'Praktický a faktický', value: 'prakticky' }
    ],
    placeholder: 'Jak má prezentace působit'
  }
];

function generatePropertyPresentationPrompt(data: FormData): string {
  return `Vytvoř kompletní prezentační materiál pro nemovitost s těmito informacemi:

TYP A ÚČEL:
- Typ nemovitosti: ${data.propertyType}
- Typ prezentace: ${data.presentationType}
- Styl prezentace: ${data.presentationStyle}

ZÁKLADNÍ ÚDAJE:
- Adresa: ${data.propertyAddress}
- Cenové rozpětí: ${data.priceRange}
- Cílová skupina: ${data.targetAudience}

KLÍČOVÉ VLASTNOSTI:
${data.keyFeatures}

JEDINEČNÉ PRODEJNÍ ARGUMENTY:
${data.uniqueSellingPoints}

VÝHODY LOKALITY:
${data.locationBenefits}

${data.investmentPotential ? `INVESTIČNÍ POTENCIÁL:
${data.investmentPotential}` : ''}

Požadavky na prezentační materiál:
1. Vytvoř poutavý nadpis a úvodní sekci
2. Strukturuj obsah do logických sekcí
3. Zdůrazni klíčové výhody a jedinečnost
4. Zahrň informace o lokalitě a dostupnosti
5. Přizpůsob jazyk a styl cílové skupině
6. Zahrň praktické informace (prohlídky, kontakt)
7. Vytvoř call-to-action na závěr
8. Navrhni body pro vizuální doplnění (fotky, plány)
9. Dodržuj profesionální realitní standardy
10. Optimalizuj pro různé formáty (tisk, digital)

Struktura:
- Úvodní sekce s hlavními výhodami
- Detailní popis nemovitosti
- Analýza lokality
- Cenové zdůvodnění/investiční analýza
- Praktické informace a kontakt

Délka: 400-600 slov
Styl: ${data.presentationStyle}
Jazyk: Čeština`;
}

export const propertyPresentationFunction: QuickFunction = {
  id: 'property-presentation',
  title: 'Prezentace objektů',
  description: 'Kompletní prezentační materiály pro nemovitosti a investiční objekty',
  icon: <Presentation className="w-4 h-4" />,
  image: '/prezentace-objektu.png',
  category: 'realiťáci',
  tier: 'high',
  badge: 'Prezentace',
  formFields: propertyPresentationFields,
  generatePrompt: generatePropertyPresentationPrompt,
  useCaseRelevance: ['realitni_makler', 'developer', 'investor_nemovitosti']
}; 