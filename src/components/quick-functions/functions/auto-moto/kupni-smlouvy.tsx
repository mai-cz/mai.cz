import { QuickFunction, FormField, FormData } from '../../types';
import { FileText, Scale, Users, CheckSquare } from 'lucide-react';

const legalContractsFields: FormField[] = [
  {
    id: 'contractType',
    label: 'Typ smlouvy/dokumentu',
    type: 'select',
    required: true,
    options: [
      { label: '📝 Kupní smlouva na vozidlo', value: 'kupni_smlouva' },
      { label: '🔄 Smlouva o výkupu vozidla', value: 'vykup_vozidla' },
      { label: '🏢 Smlouva o prodeji pro firmu', value: 'prodej_firma' },
      { label: '🤝 Smlouva o zprostředkování prodeje', value: 'zprostredkovani' },
      { label: '🔧 Smlouva o servisních službách', value: 'servisni_sluzby' },
      { label: '📋 Předávací protokol', value: 'predavaci_protokol' },
      { label: '⚖️ Reklamační řád', value: 'reklamacni_rad' }
    ],
    placeholder: 'Vyberte typ dokumentu',
    priority: 1
  },
  {
    id: 'vehicleDetails',
    label: 'Údaje o vozidle',
    type: 'textarea',
    required: true,
    placeholder: 'Škoda Superb III Combi 2.0 TDI Style, SPZ: 1A2 3456, VIN: TMBJK123456789012, rok výroby 2020, motor 2.0 TDI 110kW, barva černá metalíza',
    description: 'Kompletní identifikace vozidla nebo předmětu smlouvy',
    priority: 2
  },
  {
    id: 'sellerInfo',
    label: 'Údaje o prodávajícím',
    type: 'textarea',
    required: true,
    placeholder: 'AutoCentrum Praha s.r.o., Hlavní 123, Praha 100 00, IČ: 12345678, DIČ: CZ12345678, zastoupen: Jan Novák',
    description: 'Kompletní identifikace prodávajícího (osoba/firma)',
    priority: 3
  },
  {
    id: 'buyerInfo',
    label: 'Údaje o kupujícím',
    type: 'textarea',
    required: true,
    placeholder: 'Marie Svobodová, nar. 15.3.1985, bytem Krásná 456, Brno 602 00, OP: AB123456',
    description: 'Kompletní identifikace kupujícího (osoba/firma)',
    priority: 4
  },
  {
    id: 'salePrice',
    label: 'Prodejní cena',
    type: 'number',
    required: true,
    placeholder: '650000',
    description: 'Celková prodejní cena v Kč',
    priority: 5
  },
  {
    id: 'mileage',
    label: 'Stav tachometru',
    type: 'number',
    required: true,
    placeholder: '95000',
    description: 'Stav kilometrů v době prodeje',
    priority: 6
  },
  {
    id: 'vehicleCondition',
    label: 'Stav vozidla',
    type: 'select',
    required: true,
    options: [
      { label: '⭐ Nové (nejeté)', value: 'nove' },
      { label: '✨ Jako nové', value: 'jako_nove' },
      { label: '👌 Velmi dobrý stav', value: 'velmi_dobry' },
      { label: '✅ Dobrý stav', value: 'dobry' },
      { label: '⚠️ Průměrný stav', value: 'prumerny' },
      { label: '🔧 Vyžaduje opravy', value: 'k_oprave' }
    ],
    placeholder: 'Obecný stav vozidla',
    priority: 7
  },
  {
    id: 'knownDefects',
    label: 'Známé závady/vady',
    type: 'textarea',
    required: false,
    placeholder: 'Škrábance na zadním nárazníku, opotřebené přední pneumatiky, nefunkční klimatizace...',
    description: 'Všechny známé závady a nedostatky',
    priority: 8
  },
  {
    id: 'includedItems',
    label: 'Součástí prodeje',
    type: 'textarea',
    required: false,
    placeholder: 'Sada zimních pneumatik, kompletní servisní kniha, 2x klíč, dobíjecí kabel...',
    description: 'Co je součástí prodeje (příslušenství, dokumenty)',
    priority: 9
  },
  {
    id: 'warrantyTerms',
    label: 'Záruka/ručení',
    type: 'select',
    required: true,
    options: [
      { label: '✅ 6 měsíců/10 000 km', value: '6m_10k' },
      { label: '🏆 12 měsíců/20 000 km', value: '12m_20k' },
      { label: '⭐ 24 měsíců/40 000 km', value: '24m_40k' },
      { label: '❌ Bez záruky (prodej jak stojí a běží)', value: 'bez_zaruky' },
      { label: '📋 Dle dohody', value: 'dle_dohody' }
    ],
    placeholder: 'Záruka na vozidlo',
    priority: 10
  },
  {
    id: 'paymentTerms',
    label: 'Platební podmínky',
    type: 'select',
    required: true,
    options: [
      { label: '💰 Hotově při převzetí', value: 'hotove' },
      { label: '🏦 Bankovní převod před převzetím', value: 'prevod_predem' },
      { label: '💳 Bankovní převod při převzetí', value: 'prevod_pri' },
      { label: '📊 Splátkový prodej', value: 'splatky' },
      { label: '🔄 Zápočet za jiné vozidlo', value: 'zapocet' },
      { label: '📋 Kombinace způsobů', value: 'kombinace' }
    ],
    placeholder: 'Způsob platby',
    priority: 11
  },
  {
    id: 'handoverDate',
    label: 'Datum předání',
    type: 'text',
    required: true,
    placeholder: '2024-02-15',
    description: 'Plánované datum předání vozidla',
    priority: 12
  },
  {
    id: 'additionalTerms',
    label: 'Dodatečné podmínky',
    type: 'textarea',
    required: false,
    placeholder: 'Kupující má právo na 7denní zkušební jízdu, možnost vrácení do 14 dnů...',
    description: 'Jakékoliv speciální podmínky nebo ujednání',
    priority: 13
  },
  {
    id: 'documentHandover',
    label: 'Předávané dokumenty',
    type: 'textarea',
    required: true,
    placeholder: 'Technický průkaz, doklad o poslední STK, servisní kniha, faktury za opravy...',
    description: 'Seznam všech dokumentů předávaných s vozidlem',
    priority: 14
  }
];

