import { QuickFunction, FormField, FormData } from '../../types';
import { Receipt } from 'lucide-react';

const invoicingFields: FormField[] = [
  {
    id: 'invoiceType',
    label: 'Typ faktury/komunikace',
    type: 'select',
    required: true,
    options: [
      { label: 'Nová faktura - zaslání', value: 'nova_faktura' },
      { label: 'Upomínka - po splatnosti', value: 'upominka' },
      { label: 'Oznámení o zálohové faktuře', value: 'zaloha' },
      { label: 'Žádost o platební údaje', value: 'platebni_udaje' },
      { label: 'Potvrzení platby', value: 'potvrzeni_platby' },
      { label: 'Vysvětlení složek faktury', value: 'vysvetleni_faktury' }
    ],
    placeholder: 'Účel fakturační komunikace'
  },
  {
    id: 'invoiceDetails',
    label: 'Detaily faktury',
    type: 'textarea',
    required: true,
    placeholder: 'Faktura č. 2024001, částka: 25 000 Kč, splatnost: 14 dní...',
    description: 'Číslo faktury, částka, splatnost, období'
  },
  {
    id: 'serviceDescription',
    label: 'Popis služeb',
    type: 'textarea',
    required: true,
    placeholder: 'Tvorba webových stránek - leden 2024, konzultace UX design...',
    description: 'Co bylo fakturováno, období poskytování služby'
  },
  {
    id: 'clientInfo',
    label: 'Informace o klientovi',
    type: 'textarea',
    required: true,
    placeholder: 'ABC s.r.o., IČ: 12345678, dlouhodobý klient...',
    description: 'Název firmy, IČ, typ vztahu s klientem'
  },
  {
    id: 'paymentMethod',
    label: 'Způsob platby',
    type: 'select',
    required: true,
    options: [
      { label: 'Bankovní převod', value: 'bankovni_prevod' },
      { label: 'Hotovost', value: 'hotovost' },
      { label: 'Karta/PayPal', value: 'karta_paypal' },
      { label: 'Více možností', value: 'vice_moznosti' }
    ],
    placeholder: 'Jak klient může platit'
  },
  {
    id: 'paymentTerms',
    label: 'Platební podmínky',
    type: 'select',
    required: true,
    options: [
      { label: '14 dní', value: '14_dni' },
      { label: '30 dní', value: '30_dni' },
      { label: 'Okamžitě', value: 'okamzite' },
      { label: 'Záloha + doplatek', value: 'zaloha_doplatek' }
    ],
    placeholder: 'Splatnost faktury'
  },
  {
    id: 'overdueAmount',
    label: 'Částka po splatnosti',
    type: 'text',
    required: false,
    placeholder: 'Pouze pro upomínky - částka a počet dní po splatnosti',
    description: 'Pro upomínky - kolik dní po splatnosti'
  },
  {
    id: 'bankDetails',
    label: 'Bankovní údaje',
    type: 'textarea',
    required: false,
    placeholder: 'Číslo účtu: 123456789/0100, VS: 2024001, bank: Komerční banka',
    description: 'Údaje pro platbu - účet, variabilní symbol'
  },
  {
    id: 'taxInfo',
    label: 'Daňové informace',
    type: 'select',
    required: true,
    options: [
      { label: 'Jsem plátce DPH', value: 'platce_dph' },
      { label: 'Nejsem plátce DPH', value: 'neplat_dph' },
      { label: 'DPH přenášeno na odběratele', value: 'dph_preneseno' }
    ],
    placeholder: 'Váš daňový status'
  },
  {
    id: 'clientRelationship',
    label: 'Vztah s klientem',
    type: 'select',
    required: true,
    options: [
      { label: 'Nový klient', value: 'novy_klient' },
      { label: 'Opakující klient', value: 'opakujici_klient' },
      { label: 'Dlouhodobý partner', value: 'dlouhodoby_partner' },
      { label: 'Problematický klient', value: 'problematicky_klient' }
    ],
    placeholder: 'Jaký máte vztah s klientem'
  },
  {
    id: 'communicationTone',
    label: 'Tón komunikace',
    type: 'select',
    required: true,
    options: [
      { label: 'Formální a oficiální', value: 'formalni' },
      { label: 'Profesionální ale přátelský', value: 'profesionalni_pratelsky' },
      { label: 'Striktní - pro upomínky', value: 'striktni' },
      { label: 'Vysvětlující a trpělivý', value: 'vysvetlujici' }
    ],
    placeholder: 'Jak komunikovat'
  },
  {
    id: 'additionalServices',
    label: 'Další služby/nabídka',
    type: 'textarea',
    required: false,
    placeholder: 'Údržba webu, další fáze projektu, konzultace...',
    description: 'Můžete zmínit další služby'
  },
  {
    id: 'specialInstructions',
    label: 'Speciální pokyny',
    type: 'textarea',
    required: false,
    placeholder: 'Urgentní platba, zvláštní účetní požadavky, referenční údaje...',
    description: 'Jakékoli speciální požadavky nebo informace'
  }
];

