import { QuickFunction, FormField, FormData } from '../../types';
import { Monitor } from 'lucide-react';

const presentationFields: FormField[] = [
  {
    id: 'presentationType',
    label: 'Typ prezentace',
    type: 'select',
    required: true,
    options: [
      { label: 'Seminární prezentace', value: 'seminalni_prezentace' },
      { label: 'Obhajoba práce', value: 'obhajoba_prace' },
      { label: 'Konferenční příspěvek', value: 'konferencni_prispevek' },
      { label: 'Skupinový projekt', value: 'skupinovy_projekt' },
      { label: 'Výzkumná prezentace', value: 'vyzkumna_prezentace' },
      { label: 'Poster session', value: 'poster_session' },
      { label: 'Projektová obhajoba', value: 'projektova_obhajoba' }
    ],
    placeholder: 'Účel prezentace'
  },
  {
    id: 'subject',
    label: 'Předmět/Obor',
    type: 'select',
    required: true,
    options: [
      { label: 'Humanitní obory', value: 'humanitni' },
      { label: 'Přírodní vědy', value: 'prirodni_vedy' },
      { label: 'Technické obory', value: 'technicke' },
      { label: 'Společenské vědy', value: 'spolecenske_vedy' },
      { label: 'Ekonomie/Business', value: 'ekonomie' },
      { label: 'Medicína/Zdravotnictví', value: 'medicina' },
      { label: 'Umění/Design', value: 'umeni' },
      { label: 'Jazyky/Literatura', value: 'jazyky' }
    ],
    placeholder: 'Oblast studia'
  },
  {
    id: 'topic',
    label: 'Téma prezentace',
    type: 'textarea',
    required: true,
    placeholder: 'Vliv sociálních médií na politické chování mladých lidí...',
    description: 'Hlavní téma nebo výzkumná otázka'
  },
  {
    id: 'duration',
    label: 'Délka prezentace',
    type: 'select',
    required: true,
    options: [
      { label: '5-10 minut', value: '5_10_min' },
      { label: '10-15 minut', value: '10_15_min' },
      { label: '15-20 minut', value: '15_20_min' },
      { label: '20-30 minut', value: '20_30_min' },
      { label: 'Více než 30 minut', value: 'vice_30_min' }
    ],
    placeholder: 'Časový limit prezentace'
  },
  {
    id: 'audience',
    label: 'Publikum',
    type: 'select',
    required: true,
    options: [
      { label: 'Spolužáci/Studenti', value: 'studenti' },
      { label: 'Vyučující/Profesor', value: 'vyucujici' },
      { label: 'Odborná komise', value: 'odborn_komise' },
      { label: 'Širší akademická obec', value: 'akademici' },
      { label: 'Laická veřejnost', value: 'laici' },
      { label: 'Smíšené publikum', value: 'smisene' }
    ],
    placeholder: 'Komu budete prezentovat'
  },
  {
    id: 'contentStructure',
    label: 'Struktura obsahu',
    type: 'textarea',
    required: true,
    placeholder: 'Úvod do problematiky, metodologie, výsledky výzkumu, diskuse...',
    description: 'Hlavní body a logická struktura prezentace'
  },
  {
    id: 'keyFindings',
    label: 'Klíčové poznatky/Výsledky',
    type: 'textarea',
    required: true,
    placeholder: 'Hlavní zjištění, důležité data, závěry výzkumu...',
    description: 'Nejdůležitější informace, které chcete sdělit'
  },
  {
    id: 'visualMaterials',
    label: 'Vizuální materiály',
    type: 'select',
    required: true,
    options: [
      { label: 'Grafy a tabulky', value: 'grafy_tabulky' },
      { label: 'Obrázky a fotografie', value: 'obrazky' },
      { label: 'Schémata a diagramy', value: 'schemata' },
      { label: 'Video/Audio ukázky', value: 'video_audio' },
      { label: 'Interaktivní elementy', value: 'interaktivni' },
      { label: 'Převážně text', value: 'text' }
    ],
    placeholder: 'Jaké vizuální prvky použijete'
  },
  {
    id: 'presentationStyle',
    label: 'Styl prezentace',
    type: 'select',
    required: true,
    options: [
      { label: 'Formální akademický', value: 'formalni' },
      { label: 'Moderní a dynamický', value: 'moderni' },
      { label: 'Minimalistický', value: 'minimalisticky' },
      { label: 'Storytelling přístup', value: 'storytelling' },
      { label: 'Interaktivní', value: 'interaktivni' }
    ],
    placeholder: 'Jak chcete prezentaci stylizovat'
  },
  {
    id: 'supportingData',
    label: 'Podpůrná data/Zdroje',
    type: 'textarea',
    required: false,
    placeholder: 'Statistiky, citace, výzkumné studie, které máte k dispozici...',
    description: 'Data a zdroje, které máte k dispozici'
  },
  {
    id: 'challengesLimitations',
    label: 'Výzvy/Omezení',
    type: 'textarea',
    required: false,
    placeholder: 'Limity výzkumu, metodologické problémy, otevřené otázky...',
    description: 'Problémy nebo omezení, která je třeba adresovat'
  },
  {
    id: 'expectedQuestions',
    label: 'Očekávané dotazy',
    type: 'textarea',
    required: false,
    placeholder: 'Otázky, které by mohlo publikum položit...',
    description: 'Otázky na které se chcete připravit'
  },
  {
    id: 'slideCount',
    label: 'Počet slidů',
    type: 'select',
    required: false,
    options: [
      { label: '5-8 slidů', value: '5_8' },
      { label: '8-12 slidů', value: '8_12' },
      { label: '12-20 slidů', value: '12_20' },
      { label: 'Více než 20 slidů', value: 'vice_20' },
      { label: 'Neurčeno', value: 'neurceno' }
    ],
    placeholder: 'Přibližný počet slidů'
  }
];

