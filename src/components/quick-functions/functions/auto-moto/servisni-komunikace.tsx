import { QuickFunction, FormField, FormData } from '../../types';
import { Wrench } from 'lucide-react';

const serviceCommunicationFields: FormField[] = [
  {
    id: 'communicationType',
    label: 'Typ komunikace',
    type: 'select',
    required: true,
    options: [
      { label: 'Přijetí vozidla do servisu', value: 'prijeti_vozidla' },
      { label: 'Informace o průběhu opravy', value: 'prubeh_opravy' },
      { label: 'Neočekávané závady', value: 'neocekavane_zavady' },
      { label: 'Hotová oprava - vyzvednutí', value: 'hotova_oprava' },
      { label: 'Reklamace/stížnost', value: 'reklamace' },
      { label: 'Preventivní servis/STK', value: 'preventivni_servis' }
    ],
    placeholder: 'Účel komunikace se zákazníkem'
  },
  {
    id: 'vehicleInfo',
    label: 'Informace o vozidle',
    type: 'text',
    required: true,
    placeholder: 'BMW 320d, 2019, SPZ: 1A2 3456, VIN: WBA...',
    description: 'Identifikační údaje vozidla'
  },
  {
    id: 'customerInfo',
    label: 'Informace o zákazníkovi',
    type: 'text',
    required: true,
    placeholder: 'Pan Novák, stálý zákazník, firemní vozidlo...',
    description: 'Typ zákazníka a jeho vztah k servisu'
  },
  {
    id: 'serviceDetails',
    label: 'Detaily servisu/opravy',
    type: 'textarea',
    required: true,
    placeholder: 'Výměna oleje, kontrola brzd, diagnostika motoru...',
    description: 'Co se provádí nebo bylo provedeno'
  },
  {
    id: 'issueDescription',
    label: 'Popis problému/závady',
    type: 'textarea',
    required: false,
    placeholder: 'Zákazník hlásí: podivný zvuk z motoru, chvění volantu...',
    description: 'Původní problém nebo nově objevené závady'
  },
  {
    id: 'costInformation',
    label: 'Cenové informace',
    type: 'textarea',
    required: true,
    placeholder: 'Celkem: 8 500 Kč (práce: 3 500 Kč, díly: 5 000 Kč)',
    description: 'Rozpis nákladů na opravu'
  },
  {
    id: 'timeframe',
    label: 'Časový rámec',
    type: 'text',
    required: true,
    placeholder: 'Hotovo dnes do 17:00, nebo pozítří ráno...',
    description: 'Kdy bude oprava dokončena'
  },
  {
    id: 'urgency',
    label: 'Naléhavost',
    type: 'select',
    required: false,
    options: [
      { label: 'Standardní servis', value: 'standardni' },
      { label: 'Urgentní oprava', value: 'urgentni' },
      { label: 'Kritická závada', value: 'kriticka' },
      { label: 'Preventivní údržba', value: 'preventivni' }
    ],
    placeholder: 'Jak urgentní je situace'
  },
  {
    id: 'additionalServices',
    label: 'Doporučené další služby',
    type: 'textarea',
    required: false,
    placeholder: 'Doporučujeme výměnu brzd.kapaliny, STK do 3 měsíců...',
    description: 'Co další by zákazník měl zvážit'
  },
  {
    id: 'warranty',
    label: 'Záruka a garance',
    type: 'text',
    required: false,
    placeholder: '24 měsíců na díly, 12 měsíců na práci...',
    description: 'Záruční podmínky na opravu'
  },
  {
    id: 'communicationStyle',
    label: 'Styl komunikace',
    type: 'select',
    required: true,
    options: [
      { label: 'Technický - pro znalce', value: 'technicky' },
      { label: 'Laický - pro běžné zákazníky', value: 'laicky' },
      { label: 'Formální - firemní klienti', value: 'formalni' },
      { label: 'Přátelský - stálí zákazníci', value: 'pratelsky' }
    ],
    placeholder: 'Jak komunikovat se zákazníkem'
  },
  {
    id: 'nextSteps',
    label: 'Další kroky',
    type: 'textarea',
    required: true,
    placeholder: 'Zavolejte pro potvrzení, přijďte k vyzvednutí, objednejte si další servis...',
    description: 'Co má zákazník udělat dále'
  }
];

function generateServiceCommunicationPrompt(data: FormData): string {
  return `Vytvoř profesionální servisní komunikaci s těmito parametry:

TYP A KONTEXT:
- Typ komunikace: ${data.communicationType}
- Styl komunikace: ${data.communicationStyle}

VOZIDLO A ZÁKAZNÍK:
- Vozidlo: ${data.vehicleInfo}
- Zákazník: ${data.customerInfo}

SERVISNÍ INFORMACE:
${data.serviceDetails}

${data.issueDescription ? `POPIS PROBLÉMU:
${data.issueDescription}` : ''}

CENOVÉ INFORMACE:
${data.costInformation}

ČASOVÝ RÁMEC:
${data.timeframe}

${data.urgency ? `NALÉHAVOST: ${data.urgency}` : ''}

${data.additionalServices ? `DOPORUČENÉ SLUŽBY:
${data.additionalServices}` : ''}

${data.warranty ? `ZÁRUKA: ${data.warranty}` : ''}

DALŠÍ KROKY:
${data.nextSteps}

Požadavky na komunikaci:
1. Začni vhodným oslovením zákazníka
2. Jasně komunikuj stav vozidla a opravy
3. Buď transparentní ohledně nákladů
4. Vysvětli technické záležitosti srozumitelně
5. Uveď jasný časový rámec
6. Zdůrazni kvalitu a odbornost servisu
7. Navrhni konkrétní další kroky
8. Zahrň kontaktní informace
9. Vytvoř profesionální ale lidský dojem
10. Motivuj k dalšímu využívání služeb

Struktura komunikace:
- Úvodní oslovení a identifikace vozidla
- Shrnutí provedených/plánovaných prací
- Vysvětlení nalezených problémů
- Cenové informace a zdůvodnění
- Časový harmonogram
- Doporučení a preventivní rada
- Praktické informace (vyzvednutí, platba)
- Kontakt a dostupnost

Tón komunikace:
- Přizpůsobený typu zákazníka
- Odborný ale srozumitelný
- Důvěryhodný a transparentní
- Orientovaný na zákazníka

Formát podle typu:
- E-mail: Strukturovaný s předmětem
- SMS: Stručný s klíčovými informacemi
- Telefonní hovor: Scénář rozhovoru
- Osobní: Vysvětlení při předání

Délka: 150-300 slov
Styl: ${data.communicationStyle}
Jazyk: Čeština`;
}

export const serviceCommunicationFunction: QuickFunction = {
  id: 'service-communication',
  title: 'Servisní komunikace',
  description: 'Profesionální komunikace autoservisu se zákazníky pro různé servisní situace',
  icon: <Wrench className="w-4 h-4" />,
  category: 'auto-moto',
  tier: 'medium',
  badge: '🔧 Autoservis',
  formFields: serviceCommunicationFields,
  generatePrompt: generateServiceCommunicationPrompt,
  useCaseRelevance: ['autoservis', 'zakaznicka_komunikace', 'technicka_podpora']
}; 