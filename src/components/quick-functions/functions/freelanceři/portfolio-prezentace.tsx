import { QuickFunction, FormField, FormData } from '../../types';
import { Briefcase } from 'lucide-react';

const portfolioPresentationFields: FormField[] = [
  {
    id: 'presentationType',
    label: 'Typ prezentace',
    type: 'select',
    required: true,
    options: [
      { label: 'Kompletní portfolio', value: 'kompletni_portfolio' },
      { label: 'Prezentace pro konkrétního klienta', value: 'konkretni_klient' },
      { label: 'Profil na freelance platformě', value: 'freelance_platforma' },
      { label: 'LinkedIn/profesní sítě', value: 'linkedin_profil' },
      { label: 'Webová stránka - O mně', value: 'webova_stranka' },
      { label: 'Prezentace pro agenturu', value: 'agentura' }
    ],
    placeholder: 'Kde budete prezentaci používat'
  },
  {
    id: 'expertise',
    label: 'Vaše odbornost',
    type: 'select',
    required: true,
    options: [
      { label: 'Webový vývoj', value: 'web_vyvoj' },
      { label: 'Mobilní aplikace', value: 'mobilni_aplikace' },
      { label: 'Grafický design', value: 'graficky_design' },
      { label: 'UX/UI design', value: 'ux_ui_design' },
      { label: 'Marketing a reklama', value: 'marketing' },
      { label: 'Copywriting/Obsahová tvorba', value: 'copywriting' },
      { label: 'SEO/SEM', value: 'seo_sem' },
      { label: 'Konzultace/Poradenství', value: 'konzultace' },
      { label: 'Kombinace více oblastí', value: 'kombinace' }
    ],
    placeholder: 'Vaše hlavní specializace'
  },
  {
    id: 'experience',
    label: 'Délka praxe a zkušenosti',
    type: 'textarea',
    required: true,
    placeholder: '5 let v oboru, 50+ úspěšných projektů, práce pro startupy i korporace...',
    description: 'Vaše profesní historie a dosažené výsledky'
  },
  {
    id: 'keyProjects',
    label: 'Klíčové projekty',
    type: 'textarea',
    required: true,
    placeholder: 'E-shop pro XYZ (+300% prodeje), rebrand pro ABC, app s 10K+ uživateli...',
    description: 'Nejvýznamnější projekty s konkrétními výsledky'
  },
  {
    id: 'technologies',
    label: 'Technologie a nástroje',
    type: 'textarea',
    required: true,
    placeholder: 'React, Node.js, WordPress, Adobe Creative Suite, Figma, Google Analytics...',
    description: 'Technologie, které ovládáte'
  },
  {
    id: 'targetClients',
    label: 'Cílový typ klientů',
    type: 'select',
    required: true,
    options: [
      { label: 'Startupy a malé firmy', value: 'startupy' },
      { label: 'Střední firmy', value: 'stredni_firmy' },
      { label: 'Velké korporace', value: 'korporace' },
      { label: 'Neziskové organizace', value: 'neziskovky' },
      { label: 'E-commerce', value: 'ecommerce' },
      { label: 'Tech společnosti', value: 'tech_spolecnosti' },
      { label: 'Kreativní agentury', value: 'kreativni_agentury' },
      { label: 'Univerzální', value: 'univerzalni' }
    ],
    placeholder: 'Komu chcete nabízet služby'
  },
  {
    id: 'uniqueValue',
    label: 'Vaše jedinečná hodnota',
    type: 'textarea',
    required: true,
    placeholder: 'Specializace na conversion optimization, rychlé dodání, long-term podpora...',
    description: 'Co vás odlišuje od konkurence'
  },
  {
    id: 'workingStyle',
    label: 'Způsob práce',
    type: 'textarea',
    required: true,
    placeholder: 'Agilní přístup, pravidelná komunikace, user-centered design...',
    description: 'Jak přistupujete k projektům a klientům'
  },
  {
    id: 'achievements',
    label: 'Úspěchy a certifikace',
    type: 'textarea',
    required: false,
    placeholder: 'Google Ads certified, Awwwards winner, 99% spokojenost klientů...',
    description: 'Certifikace, ocenění, metriky úspěchu'
  },
  {
    id: 'testimonials',
    label: 'Reference klientů',
    type: 'textarea',
    required: false,
    placeholder: '"Vynikající práce, dodáno včas a v rozpočtu" - CEO XYZ, 5-star reviews...',
    description: 'Citace spokojených klientů'
  },
  {
    id: 'availability',
    label: 'Dostupnost',
    type: 'select',
    required: true,
    options: [
      { label: 'Dostupný ihned', value: 'ihned' },
      { label: 'Dostupný za 2-4 týdny', value: 'za_mesic' },
      { label: 'Dlouhodobě plně vytížený', value: 'vytizeny' },
      { label: 'Pouze urgentní projekty', value: 'urgentni' },
      { label: 'Jen dlouhodobé projekty', value: 'dlouhodobe' }
    ],
    placeholder: 'Vaše aktuální dostupnost'
  },
  {
    id: 'presentationStyle',
    label: 'Styl prezentace',
    type: 'select',
    required: true,
    options: [
      { label: 'Formální a profesionální', value: 'formalni' },
      { label: 'Kreativní a osobní', value: 'kreativni' },
      { label: 'Technický a faktický', value: 'technicky' },
      { label: 'Story-driven', value: 'story_driven' },
      { label: 'Výsledkově orientovaný', value: 'vysledkovy' }
    ],
    placeholder: 'Jak se chcete prezentovat'
  },
  {
    id: 'contactPreference',
    label: 'Preferovaný kontakt',
    type: 'textarea',
    required: false,
    placeholder: 'Email: john@example.com, LinkedIn, portfolio: www.example.com',
    description: 'Jak vás mohou potenciální klienti kontaktovat'
  }
];

