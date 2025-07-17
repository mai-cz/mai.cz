import { QuickFunction, FormField, FormData } from '../../types';
import { Shield } from 'lucide-react';

const insuranceClaimsFields: FormField[] = [
  {
    id: 'incidentType',
    label: 'Typ události',
    type: 'select',
    required: true,
    options: [
      { label: '🚗 Dopravní nehoda', value: 'nehoda' },
      { label: '🔨 Vandalizmus/poškození', value: 'vandalizmus' },
      { label: '🌪️ Přírodní živly (kroupy, vítr)', value: 'zivly' },
      { label: '🔥 Požár', value: 'pozar' },
      { label: '🦌 Srážka se zvěří', value: 'zver' },
      { label: '💎 Rozbití skla', value: 'sklo' },
      { label: '🚗 Krádež vozidla/součástek', value: 'kradez' }
    ],
    placeholder: 'Co se stalo?',
    priority: 1
  },
  {
    id: 'incidentDetails',
    label: 'Podrobný popis události',
    type: 'textarea',
    required: true,
    placeholder: 'Popište přesně co se stalo, kdy, kde, za jakých okolností...',
    description: 'Čím detailnější popis, tím lepší hlášení pro pojišťovnu',
    priority: 2
  },
  {
    id: 'vehicleInfo',
    label: 'Informace o vozidle',
    type: 'text',
    required: true,
    placeholder: 'Škoda Octavia, SPZ: 1A2 3456, VIN: TMBJF7NP...',
    description: 'Značka, model, SPZ, VIN (pokud máte)',
    priority: 3
  },
  {
    id: 'damageDescription',
    label: 'Popis poškození',
    type: 'textarea',
    required: true,
    placeholder: 'Poškozený přední nárazník, prasklé přední sklo vpravo, ohnutý kapot...',
    description: 'Detailně popište všechna viditelná poškození',
    priority: 4
  },
  {
    id: 'locationTime',
    label: 'Místo a čas události',
    type: 'text',
    required: true,
    placeholder: 'Praha 5, křižovatka Plzeňská x Radlická, 15.1.2024 14:30',
    description: 'Přesná adresa/lokalita a datum s časem',
    priority: 5
  },
  {
    id: 'witnesses',
    label: 'Svědci a účastníci',
    type: 'textarea',
    required: false,
    placeholder: 'Jan Novák, tel: 608 123 456, bydliště...',
    description: 'Kontakty na svědky a ostatní účastníky (pokud jsou)',
    priority: 6
  },
  {
    id: 'policeReport',
    label: 'Policie a úřady',
    type: 'select',
    required: true,
    options: [
      { label: '✅ Ano, policie na místě', value: 'ano' },
      { label: '❌ Ne, policie nebyla', value: 'ne' },
      { label: '📋 Pouze záznam na služebně', value: 'sluzebna' }
    ],
    description: 'Byla přivolána policie?',
    priority: 7
  },
  {
    id: 'otherInsurance',
    label: 'Ostatní pojištění',
    type: 'textarea',
    required: false,
    placeholder: 'Druhá strana: Allianz, číslo pojistky...',
    description: 'Informace o pojištění ostatních účastníků (pokud máte)',
    priority: 8
  },
  {
    id: 'urgency',
    label: 'Naléhavost',
    type: 'select',
    required: true,
    options: [
      { label: '🚨 Akutní - potřebuji okamžitě', value: 'akutni' },
      { label: '⚡ Rychlé - do 24 hodin', value: 'rychle' },
      { label: '📋 Standardní - do týdne', value: 'standardni' }
    ],
    description: 'Jak rychle potřebujete vyřídit?',
    priority: 9
  }
];

function generateInsuranceClaimsPrompt(data: FormData): string {
  return `Vytvoř PROFESIONÁLNÍ hlášení pojistné události pro pojišťovnu s těmito parametry:

**TYP UDÁLOSTI:** ${data.incidentType}
**NALÉHAVOST:** ${data.urgency}

**PODROBNOSTI UDÁLOSTI:**
${data.incidentDetails}

**VOZIDLO:**
${data.vehicleInfo}

**POŠKOZENÍ:**
${data.damageDescription}

**MÍSTO A ČAS:**
${data.locationTime}

**POLICIE:** ${data.policeReport}

${data.witnesses ? `**SVĚDCI/ÚČASTNÍCI:**
${data.witnesses}` : ''}

${data.otherInsurance ? `**OSTATNÍ POJIŠTĚNÍ:**
${data.otherInsurance}` : ''}

**TVŮJ ÚKOL:**
Vytvoř komplexní hlášení pojistné události, které bude:

1. **STRUKTUROVANÉ A PŘEHLEDNÉ**
   - Jasné členění podle kategorií
   - Logická posloupnost informací
   - Profesionální formát

2. **FAKTICKÉ A PŘESNÉ**
   - Pouze ověřené informace
   - Objektívní popis bez spekulací
   - Konkrétní data a časy

3. **KOMPLETNÍ A DETAILNÍ**
   - Všechny podstatné informace
   - Technický popis poškození
   - Kontext a okolnosti

4. **PRÁVNĚ KOREKTNÍ**
   - Správná terminologie
   - Požadované náležitosti
   - Odpovídající formát

**STRUKTURA HLÁŠENÍ:**
- Základní identifikace (číslo pojistky, vozidlo)
- Shrnutí události (co, kdy, kde)
- Detailní popis průběhu
- Výčet poškození
- Účastníci a svědci
- Úřední procedury
- Přílohy a dokumenty

**POŽADAVKY:**
- Jazyk: Čeština
- Styl: Formální úřední
- Délka: Podle složitosti události
- Zaměření: Rychlé vyřízení a správný nárok

Vytvořte text připravený k odeslání pojišťovně.`;
}

export const insuranceClaimsFunction: QuickFunction = {
  id: 'insurance-claims',
  title: 'Pojistné hlášení',
  description: 'Profesionální hlášení pojistné události pro rychlé vyřízení škody.',
  icon: <Shield className="w-4 h-4" />,
  image: '/pojistna-hlaseni.png',
  category: 'auto-moto',
  tier: 'high',
  badge: 'Pojištění',
  formFields: insuranceClaimsFields,
  generatePrompt: generateInsuranceClaimsPrompt,
  useCaseRelevance: ['pojistne_udalosti', 'nahrady_skod', 'auto_nehody']
}; 