function generatePresentationPrompt(data: FormData): string {
  return `Vytvoř strukturu a obsah akademické prezentace s těmito parametry:

TYP A KONTEXT PREZENTACE:
- Typ prezentace: ${data.presentationType}
- Obor: ${data.subject}
- Délka: ${data.duration}
- Publikum: ${data.audience}
- Styl: ${data.presentationStyle}

TÉMA:
${data.topic}

STRUKTURA OBSAHU:
${data.contentStructure}

KLÍČOVÉ POZNATKY/VÝSLEDKY:
${data.keyFindings}

VIZUÁLNÍ MATERIÁLY: ${data.visualMaterials}
${data.slideCount ? `POČET SLIDŮ: ${data.slideCount}` : ''}

${data.supportingData ? `PODPŮRNÁ DATA/ZDROJE:
${data.supportingData}` : ''}

${data.challengesLimitations ? `VÝZVY/OMEZENÍ:
${data.challengesLimitations}` : ''}

${data.expectedQuestions ? `OČEKÁVANÉ DOTAZY:
${data.expectedQuestions}` : ''}

Požadavky na prezentaci:
1. Vytvoř jasnou a logickou strukturu
2. Přizpůsob obsah délce a publiku
3. Navrhni efektivní vizualizace
4. Zahrň poutavý úvod a silný závěr
5. Připrav hlavní téze a argumenty
6. Navrhni interaktivní elementy
7. Zohledni time management
8. Připrav si přechodové fráze
9. Antecipuj možné dotazy
10. Optimalizuj pro daný styl

Struktura prezentace:
1. Titulní slajd
2. Osnova/Agenda
3. Úvod a motivace
4. Teoretické pozadí/Kontext
5. Metodologie (pokud relevantní)
6. Hlavní část/Výsledky
7. Diskuse/Interpretace
8. Závěry a implikace
9. Další výzkum/Perspektivy
10. Otázky a diskuse

Tipy podle typu publikuma:
- Studenti: Více příkladů, interakce, méně teorie
- Vyučující: Akademická přesnost, metodologie, citace
- Odborníci: Detaily, kritická analýza, diskuse
- Laici: Jednoduché vysvětlení, praktické příklady
- Smíšené: Vyvážený přístup, glosář termínů

Vizuální design podle stylu:
- Formální: Konzervativní barvy, čisté fonty, grafy
- Moderní: Trendy design, animace, infografiky
- Minimalistický: Málo textu, velké fonty, white space
- Storytelling: Obrazy, příběhy, emoční apel
- Interaktivní: Dotazy, aktivity, zapojení publika

Time management podle délky:
- 5-10 min: 5-7 slidů, rychlé tempo, jen klíčové body
- 10-15 min: 8-12 slidů, standardní tempo
- 15-20 min: 12-16 slidů, prostor pro detaily
- 20-30 min: 16-25 slidů, hlubší analýza
- 30+ min: 25+ slidů, komplexní téma

Výstup: Detailní osnova prezentace se strukturou slidů
Styl: ${data.presentationStyle}
Jazyk: Čeština`;
}

export const presentationFunction: QuickFunction = {
  id: 'academic-presentation',
  title: 'Prezentace',
  description: 'Tvorba akademických prezentací a slidů pro vystoupení a obhajoby',
  icon: <Monitor className="w-4 h-4" />,
  category: 'studenti',
  tier: 'high',
  badge: '🎯 Prezentace',
  formFields: presentationFields,
  generatePrompt: generatePresentationPrompt,
  useCaseRelevance: ['student', 'prezentace', 'akademicke_vystupy', 'obhajoby']
}; 