function generatePortfolioPresentationPrompt(data: FormData): string {
  return `Vytvoř profesionální portfolio prezentaci freelancera s těmito parametry:

TYP A KONTEXT PREZENTACE:
- Typ prezentace: ${data.presentationType}
- Styl prezentace: ${data.presentationStyle}
- Cílový typ klientů: ${data.targetClients}

PROFESNÍ PROFIL:
- Odbornost: ${data.expertise}
- Dostupnost: ${data.availability}

ZKUŠENOSTI:
${data.experience}

KLÍČOVÉ PROJEKTY:
${data.keyProjects}

TECHNOLOGIE A NÁSTROJE:
${data.technologies}

JEDINEČNÁ HODNOTA:
${data.uniqueValue}

ZPŮSOB PRÁCE:
${data.workingStyle}

${data.achievements ? `ÚSPĚCHY A CERTIFIKACE:
${data.achievements}` : ''}

${data.testimonials ? `REFERENCE KLIENTŮ:
${data.testimonials}` : ''}

${data.contactPreference ? `KONTAKTNÍ INFORMACE:
${data.contactPreference}` : ''}

Požadavky na portfolio prezentaci:
1. Vytvoř poutavý úvod, který zaujme
2. Jasně komunikuj svou odbornost a hodnotu
3. Ukáž konkrétní výsledky a úspěchy
4. Přizpůsob obsah cílovému typu klientů
5. Zdůrazni jedinečnost a konkurenční výhody
6. Používej konkrétní čísla a metriky
7. Vytvoř důvěru pomocí referencí
8. Zahrň call-to-action pro kontakt
9. Buď autentický ale profesionální
10. Optimalizuj pro daný formát/platformu

Struktura prezentace:
- Úvodní "elevator pitch"
- Odbornost a specializace
- Ukázka klíčových projektů s výsledky
- Technické kompetence
- Způsob práce a přístup
- Sociální důkaz (reference, úspěchy)
- Dostupnost a další kroky
- Kontaktní informace

Tón podle stylu:
- Formální: Profesionální, faktický, kredibilní
- Kreativní: Osobní, inspirativní, inovativní
- Technický: Přesný, detailní, kompetentní
- Story-driven: Narrative, emocionální, relatable
- Výsledkový: Metriky, ROI, business impact

Speciální úpravy podle typu:
- Freelance platforma: SEO klíčová slova, rychlé skenování
- LinkedIn: Profesní síťování, industry specifické
- Webová stránka: SEO optimalizace, konverze
- Konkrétní klient: Customizace na jejich potřeby

Délka: 250-400 slov
Styl: ${data.presentationStyle}
Jazyk: Čeština`;
}

export const portfolioPresentationFunction: QuickFunction = {
  id: 'portfolio-presentation',
  title: 'Portfolio prezentace',
  description: 'Profesionální sebeprezentace a marketing pro freelancery a konzultanty',
  icon: <Briefcase className="w-4 h-4" />,
  category: 'freelanceři',
  tier: 'medium',
  badge: 'Portfolio',
  formFields: portfolioPresentationFields,
  generatePrompt: generatePortfolioPresentationPrompt,
  useCaseRelevance: ['freelancer', 'sebeprezentace', 'marketing', 'portfolio']
}; 