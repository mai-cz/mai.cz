import { QuickFunction, FormField, FormData } from '../../types';
import { Clock } from 'lucide-react';

const timeEstimationFields: FormField[] = [
  {
    id: 'projectType',
    label: 'Typ projektu',
    type: 'select',
    required: true,
    options: [
      { label: 'Webový vývoj', value: 'web_vyvoj' },
      { label: 'Mobilní aplikace', value: 'mobilni_app' },
      { label: 'Grafický design', value: 'graficky_design' },
      { label: 'Marketing kampaň', value: 'marketing_kampan' },
      { label: 'Copywriting/Texty', value: 'copywriting' },
      { label: 'SEO/SEM projekt', value: 'seo_projekt' },
      { label: 'Konzultace/Audit', value: 'konzultace' },
      { label: 'E-learning/Kurzy', value: 'elearning' }
    ],
    placeholder: 'Kategorie projektu'
  },
  {
    id: 'projectComplexity',
    label: 'Složitost projektu',
    type: 'select',
    required: true,
    options: [
      { label: 'Jednoduchý (standardní řešení)', value: 'jednoduchy' },
      { label: 'Středně složitý (úpravy)', value: 'stredni' },
      { label: 'Složitý (custom řešení)', value: 'slozity' },
      { label: 'Velmi složitý (inovativní)', value: 'velmi_slozity' }
    ],
    placeholder: 'Úroveň složitosti'
  },
  {
    id: 'projectScope',
    label: 'Rozsah projektu',
    type: 'textarea',
    required: true,
    placeholder: 'E-shop s 5 stránkami, administrace, platební brána, responzivní design...',
    description: 'Detailní popis toho, co projekt zahrnuje'
  },
  {
    id: 'technologies',
    label: 'Technologie/Nástroje',
    type: 'textarea',
    required: false,
    placeholder: 'WordPress, WooCommerce, Adobe XD, Google Analytics...',
    description: 'Jaké technologie budete používat'
  },
  {
    id: 'clientRequirements',
    label: 'Specifické požadavky klienta',
    type: 'textarea',
    required: false,
    placeholder: 'Integrace s ERP systémem, speciální funkcionalita, design podle CI...',
    description: 'Nestandartní nebo specifické požadavky'
  },
  {
    id: 'experienceLevel',
    label: 'Vaše zkušenost s podobnými projekty',
    type: 'select',
    required: true,
    options: [
      { label: 'První podobný projekt', value: 'prvni' },
      { label: 'Několik podobných projektů', value: 'nekolik' },
      { label: 'Značná zkušenost', value: 'zkuseny' },
      { label: 'Expert v této oblasti', value: 'expert' }
    ],
    placeholder: 'Vaše expertise v této oblasti'
  },
  {
    id: 'projectPhases',
    label: 'Fáze projektu',
    type: 'textarea',
    required: true,
    placeholder: 'Analýza, wireframy, design, vývoj, testování, deployment, dokumentace...',
    description: 'Jaké fáze projekt zahrnuje'
  },
  {
    id: 'clientInvolvement',
    label: 'Zapojení klienta',
    type: 'select',
    required: true,
    options: [
      { label: 'Minimální - jen schválení', value: 'minimalni' },
      { label: 'Standardní - feedback v milnících', value: 'standardni' },
      { label: 'Vysoké - častá komunikace', value: 'vysoke' },
      { label: 'Velmi vysoké - denní komunikace', value: 'velmi_vysoke' }
    ],
    placeholder: 'Jak moc se klient zapojuje'
  },
  {
    id: 'deadlineConstraints',
    label: 'Časové omezení',
    type: 'select',
    required: false,
    options: [
      { label: 'Bez časového tlaku', value: 'bez_tlaku' },
      { label: 'Mírný časový tlak', value: 'mirny_tlak' },
      { label: 'Pevný deadline', value: 'pevny_deadline' },
      { label: 'Velmi urgentní', value: 'urgentni' }
    ],
    placeholder: 'Jaký je časový tlak'
  },
  {
    id: 'riskFactors',
    label: 'Rizikové faktory',
    type: 'textarea',
    required: false,
    placeholder: 'Nové technologie, složitá integrace, nejasné požadavky...',
    description: 'Co může projekt zkomplikovat nebo zpomalit'
  },
  {
    id: 'bufferPreference',
    label: 'Přístup k rezervě času',
    type: 'select',
    required: true,
    options: [
      { label: 'Konzervativní (+30-50%)', value: 'konzervativni' },
      { label: 'Standardní (+20-30%)', value: 'standardni' },
      { label: 'Optimistický (+10-20%)', value: 'optimisticky' },
      { label: 'Bez rezervy', value: 'bez_rezervy' }
    ],
    placeholder: 'Jak velkou rezervu času plánujete'
  },
  {
    id: 'concurrentProjects',
    label: 'Souběžné projekty',
    type: 'select',
    required: false,
    options: [
      { label: 'Pouze tento projekt', value: 'pouze_tento' },
      { label: '1-2 další projekty', value: 'jeden_dva' },
      { label: '3-5 dalších projektů', value: 'tri_pet' },
      { label: 'Více než 5 projektů', value: 'vice_nez_pet' }
    ],
    placeholder: 'Kolik dalších projektů máte'
  }
];

