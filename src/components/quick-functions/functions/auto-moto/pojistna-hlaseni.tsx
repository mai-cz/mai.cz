import { QuickFunction, FormField, FormData } from '../../types';
import { Shield, Camera, AlertTriangle, FileText } from 'lucide-react';

const insuranceClaimsFields: FormField[] = [
  {
    id: 'accidentPhotos',
    label: 'Fotografie z místa nehody',
    type: 'file',
    required: false,
    multiple: true,
    accept: 'image/*',
    placeholder: 'Nahrajte fotografie z místa nehody',
    description: 'Fotografie vozidel, škod, místa nehody, SPZ a dokumentů',
    priority: 1
  },
  {
    id: 'accidentDate',
    label: 'Datum a čas nehody',
    type: 'text',
    required: true,
    placeholder: '2024-01-15 14:30',
    description: 'Přesný čas vzniku škodné události (formát: YYYY-MM-DD HH:MM)',
    priority: 2
  },
  {
    id: 'accidentLocation',
    label: 'Místo nehody',
    type: 'text',
    required: true,
    placeholder: 'Pražská 123, Brno nebo křižovatka ulic Svobody a Hlavní',
    description: 'Přesná adresa nebo popis místa (ulice, křižovatka, km silnice)',
    priority: 3
  },
  {
    id: 'accidentDescription',
    label: 'Popis průběhu nehody',
    type: 'textarea',
    required: true,
    placeholder: 'Jel jsem po hlavní silnici rychlostí 50 km/h, když najednou ze vedlejší ulice vycouvalo vozidlo...',
    description: 'Detailní popis toho, co se stalo (kdo, kde, jak, proč)',
    priority: 4
  },
  {
    id: 'vehicleInfo',
    label: 'Údaje o vašem vozidle',
    type: 'textarea',
    required: true,
    placeholder: 'Škoda Octavia, SPZ: 2B3 4567, VIN: TMBJK123456789012, rok 2020, pojištěno u Kooperativy',
    description: 'SPZ, VIN, značka, model, rok výroby, pojišťovna',
    priority: 5
  },
  {
    id: 'otherPartyInfo',
    label: 'Údaje o druhé straně',
    type: 'textarea',
    required: false,
    placeholder: 'Jméno řidiče, SPZ vozidla, pojišťovna, kontakt...',
    description: 'Informace o druhé straně nehody (pokud existuje)',
    priority: 6
  },
  {
    id: 'damageDescription',
    label: 'Popis škod',
    type: 'textarea',
    required: true,
    placeholder: 'Promáčklý levý přední blatník, rozbitý světlomet, škrábance na dveřích...',
    description: 'Detailní popis všech viditelných škod na vozidle',
    priority: 7
  },
  {
    id: 'witnesses',
    label: 'Svědkové nehody',
    type: 'textarea',
    required: false,
    placeholder: 'Jan Novák, tel: 777 123 456, bydliště: Brno...',
    description: 'Jména a kontakty na svědky (pokud jsou)',
    priority: 8
  },
  {
    id: 'policeInvolved',
    label: 'Policie na místě',
    type: 'select',
    required: true,
    options: [
      { label: '✅ Ano, byla přivolána policie', value: 'ano' },
      { label: '❌ Ne, policie nebyla přivolána', value: 'ne' },
      { label: '🚨 Ano, s protokolem', value: 'protokol' }
    ],
    placeholder: 'Byla přivolána policie?',
    priority: 9
  },
  {
    id: 'injuriesReported',
    label: 'Zranění osob',
    type: 'select',
    required: true,
    options: [
      { label: '✅ Žádná zranění', value: 'zadne' },
      { label: '🏥 Lehká zranění', value: 'lehka' },
      { label: '🚑 Těžká zranění', value: 'tezka' },
      { label: '⚠️ Nevím/nejisté', value: 'nevim' }
    ],
    placeholder: 'Došlo ke zranění osob?',
    priority: 10
  },
  {
    id: 'insuranceCompany',
    label: 'Vaše pojišťovna',
    type: 'select',
    required: true,
    options: [
      { label: 'Kooperativa', value: 'kooperativa' },
      { label: 'Česká pojišťovna', value: 'ceska_pojistovna' },
      { label: 'Generali', value: 'generali' },
      { label: 'Allianz', value: 'allianz' },
      { label: 'ČSOB Pojišťovna', value: 'csob' },
      { label: 'AXA', value: 'axa' },
      { label: 'Uniqa', value: 'uniqa' },
      { label: 'Direct', value: 'direct' },
      { label: 'Jiná pojišťovna', value: 'jina' }
    ],
    placeholder: 'Vyberte vaši pojišťovnu',
    priority: 11
  },
  {
    id: 'additionalInfo',
    label: 'Další důležité informace',
    type: 'textarea',
    required: false,
    placeholder: 'Počasí, viditelnost, stav vozovky, technický stav vozidla...',
    description: 'Jakékoliv další relevantní informace k nehodě',
    priority: 12
  }
];

const generateInsuranceClaimsPrompt = (data: FormData): string => {
  return `Vytvoř kompletní pojistnou dokumentaci pro dopravní nehodu s těmito údaji:

ZÁKLADNÍ ÚDAJE O NEHODĚ:
Datum a čas: ${data.accidentDate}
Místo nehody: ${data.accidentLocation}
Popis průběhu: ${data.accidentDescription}

VOZIDLA:
Vaše vozidlo: ${data.vehicleInfo}
${data.otherPartyInfo ? `Druhá strana: ${data.otherPartyInfo}` : ''}

ŠKODY A OKOLNOSTI:
Popis škod: ${data.damageDescription}
Policie: ${data.policeInvolved}
Zranění: ${data.injuriesReported}
Pojišťovna: ${data.insuranceCompany}
${data.witnesses ? `Svědkové: ${data.witnesses}` : ''}
${data.additionalInfo ? `Další info: ${data.additionalInfo}` : ''}

Požadavky na dokumentaci:
1. Vytvoř oficiální hlášení pojistné události
2. Vyplň euroformulář podle údajů
3. Sestavit seznam škod s odhadem nákladů
4. Napsat formální dopis pojišťovně
5. Zahrň všechny povinné údaje podle českých standardů
6. Použij správnou terminologii a formát
7. Strukturuj dokumenty pro snadné zpracování pojišťovnou

Výstup by měl obsahovat:
- Kompletní pojistné hlášení
- Euroformulář (záznam o dopravní nehodě)
- Seznam škod s předběžným odhadem
- Doprovodný dopis s žádostí o vyřízení

Styl: Formální, právně korektní, strukturovaný
Jazyk: Čeština
Délka: Každý dokument 200-400 slov`;
};

export const insuranceClaimsFunction: QuickFunction = {
  id: 'insurance-claims',
  title: 'Pojistná hlášení a dokumentace havárií',
  description: 'Vygeneruje kompletní pojistné hlášení, euroformulář a veškerou dokumentaci k dopravní nehodě podle požadavků pojišťoven',
  icon: <Shield className="w-4 h-4" />,
  image: '/pojistna-hlaseni.png',
  category: 'auto-moto',
  tier: 'high',
  badge: '🛡️ Pojištění',
  formFields: insuranceClaimsFields,
  generatePrompt: generateInsuranceClaimsPrompt,
  useCaseRelevance: ['pojistne_udalosti', 'dopravni_nehody', 'administrativa']
}; 