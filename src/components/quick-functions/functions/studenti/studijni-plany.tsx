import { QuickFunction, FormField, FormData } from '../../types';
import { Calendar } from 'lucide-react';

const studyPlanFields: FormField[] = [
  {
    id: 'planType',
    label: 'Typ studijního plánu',
    type: 'select',
    required: true,
    options: [
      { label: 'Příprava na zkoušku', value: 'priprava_zkouska' },
      { label: 'Semestrální plán', value: 'semestralny_plan' },
      { label: 'Týdenní rozvrh studia', value: 'tydenni_rozvrh' },
      { label: 'Intenzivní kurz', value: 'intenzivni_kurz' },
      { label: 'Dlouhodobý projekt', value: 'dlouhodoby_projekt' },
      { label: 'Příprava na maturitu', value: 'maturita' },
      { label: 'Plán na prázdniny', value: 'prazdninovy_plan' }
    ],
    placeholder: 'Účel studijního plánu'
  },
  {
    id: 'timeFrame',
    label: 'Časový rámec',
    type: 'select',
    required: true,
    options: [
      { label: '1-2 týdny', value: '1_2_tydny' },
      { label: '1 měsíc', value: '1_mesic' },
      { label: '2-3 měsíce', value: '2_3_mesice' },
      { label: 'Celý semestr', value: 'semestr' },
      { label: 'Celý akademický rok', value: 'rok' },
      { label: 'Více než rok', value: 'vice_roku' }
    ],
    placeholder: 'Na jak dlouho plánujete'
  },
  {
    id: 'subjects',
    label: 'Předměty/Oblasti studia',
    type: 'textarea',
    required: true,
    placeholder: 'Matematika, Fyzika, Chemie, Angličtina...',
    description: 'Všechny předměty nebo oblasti, které chcete studovat'
  },
  {
    id: 'currentLevel',
    label: 'Aktuální úroveň',
    type: 'select',
    required: true,
    options: [
      { label: 'Začátečník', value: 'zacatecnik' },
      { label: 'Mírně pokročilý', value: 'mirne_pokrocily' },
      { label: 'Středně pokročilý', value: 'stredne_pokrocily' },
      { label: 'Pokročilý', value: 'pokrocily' },
      { label: 'Expert (opakování)', value: 'expert' }
    ],
    placeholder: 'Vaše současná znalost předmětu'
  },
  {
    id: 'goals',
    label: 'Studijní cíle',
    type: 'textarea',
    required: true,
    placeholder: 'Složit zkoušku s výborným, naučit se konverzaci v angličtině...',
    description: 'Co chcete dosáhnout'
  },
  {
    id: 'availableTime',
    label: 'Dostupný čas denně',
    type: 'select',
    required: true,
    options: [
      { label: '30 minut - 1 hodina', value: '30_60_min' },
      { label: '1-2 hodiny', value: '1_2_hodiny' },
      { label: '2-4 hodiny', value: '2_4_hodiny' },
      { label: '4-6 hodin', value: '4_6_hodin' },
      { label: 'Více než 6 hodin', value: 'vice_6_hodin' },
      { label: 'Nepravidelně', value: 'nepravidelne' }
    ],
    placeholder: 'Kolik času můžete denně studovat'
  },
  {
    id: 'studyStyle',
    label: 'Preferovaný styl učení',
    type: 'select',
    required: true,
    options: [
      { label: 'Čtení a poznámky', value: 'cteni_poznamky' },
      { label: 'Vizuální učení', value: 'vizualni' },
      { label: 'Aktivní procvičování', value: 'aktivni_procvicovani' },
      { label: 'Skupinové studium', value: 'skupinove' },
      { label: 'Online kurzy/videa', value: 'online_kurzy' },
      { label: 'Kombinace metod', value: 'kombinace' }
    ],
    placeholder: 'Jak se nejlépe učíte'
  },
  {
    id: 'priorities',
    label: 'Priority předmětů',
    type: 'textarea',
    required: true,
    placeholder: 'Vysoká: Matematika (zkouška za 3 týdny), Střední: Angličtina...',
    description: 'Seřaďte předměty podle důležitosti'
  },
  {
    id: 'challenges',
    label: 'Výzvy a obtíže',
    type: 'textarea',
    required: false,
    placeholder: 'Problémy s koncentrací, složité téma, nedostatek materiálů...',
    description: 'Co vám dělá problém při studiu'
  },
  {
    id: 'resources',
    label: 'Dostupné zdroje',
    type: 'textarea',
    required: false,
    placeholder: 'Učebnice, online kurzy, aplikace, tutor...',
    description: 'Materiály a pomůcky, které máte k dispozici'
  },
  {
    id: 'schedule',
    label: 'Časový rozvrh',
    type: 'textarea',
    required: true,
    placeholder: 'Ráno 8-10: škola, odpoledne 14-16: volno, večer 18-20: studium...',
    description: 'Váš typický denní/týdenní rozvrh'
  },
  {
    id: 'motivation',
    label: 'Motivační faktory',
    type: 'textarea',
    required: false,
    placeholder: 'Dostat se na vysokou školu, získat lepší práci, osobní rozvoj...',
    description: 'Co vás motivuje ke studiu'
  },
  {
    id: 'trackingMethod',
    label: 'Sledování pokroku',
    type: 'select',
    required: false,
    options: [
      { label: 'Denní checklist', value: 'denni_checklist' },
      { label: 'Týdenní hodnocení', value: 'tydenni_hodnoceni' },
      { label: 'Testování znalostí', value: 'testovani' },
      { label: 'Měření času', value: 'mereni_casu' },
      { label: 'Kombinace metod', value: 'kombinace_metod' }
    ],
    placeholder: 'Jak chcete sledovat pokrok'
  }
];

