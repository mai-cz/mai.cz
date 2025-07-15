import { QuickFunction, FormField, FormData } from '../../types';
import { Settings } from 'lucide-react';

const technicalDescriptionFields: FormField[] = [
  {
    id: 'descriptionType',
    label: 'Typ popisu',
    type: 'select',
    required: true,
    options: [
      { label: 'Kompletní technická specifikace', value: 'kompletni_spec' },
      { label: 'Popis pro pojišťovnu', value: 'pojistovna' },
      { label: 'Expertní posudek', value: 'expertni_posudek' },
      { label: 'Popis pro dražbu', value: 'drazba' },
      { label: 'Katalogový popis', value: 'katalogovy' }
    ],
    placeholder: 'Účel technického popisu'
  },
  {
    id: 'vehicleData',
    label: 'Základní údaje o vozidle',
    type: 'textarea',
    required: true,
    placeholder: 'VIN: WDB9634..., BMW 320d xDrive, 2020, 2.0 TDI, 140 kW...',
    description: 'VIN, značka, model, rok výroby, motor, výkon'
  },
  {
    id: 'engineSpecs',
    label: 'Technické parametry motoru',
    type: 'textarea',
    required: true,
    placeholder: 'Zdvihový objem: 1995 cm³, počet válců: 4, turbo, common rail...',
    description: 'Objem, počet válců, technologie, výkon, točivý moment'
  },
  {
    id: 'transmissionSpecs',
    label: 'Převodovka a pohon',
    type: 'textarea',
    required: true,
    placeholder: '8-st. automat ZF, pohon všech kol xDrive, diferenciál...',
    description: 'Typ převodovky, počet rychlostí, pohon, diferenciály'
  },
  {
    id: 'chassisSpecs',
    label: 'Podvozek a brzdy',
    type: 'textarea',
    required: true,
    placeholder: 'Přední: MacPherson, zadní: víceprvkové, brzdy: kotoučové, ABS...',
    description: 'Zavěšení, brzdy, elektronické systémy'
  },
  {
    id: 'bodySpecs',
    label: 'Karoserie a rozměry',
    type: 'textarea',
    required: true,
    placeholder: 'Sedan 4-dveře, délka: 4633mm, šířka: 1811mm, výška: 1429mm...',
    description: 'Typ karoserie, rozměry, hmotnost, zavazadlový prostor'
  },
  {
    id: 'equipmentSpecs',
    label: 'Výbava a elektronika',
    type: 'textarea',
    required: true,
    placeholder: 'Business navigace, xenony, M paket, aktivní cruise control...',
    description: 'Seznamy výbavy, elektronických systémů a bezpečnostních prvků'
  },
  {
    id: 'conditionAssessment',
    label: 'Hodnocení stavu',
    type: 'textarea',
    required: true,
    placeholder: 'Lak: velmi dobrý stav, interiér: opotřebení řidiče sedadla...',
    description: 'Detailní popis stavu všech komponentů'
  },
  {
    id: 'maintenanceHistory',
    label: 'Servisní historie',
    type: 'textarea',
    required: false,
    placeholder: 'Servis BMW od nového, naposledy 5/2023, 87 000 km...',
    description: 'Historie údržby a servisu'
  },
  {
    id: 'modifications',
    label: 'Úpravy a modifikace',
    type: 'textarea',
    required: false,
    placeholder: 'Sportovní výfuk Akrapovič, snížené pružiny H&R...',
    description: 'Všechny úpravy od originálního stavu'
  },
  {
    id: 'targetAudience',
    label: 'Cílová skupina popisu',
    type: 'select',
    required: true,
    options: [
      { label: 'Technický laik', value: 'laik' },
      { label: 'Automobilový nadšenec', value: 'nadsenci' },
      { label: 'Servisní technik', value: 'technik' },
      { label: 'Pojišťovací expert', value: 'pojistnik' },
      { label: 'Znalec/Soudní expert', value: 'znalec' }
    ],
    placeholder: 'Pro koho je popis určen'
  }
];

function generateTechnicalDescriptionPrompt(data: FormData): string {
  return `Vytvoř odborný technický popis vozidla s těmito parametry:

TYP A ÚČEL POPISU:
- Typ popisu: ${data.descriptionType}
- Cílová skupina: ${data.targetAudience}

ZÁKLADNÍ ÚDAJE O VOZIDLE:
${data.vehicleData}

TECHNICKÉ SPECIFIKACE:

MOTOR:
${data.engineSpecs}

PŘEVODOVKA A POHON:
${data.transmissionSpecs}

PODVOZEK A BRZDY:
${data.chassisSpecs}

KAROSERIE A ROZMĚRY:
${data.bodySpecs}

VÝBAVA A ELEKTRONIKA:
${data.equipmentSpecs}

HODNOCENÍ STAVU:
${data.conditionAssessment}

${data.maintenanceHistory ? `SERVISNÍ HISTORIE:
${data.maintenanceHistory}` : ''}

${data.modifications ? `ÚPRAVY A MODIFIKACE:
${data.modifications}` : ''}

Požadavky na technický popis:
1. Použij přesnou technickou terminologii
2. Strukturuj informace logicky po oblastech
3. Uveď konkrétní hodnoty a parametry
4. Dodržuj profesionální úroveň popisu
5. Přizpůsob detailnost cílové skupině
6. Zahrň relevantní bezpečnostní a ekologické normy
7. Zmíň významné technické inovace
8. Objektivně zhodnoť stav a opotřebení
9. Použij standardní označení a zkratky
10. Zahrň informace o homologaci a certifikaci

Struktura popisu:
- Identifikační údaje vozidla
- Motorové ústrojí
- Převodovka a hnací systém
- Podvozek a ovládání
- Karoserie a pasivní bezpečnost
- Aktivní bezpečnostní systémy
- Komfortní a multimediální výbava
- Celkové hodnocení stavu
- Servisní doporučení (pokud relevantní)

Délka: 400-600 slov
Styl: Odborný, přesný, faktický
Jazyk: Čeština s odbornou terminologií`;
}

export const technicalDescriptionFunction: QuickFunction = {
  id: 'technical-description',
  title: 'Technické popisy',
  description: 'Odborné technické popisy vozidel pro pojišťovny, znalce a autobazary',
  icon: <Settings className="w-4 h-4" />,
  category: 'auto-moto',
  tier: 'high',
  badge: 'Technika',
  formFields: technicalDescriptionFields,
  generatePrompt: generateTechnicalDescriptionPrompt,
  useCaseRelevance: ['technicka_dokumentace', 'pojistne_udalosti', 'auto_expert']
}; 