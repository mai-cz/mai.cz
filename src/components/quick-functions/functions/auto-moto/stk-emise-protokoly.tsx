import { QuickFunction, FormField, FormData } from '../../types';
import { Shield, CheckCircle, AlertTriangle, Clipboard } from 'lucide-react';

const safetyInspectionsFields: FormField[] = [
  {
    id: 'vehicleInfo',
    label: 'Údaje o vozidle',
    type: 'textarea',
    required: true,
    placeholder: 'Škoda Octavia III, SPZ: 2B3 4567, VIN: TMBJK123456789012, rok výroby 2018, motor 1.6 TDI 85kW',
    description: 'Kompletní identifikace vozidla',
    priority: 1
  },
  {
    id: 'inspectionType',
    label: 'Typ kontroly',
    type: 'select',
    required: true,
    options: [
      { label: '🔍 Příprava na STK', value: 'priprava_stk' },
      { label: '🌿 Příprava na emisní kontrolu', value: 'priprava_emise' },
      { label: '🔧 Předprodejní kontrola', value: 'predprodejni' },
      { label: '🛡️ Bezpečnostní prohlídka', value: 'bezpecnostni' },
      { label: '📋 Kontrola před výkupem', value: 'pred_vykupem' },
      { label: '🏁 Kontrola po opravě', value: 'po_oprave' }
    ],
    placeholder: 'Vyberte typ kontroly',
    priority: 2
  },
  {
    id: 'mileage',
    label: 'Stav tachometru',
    type: 'number',
    required: true,
    placeholder: '125000',
    description: 'Aktuální stav kilometrů',
    priority: 3
  },
  {
    id: 'lastInspection',
    label: 'Poslední STK/emise',
    type: 'text',
    required: false,
    placeholder: '2023-08-15',
    description: 'Datum poslední technické nebo emisní kontroly',
    priority: 4
  },
  {
    id: 'brakeSystem',
    label: 'Brzdový systém',
    type: 'select',
    required: true,
    options: [
      { label: '✅ V pořádku', value: 'ok' },
      { label: '⚠️ Drobné nedostatky', value: 'minor' },
      { label: '❌ Závažné nedostatky', value: 'major' },
      { label: '🔧 Vyžaduje opravu', value: 'repair' }
    ],
    placeholder: 'Stav brzdového systému',
    priority: 5
  },
  {
    id: 'lighting',
    label: 'Světelná technika',
    type: 'select',
    required: true,
    options: [
      { label: '✅ V pořádku', value: 'ok' },
      { label: '⚠️ Drobné nedostatky', value: 'minor' },
      { label: '❌ Závažné nedostatky', value: 'major' },
      { label: '🔧 Vyžaduje opravu', value: 'repair' }
    ],
    placeholder: 'Stav světel a signalizace',
    priority: 6
  },
  {
    id: 'tires',
    label: 'Pneumatiky a kola',
    type: 'select',
    required: true,
    options: [
      { label: '✅ V pořádku', value: 'ok' },
      { label: '⚠️ Drobné nedostatky', value: 'minor' },
      { label: '❌ Závažné nedostatky', value: 'major' },
      { label: '🔧 Vyžaduje opravu', value: 'repair' }
    ],
    placeholder: 'Stav pneumatik a kol',
    priority: 7
  },
  {
    id: 'steering',
    label: 'Řízení a zavěšení',
    type: 'select',
    required: true,
    options: [
      { label: '✅ V pořádku', value: 'ok' },
      { label: '⚠️ Drobné nedostatky', value: 'minor' },
      { label: '❌ Závažné nedostatky', value: 'major' },
      { label: '🔧 Vyžaduje opravu', value: 'repair' }
    ],
    placeholder: 'Stav řízení a odpružení',
    priority: 8
  },
  {
    id: 'engine',
    label: 'Motor a výfukový systém',
    type: 'select',
    required: true,
    options: [
      { label: '✅ V pořádku', value: 'ok' },
      { label: '⚠️ Drobné nedostatky', value: 'minor' },
      { label: '❌ Závažné nedostatky', value: 'major' },
      { label: '🔧 Vyžaduje opravu', value: 'repair' }
    ],
    placeholder: 'Stav motoru a výfuku',
    priority: 9
  },
  {
    id: 'bodywork',
    label: 'Karoserie a skla',
    type: 'select',
    required: true,
    options: [
      { label: '✅ V pořádku', value: 'ok' },
      { label: '⚠️ Drobné nedostatky', value: 'minor' },
      { label: '❌ Závažné nedostatky', value: 'major' },
      { label: '🔧 Vyžaduje opravu', value: 'repair' }
    ],
    placeholder: 'Stav karoserie a skel',
    priority: 10
  },
  {
    id: 'emissions',
    label: 'Emisní hodnoty',
    type: 'textarea',
    required: false,
    placeholder: 'CO: 0.15%, HC: 85 ppm, NOx: 150 ppm, kouřivost: 0.8 m-1',
    description: 'Naměřené emisní hodnoty (pokud známé)',
    priority: 11
  },
  {
    id: 'defectsFound',
    label: 'Zjištěné závady',
    type: 'textarea',
    required: false,
    placeholder: 'Opotřebené přední brzdové destičky, prasklý pravý přední světlomet, vůle v čepu řízení...',
    description: 'Detailní popis všech nalezených závad',
    priority: 12
  },
  {
    id: 'repairsNeeded',
    label: 'Potřebné opravy před STK',
    type: 'textarea',
    required: false,
    placeholder: 'Výměna brzdových destiček, oprava světlometu, seřízení geometrie...',
    description: 'Seznam oprav nutných k úspěšnému absolvování STK',
    priority: 13
  },
  {
    id: 'estimatedCost',
    label: 'Odhadované náklady oprav',
    type: 'number',
    required: false,
    placeholder: '8500',
    description: 'Přibližná cena nutných oprav v Kč',
    priority: 14
  },
  {
    id: 'inspectorName',
    label: 'Jméno kontrolora',
    type: 'text',
    required: true,
    placeholder: 'Ing. Pavel Novák',
    description: 'Technik který kontrolu prováděl',
    priority: 15
  }
];

