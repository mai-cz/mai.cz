import { QuickFunction, FormField, FormData } from '../../types';
import { FileCheck, Camera, AlertCircle, Clock } from 'lucide-react';

const warrantyDocsFields: FormField[] = [
  {
    id: 'warrantyPhotos',
    label: 'Fotografie k záruce/reklamaci',
    type: 'file',
    required: false,
    multiple: true,
    accept: 'image/*',
    placeholder: 'Nahrajte fotografie závady nebo stavu věci',
    description: 'Fotodokumentace pro záruční list nebo reklamaci',
    priority: 1
  },
  {
    id: 'documentType',
    label: 'Typ dokumentu',
    type: 'select',
    required: true,
    options: [
      { label: '📜 Záruční list na vozidlo', value: 'zaruka_vozidlo' },
      { label: '🔧 Záruční list na služby/opravy', value: 'zaruka_sluzby' },
      { label: '🔩 Záruční list na náhradní díly', value: 'zaruka_dily' },
      { label: '⚠️ Reklamace závady', value: 'reklamace_zavada' },
      { label: '📞 Odpověď na reklamaci', value: 'odpoved_reklamace' },
      { label: '📋 Protokol o reklamaci', value: 'protokol_reklamace' }
    ],
    placeholder: 'Vyberte typ dokumentu',
    priority: 2
  },
  {
    id: 'vehicleInfo',
    label: 'Identifikace vozidla/předmětu',
    type: 'textarea',
    required: true,
    placeholder: 'Škoda Fabia III, SPZ: 1A2 3456, VIN: TMBJL123456789012, motor 1.0 TSI, rok 2020',
    description: 'Detailní identifikace vozidla nebo předmětu záruky/reklamace',
    priority: 3
  },
  {
    id: 'customerInfo',
    label: 'Údaje o kupujícím/zákazníkovi',
    type: 'textarea',
    required: true,
    placeholder: 'Jméno: Marie Svobodová, Adresa: Hlavní 123, Brno 602 00, Tel: 777 123 456',
    description: 'Kompletní kontaktní údaje zákazníka',
    priority: 4
  },
  {
    id: 'sellerInfo',
    label: 'Údaje o prodejci/servisu',
    type: 'textarea',
    required: true,
    placeholder: 'Autoservis Novák s.r.o., Průmyslová 456, Praha 100 00, IČ: 12345678',
    description: 'Identifikace prodejce nebo servisní firmy',
    priority: 5
  },
  {
    id: 'purchaseDate',
    label: 'Datum prodeje/služby',
    type: 'text',
    required: true,
    placeholder: '2024-01-15',
    description: 'Datum kdy byl předmět prodán nebo služba poskytnuta',
    priority: 6
  },
  {
    id: 'warrantyPeriod',
    label: 'Doba záruky',
    type: 'select',
    required: true,
    options: [
      { label: '3 měsíce', value: '3m' },
      { label: '6 měsíců', value: '6m' },
      { label: '12 měsíců', value: '12m' },
      { label: '24 měsíců', value: '24m' },
      { label: '36 měsíců', value: '36m' },
      { label: '5 let', value: '5y' },
      { label: '10 000 km', value: '10k' },
      { label: '20 000 km', value: '20k' },
      { label: '50 000 km', value: '50k' },
      { label: 'Jiná doba', value: 'jina' }
    ],
    placeholder: 'Vyberte dobu záruky',
    priority: 7
  },
  {
    id: 'faultDescription',
    label: 'Popis závady/reklamace',
    type: 'textarea',
    required: false,
    placeholder: 'Motor kouří při studeném startu, přerušované zapálení, hluk z převodovky...',
    description: 'Detailní popis závady (pouze pro reklamace)',
    priority: 8
  },
  {
    id: 'faultOccurrence',
    label: 'Kdy se závada projevila',
    type: 'text',
    required: false,
    placeholder: '2024-03-10 nebo po 500 km',
    description: 'Datum nebo podmínky kdy se závada začala projevovat',
    priority: 9
  },
  {
    id: 'warrantyScope',
    label: 'Rozsah záruky',
    type: 'textarea',
    required: true,
    placeholder: 'Záruka se vztahuje na materiálové a výrobní vady, nezahrnuje opotřebení...',
    description: 'Na co se záruka vztahuje a co nezahrnuje',
    priority: 10
  },
  {
    id: 'repairHistory',
    label: 'Historie oprav',
    type: 'textarea',
    required: false,
    placeholder: '15.2.2024 - výměna oleje, 20.3.2024 - oprava brzd...',
    description: 'Přehled provedených oprav a servisních zásahů',
    priority: 11
  },
  {
    id: 'requestedSolution',
    label: 'Požadované řešení',
    type: 'select',
    required: false,
    options: [
      { label: '🔧 Bezplatná oprava', value: 'oprava' },
      { label: '🔄 Výměna za nový díl/vozidlo', value: 'vymena' },
      { label: '💰 Vrácení peněz', value: 'vraceni' },
      { label: '📊 Prohlídka a posouzení', value: 'prohlidka' },
      { label: '💬 Jednání o řešení', value: 'jednani' }
    ],
    placeholder: 'Jak chcete reklamaci vyřešit?',
    priority: 12
  },
  {
    id: 'additionalTerms',
    label: 'Dodatečné podmínky',
    type: 'textarea',
    required: false,
    placeholder: 'Speciální podmínky, omezení, pokyny pro užívání...',
    description: 'Jakékoliv další podmínky týkající se záruky',
    priority: 13
  }
];