function generateTimeEstimationPrompt(data: FormData): string {
  return `Vytvoř podrobný časový odhad pro freelancer projekt s těmito parametry:

TYP A SLOŽITOST PROJEKTU:
- Typ projektu: ${data.projectType}
- Složitost: ${data.projectComplexity}
- Vaše zkušenost: ${data.experienceLevel}

ROZSAH PROJEKTU:
${data.projectScope}

${data.technologies ? `TECHNOLOGIE/NÁSTROJE:
${data.technologies}` : ''}

${data.clientRequirements ? `SPECIFICKÉ POŽADAVKY:
${data.clientRequirements}` : ''}

FÁZE PROJEKTU:
${data.projectPhases}

KONTEXT A PODMÍNKY:
- Zapojení klienta: ${data.clientInvolvement}
${data.deadlineConstraints ? `- Časové omezení: ${data.deadlineConstraints}` : ''}
- Přístup k rezervě: ${data.bufferPreference}
${data.concurrentProjects ? `- Souběžné projekty: ${data.concurrentProjects}` : ''}

${data.riskFactors ? `RIZIKOVÉ FAKTORY:
${data.riskFactors}` : ''}

Požadavky na časový odhad:
1. Rozbij projekt na konkrétní úkoly a fáze
2. Odhadni čas pro každou fázi samostatně
3. Zohledni složitost a zkušenost s podobnými projekty
4. Přidej rezervu času podle rizikových faktorů
5. Zahrň čas na komunikaci s klientem
6. Započítej revize a úpravy
7. Zvažuj souběžné projekty a jejich vliv
8. Uveď jak celkový odhad, tak rozpad po fázích
9. Vysvětli logiku a předpoklady odhadu
10. Navrhni způsob sledování pokroku

Struktura odhadu:
- Exekutivní souhrn (celkový čas)
- Rozpad podle fází projektu
- Hodiny/dny pro každou aktivitu
- Rizikové faktory a jejich vliv
- Rezerva času a její zdůvodnění
- Milníky a kontrolní body
- Doporučení pro time management
- Varování a předpoklady

Výstupní formát:
- Optimistický odhad (vše půjde hladce)
- Realistický odhad (normální průběh)
- Pesimistický odhad (s komplikacemi)
- Doporučený odhad pro klienta

Délka: 300-500 slov
Styl: Analytický, strukturovaný, odborný
Jazyk: Čeština`;
}

export const timeEstimationFunction: QuickFunction = {
  id: 'time-estimation',
  title: 'Časové odhady',
  description: 'Precizní odhady času pro freelancer projekty s rozkladem na jednotlivé fáze',
  icon: <Clock className="w-4 h-4" />,
  category: 'freelanceři',
  tier: 'high',
  badge: 'Plánování',
  formFields: timeEstimationFields,
  generatePrompt: generateTimeEstimationPrompt,
  useCaseRelevance: ['freelancer', 'projektovy_management', 'casove_planovani']
}; 