const generateSafetyInspectionsPrompt = (data: FormData): string => {
  return `Vytvoř profesionální protokol technické kontroly/STK přípravy s těmito údaji:

VOZIDLO:
${data.vehicleInfo}
Stav tachometru: ${data.mileage} km
${data.lastInspection ? `Poslední kontrola: ${data.lastInspection}` : ''}

TYP KONTROLY: ${data.inspectionType}
KONTROLOR: ${data.inspectorName}

VÝSLEDKY KONTROLY:
• Brzdový systém: ${data.brakeSystem}
• Světelná technika: ${data.lighting}
• Pneumatiky a kola: ${data.tires}
• Řízení a zavěšení: ${data.steering}
• Motor a výfuk: ${data.engine}
• Karoserie a skla: ${data.bodywork}

${data.emissions ? `EMISNÍ HODNOTY:
${data.emissions}` : ''}

${data.defectsFound ? `ZJIŠTĚNÉ ZÁVADY:
${data.defectsFound}` : ''}

${data.repairsNeeded ? `POTŘEBNÉ OPRAVY:
${data.repairsNeeded}
Odhadované náklady: ${data.estimatedCost ? `${data.estimatedCost} Kč` : 'neuvedeno'}` : ''}

Požadavky na protokol:
1. Vytvoř kompletní protokol technické kontroly
2. Vyhodnoť pravděpodobnost úspěšného absolvování STK
3. Priprav seznam prioritních oprav
4. Uveď doporučení pro majitele vozidla
5. Specifikuj lhůty a termíny
6. Zahrň právní konsekvence při nedodržení
7. Připrav plán postupných oprav

Výstup by měl obsahovat:
- Protokol o provedené kontrole
- Hodnocení stavu vozidla
- Seznam nutných oprav s prioritami
- Časový harmonogram oprav
- Doporučení pro údržbu
- Právní upozornění

Styl: Technicky přesný, jasný, odpovědný
Jazyk: Čeština
Délka: 350-500 slov`;
};

export const safetyInspectionsFunction: QuickFunction = {
  id: 'safety-inspections',
  title: 'STK/emisní kontroly a bezpečnostní protokoly',
  description: 'Generuje protokoly technických kontrol, přípravy na STK/emise a bezpečnostní prohlídky vozidel',
  icon: <Shield className="w-4 h-4" />,
  image: '/stk-emise.png',
  category: 'auto-moto',
  tier: 'high',
  badge: '🔍 STK',
  formFields: safetyInspectionsFields,
  generatePrompt: generateSafetyInspectionsPrompt,
  useCaseRelevance: ['stk_kontroly', 'technicke_prohlidky', 'bezpecnost']
}; 