function generateInvoicingPrompt(data: FormData): string {
  return `Vytvoř profesionální fakturační komunikaci s těmito parametry:

TYP A KONTEXT:
- Typ faktury/komunikace: ${data.invoiceType}
- Vztah s klientem: ${data.clientRelationship}
- Tón komunikace: ${data.communicationTone}

FAKTURAČNÍ ÚDAJE:
${data.invoiceDetails}

KLIENT:
${data.clientInfo}

POPIS SLUŽEB:
${data.serviceDescription}

PLATEBNÍ PODMÍNKY:
- Způsob platby: ${data.paymentMethod}
- Platební podmínky: ${data.paymentTerms}
- Daňový status: ${data.taxInfo}

${data.bankDetails ? `BANKOVNÍ ÚDAJE:
${data.bankDetails}` : ''}

${data.overdueAmount ? `INFORMACE O PRODLENÍ:
${data.overdueAmount}` : ''}

${data.additionalServices ? `DALŠÍ SLUŽBY:
${data.additionalServices}` : ''}

${data.specialInstructions ? `SPECIÁLNÍ POKYNY:
${data.specialInstructions}` : ''}

Požadavky na fakturační komunikaci:
1. Začni vhodným oslovením podle vztahu s klientem
2. Jasně uveď účel komunikace
3. Poskytni všechny potřebné fakturační údaje
4. Buď precizní a transparentní
5. Uveď jasné platební instrukce
6. Přizpůsob tón typu komunikace a vztahu
7. Zahrň všechny právní náležitosti
8. Motivuj k rychlé platbě (pozitivně)
9. Zahrň kontaktní informace pro dotazy
10. Vytvoř profesionální dojem

Struktura podle typu:
- Nová faktura: Představení → Popis služeb → Fakturační údaje → Platební instrukce → Kontakt
- Upomínka: Připomenutí → Původní faktura → Nová splatnost → Možnosti řešení
- Záloha: Vysvětlení → Částka a termín → Další kroky
- Vysvětlení: Itemizovaný rozpis → Zdůvodnění → Kontakt pro dotazy

Speciální pokyny podle typu klienta:
- Nový klient: Vysvětlit proces, být trpělivý
- Opakující: Navázat na předchozí spolupráci
- Partner: Neformálnější, zmínit další možnosti
- Problematický: Striktní, jasné podmínky

Právní náležitosti:
- Všechny povinné údaje faktury
- Správné DPH informace
- Splatnost a penále (pokud relevantní)
- Kontaktní údaje pro reklamace

Délka: 150-300 slov
Styl: ${data.communicationTone}
Jazyk: Čeština`;
}

export const invoicingFunction: QuickFunction = {
  id: 'invoicing-communication',
  title: 'Invoicing/Fakturace',
  description: 'Profesionální komunikace kolem faktur, plateb a účetních záležitostí',
  icon: <Receipt className="w-4 h-4" />,
  category: 'freelanceři',
  tier: 'high',
  badge: '💰 Fakturace',
  formFields: invoicingFields,
  generatePrompt: generateInvoicingPrompt,
  useCaseRelevance: ['freelancer', 'fakturace', 'platby', 'uctovnictvi']
}; 