const generateLegalContractsPrompt = (data: FormData): string => {
  return `Vytvoř právně platný dokument pro auto/moto obchod s těmito údaji:

TYP DOKUMENTU: ${data.contractType}

STRANY SMLOUVY:
Prodávající: ${data.sellerInfo}
Kupující: ${data.buyerInfo}

PŘEDMĚT SMLOUVY:
${data.vehicleDetails}
Stav km: ${data.mileage}
Stav vozidla: ${data.vehicleCondition}

${data.knownDefects ? `ZNÁMÉ ZÁVADY:
${data.knownDefects}` : ''}

FINANČNÍ PODMÍNKY:
Cena: ${data.salePrice} Kč
Platba: ${data.paymentTerms}
Záruka: ${data.warrantyTerms}

${data.includedItems ? `SOUČÁST PRODEJE:
${data.includedItems}` : ''}

PŘEDÁNÍ:
Datum: ${data.handoverDate}
Dokumenty: ${data.documentHandover}

${data.additionalTerms ? `SPECIÁLNÍ PODMÍNKY:
${data.additionalTerms}` : ''}

Požadavky na dokument:
1. Vytvoř právně platný dokument podle českého práva
2. Zahrň všechny povinné náležitosti smlouvy
3. Jasně definuj práva a povinnosti obou stran
4. Specifikuj postup při sporech a reklamacích
5. Uveď sankce za nedodržení podmínek
6. Zahrň odkazy na příslušné zákony
7. Použij správnou právní terminologii
8. Strukturuj pro snadné pochopení

Výstup podle typu:
- Kupní smlouva: Kompletní smlouva s náležitostmi
- Protokol: Záznam o předání/převzetí
- Reklamační řád: Postupy a podmínky

Styl: Právně korektní, jasný, formální
Jazyk: Čeština
Délka: 400-700 slov dle typu dokumentu`;
};

export const legalContractsFunction: QuickFunction = {
  id: 'legal-contracts',
  title: 'Kupní smlouvy a právní dokumenty',
  description: 'Generuje kupní smlouvy, předávací protokoly, reklamační řády a další právní dokumenty pro auto/moto obchod',
  icon: <FileText className="w-4 h-4" />,
  image: '/kupni-smlouva.png',
  category: 'auto-moto',
  tier: 'high',
  badge: '⚖️ Právní',
  formFields: legalContractsFields,
  generatePrompt: generateLegalContractsPrompt,
  useCaseRelevance: ['kupni_smlouvy', 'pravni_dokumenty', 'prodej_aut']
}; 