const generateWarrantyDocsPrompt = (data: FormData): string => {
  return `Vytvoř profesionální záruční/reklamační dokumentaci s těmito údaji:

TYP DOKUMENTU: ${data.documentType}

ZÁKLADNÍ ÚDAJE:
Vozidlo/předmět: ${data.vehicleInfo}
Zákazník: ${data.customerInfo}
Prodejce: ${data.sellerInfo}
Datum prodeje: ${data.purchaseDate}
Doba záruky: ${data.warrantyPeriod}

ZÁRUKA:
Rozsah záruky: ${data.warrantyScope}
${data.additionalTerms ? `Dodatečné podmínky: ${data.additionalTerms}` : ''}

${data.faultDescription ? `REKLAMACE:
Popis závady: ${data.faultDescription}
Projevila se: ${data.faultOccurrence}
Požadované řešení: ${data.requestedSolution}` : ''}

${data.repairHistory ? `HISTORIE OPRAV:
${data.repairHistory}` : ''}

Požadavky na dokumentaci:
1. Vytvoř právně platný dokument podle českého práva
2. Zahrň všechny povinné náležitosti
3. Jasně definuj práva a povinnosti obou stran
4. Specifikuj postup při uplatnění záruky/reklamace
5. Uveď kontaktní údaje a lhůty
6. Použij správnou právní terminologii
7. Strukturuj pro snadné pochopení zákazníkem

Výstup podle typu:
- Záruční list: Podmínky, rozsah, postupy
- Reklamace: Popis závady, požadavky, právní základy
- Odpověď na reklamaci: Stanovisko, řešení, lhůty

Styl: Právně korektní, jasný, zákaznicky orientovaný
Jazyk: Čeština
Délka: 300-500 slov dle typu dokumentu`;
};

export const warrantyDocsFunction: QuickFunction = {
  id: 'warranty-docs',
  title: 'Záruční listy a reklamace',
  description: 'Generuje záruční listy, reklamační protokoly a odpovědi na reklamace podle českého práva',
  icon: <FileCheck className="w-4 h-4" />,
  category: 'auto-moto',
  tier: 'high',
  badge: '✅ Záruka',
  formFields: warrantyDocsFields,
  generatePrompt: generateWarrantyDocsPrompt,
  useCaseRelevance: ['zarucni_listy', 'reklamace', 'pravni_dokumenty']
}; 