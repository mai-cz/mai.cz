import { QuickFunction, FormField, FormData } from '../../types';
import { FileText } from 'lucide-react';

const projectProposalFields: FormField[] = [
  {
    id: 'proposalType',
    label: 'Typ návrhu',
    type: 'select',
    required: true,
    options: [
      { label: 'Webový vývoj', value: 'web_vyvoj' },
      { label: 'Grafický design', value: 'graficky_design' },
      { label: 'Marketing a reklama', value: 'marketing' },
      { label: 'Copywriting/Texty', value: 'copywriting' },
      { label: 'SEO/SEM', value: 'seo_sem' },
      { label: 'Konzultace/Poradenství', value: 'konzultace' },
      { label: 'Jiné IT služby', value: 'it_sluzby' }
    ],
    placeholder: 'Typ služby kterou nabízíte'
  },
  {
    id: 'clientInfo',
    label: 'Informace o klientovi',
    type: 'textarea',
    required: true,
    placeholder: 'Název firmy: ABC s.r.o., odvětví: e-commerce, velikost: startup...',
    description: 'Základní údaje o potenciálním klientovi'
  },
  {
    id: 'projectDescription',
    label: 'Popis projektu',
    type: 'textarea',
    required: true,
    placeholder: 'Tvorba e-shopu s produktovým katalogem, platební bránou...',
    description: 'Detailní popis toho, co klient potřebuje'
  },
  {
    id: 'projectScope',
    label: 'Rozsah práce',
    type: 'textarea',
    required: true,
    placeholder: 'Design 10 stránek, responzivní řešení, administrace, testování...',
    description: 'Konkrétní dodávky a výstupy projektu'
  },
  {
    id: 'timeline',
    label: 'Časový harmonogram',
    type: 'textarea',
    required: true,
    placeholder: 'Návrh: 1 týden, vývoj: 3 týdny, testování: 1 týden...',
    description: 'Fáze projektu a jejich časový odhad'
  },
  {
    id: 'pricing',
    label: 'Cenová nabídka',
    type: 'textarea',
    required: true,
    placeholder: 'Celkem: 120 000 Kč (design: 30K, vývoj: 80K, testování: 10K)',
    description: 'Rozpis ceny podle fází nebo služeb'
  },
  {
    id: 'experience',
    label: 'Relevantní zkušenosti',
    type: 'textarea',
    required: true,
    placeholder: '5 let v e-commerce, 50+ úspěšných projektů, certifikace...',
    description: 'Proč jste pro tento projekt nejvhodnější'
  },
  {
    id: 'technologies',
    label: 'Technologie/Nástroje',
    type: 'textarea',
    required: false,
    placeholder: 'WordPress, Shopify, React, Adobe Creative Suite...',
    description: 'Jaké technologie budete používat'
  },
  {
    id: 'deliverables',
    label: 'Konkrétní dodávky',
    type: 'textarea',
    required: true,
    placeholder: 'Funkční web, zdrojové kódy, dokumentace, školení...',
    description: 'Co přesně klient dostane'
  },
  {
    id: 'paymentTerms',
    label: 'Platební podmínky',
    type: 'select',
    required: true,
    options: [
      { label: 'Paušál na konci', value: 'pausal_konec' },
      { label: '50% záloha + 50% dokončení', value: 'zaloha_50' },
      { label: '30% záloha + 70% dokončení', value: 'zaloha_30' },
      { label: 'Měsíční splátky', value: 'mesicni_splatky' },
      { label: 'Hodinová sazba', value: 'hodinova_sazba' }
    ],
    placeholder: 'Způsob platby'
  },
  {
    id: 'clientType',
    label: 'Typ klienta',
    type: 'select',
    required: true,
    options: [
      { label: 'Startup/Malá firma', value: 'startup' },
      { label: 'Střední firma', value: 'stredni_firma' },
      { label: 'Velká korporace', value: 'korporace' },
      { label: 'Nezisková organizace', value: 'neziskovka' },
      { label: 'Soukromá osoba', value: 'soukroma_osoba' }
    ],
    placeholder: 'Velikost a typ klienta'
  },
  {
    id: 'competitiveAdvantage',
    label: 'Konkurenční výhody',
    type: 'textarea',
    required: false,
    placeholder: 'Specializace na e-commerce, rychlé dodání, longterm podpora...',
    description: 'Co vás odlišuje od konkurence'
  }
];

function generateProjectProposalPrompt(data: FormData): string {
  return `Vytvoř profesionální projektový návrh pro freelancera s těmito parametry:

TYP A KONTEXT PROJEKTU:
- Typ služby: ${data.proposalType}
- Typ klienta: ${data.clientType}

INFORMACE O KLIENTOVI:
${data.clientInfo}

PROJEKT:
${data.projectDescription}

ROZSAH PRÁCE:
${data.projectScope}

ČASOVÝ HARMONOGRAM:
${data.timeline}

CENOVÁ NABÍDKA:
${data.pricing}

ZKUŠENOSTI A KVALIFIKACE:
${data.experience}

${data.technologies ? `TECHNOLOGIE/NÁSTROJE:
${data.technologies}` : ''}

KONKRÉTNÍ DODÁVKY:
${data.deliverables}

PLATEBNÍ PODMÍNKY: ${data.paymentTerms}

${data.competitiveAdvantage ? `KONKURENČNÍ VÝHODY:
${data.competitiveAdvantage}` : ''}

Požadavky na projektový návrh:
1. Vytvoř poutavý úvod, který osloví klienta
2. Jasně definuj problém a navrhované řešení
3. Strukturuj nabídku do logických sekcí
4. Zdůrazni hodnotu a přínosy pro klienta
5. Buď konkrétní ohledně rozsahu a dodávek
6. Prezentuj svoje zkušenosti a expertise
7. Uveď jasný časový harmonogram
8. Transparentně komunikuj cenu a platební podmínky
9. Zahrň call-to-action pro další kroky
10. Přizpůsob jazyk typu klienta

Struktura návrhu:
- Úvodní oslovení a pochopení problému
- Navrhované řešení a přístup
- Rozsah práce a konkrétní dodávky
- Časový harmonogram projektu
- Cenová nabídka a platební podmínky
- O vás - zkušenosti a reference
- Technologie a proces práce
- Další kroky a kontakt

Tón návrhu:
- Profesionální ale přátelský
- Orientovaný na hodnotu pro klienta
- Sebevědomý ale ne arogantní
- Konkrétní a transparentní

Délka: 400-600 slov
Styl: Profesionální, přesvědčivý, strukturovaný
Jazyk: Čeština`;
}

export const projectProposalFunction: QuickFunction = {
  id: 'project-proposal',
  title: 'Projektové návrhy',
  description: 'Profesionální návrhy projektů pro freelancery se strukturovanou nabídkou služeb',
  icon: <FileText className="w-4 h-4" />,
  image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'freelanceři',
  tier: 'top',
  badge: 'Návrhy',
  formFields: projectProposalFields,
  generatePrompt: generateProjectProposalPrompt,
  useCaseRelevance: ['freelancer', 'konzultant', 'nabidky_projektu', 'obchodni_komunikace']
}; 