function generateStudyPlanPrompt(data: FormData): string {
  return `Vytvoř detailní studijní plán s těmito parametry:

TYP A ROZSAH PLÁNU:
- Typ plánu: ${data.planType}
- Časový rámec: ${data.timeFrame}
- Aktuální úroveň: ${data.currentLevel}
- Styl učení: ${data.studyStyle}

PŘEDMĚTY A CÍLE:
PŘEDMĚTY: ${data.subjects}

STUDIJNÍ CÍLE:
${data.goals}

PRIORITY PŘEDMĚTŮ:
${data.priorities}

ČASOVÉ MOŽNOSTI:
- Dostupný čas denně: ${data.availableTime}

ROZVRH:
${data.schedule}

${data.challenges ? `VÝZVY A OBTÍŽE:
${data.challenges}` : ''}

${data.resources ? `DOSTUPNÉ ZDROJE:
${data.resources}` : ''}

${data.motivation ? `MOTIVAČNÍ FAKTORY:
${data.motivation}` : ''}

${data.trackingMethod ? `SLEDOVÁNÍ POKROKU: ${data.trackingMethod}` : ''}

Požadavky na studijní plán:
1. Vytvoř realistický a dosažitelný plán
2. Rozděl cíle na menší milníky
3. Alokuj čas podle priorit předmětů
4. Zahrň různé metody učení
5. Naplánuj pravidelné přestávky
6. Vyváženě rozděl látku v čase
7. Zabuduj opakování a procvičování
8. Zohledni osobní rozvrh a preference
9. Navrhni systém sledování pokroku
10. Připrav záložní plány pro komplikace

Struktura studijního plánu:
1. Přehled cílů a milníků
2. Týdenní rozdelení času podle předmětů
3. Denní rozvrh studia
4. Metody učení pro každý předmět
5. Harmonogram opakování
6. Kontrolní body a hodnocení
7. Motivační strategie
8. Řešení častých problémů

Principy efektivního studia:
- Spaced repetition: Opakování v intervalech
- Active recall: Aktivní vybavování
- Pomodoro technika: 25min práce + 5min pauza
- Feynmanův princip: Vysvětlit jednoduše
- Interlacing: Střídání různých témat
- Elaborativní dotazování: Ptát se "proč?"

Časové alokace podle důležitosti:
- Vysoká priorita: 40-50% času
- Střední priorita: 30-35% času
- Nízká priorita: 15-20% času
- Opakování: 10-15% času

Doporučená struktura studijní sessions:
- Warm-up (5 min): Opakování z předchozí session
- Hlavní část (20-45 min): Nová látka
- Procvičování (10-20 min): Aplikace znalostí
- Cool-down (5 min): Shrnutí a poznámky

Tracking a motivace:
- Denní cíle a jejich plnění
- Týdenní hodnocení pokroku
- Odměny za dosažené milníky
- Analýza problémů a úpravy plánu

Výstup: Konkrétní, akčně orientovaný studijní plán
Délka: Podle rozsahu a typu plánu
Styl: Praktický, strukturovaný, motivující
Jazyk: Čeština`;
}

export const studyPlanFunction: QuickFunction = {
  id: 'study-plan',
  title: 'Studijní plány',
  description: 'Detailní plánování studia s time managementem a sledováním pokroku',
  icon: <Calendar className="w-4 h-4" />,
  category: 'studenti',
  tier: 'medium',
  badge: '📚 Plánování',
  formFields: studyPlanFields,
  generatePrompt: generateStudyPlanPrompt,
  useCaseRelevance: ['student', 'time_management', 'studijni_plany', 'organizace_studia']
}; 