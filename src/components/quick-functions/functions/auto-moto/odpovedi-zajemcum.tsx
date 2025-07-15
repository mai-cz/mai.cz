import { QuickFunction, FormField, FormData } from '../../types';
import { MessageCircle } from 'lucide-react';

const buyerInquiryFields: FormField[] = [
  {
    id: 'inquiryType',
    label: 'Typ dotazu',
    type: 'select',
    required: true,
    options: [
      { label: 'Základní informace o vozidle', value: 'zakladni_info' },
      { label: 'Požadavek na prohlídku', value: 'prohlidka' },
      { label: 'Cenové vyjednávání', value: 'cenove_vyjednavani' },
      { label: 'Technické dotazy', value: 'technicke_dotazy' },
      { label: 'Financování a výměna', value: 'financovani' },
      { label: 'Historie a servis', value: 'historie_servis' }
    ],
    placeholder: 'O co se zájemce ptá'
  },
  {
    id: 'vehicleInfo',
    label: 'Informace o vozidle',
    type: 'text',
    required: true,
    placeholder: 'BMW 320d, 2019, automat, 450 000 Kč',
    description: 'Základní údaje o nabízeném vozidle'
  },
  {
    id: 'specificQuestion',
    label: 'Konkrétní dotaz',
    type: 'textarea',
    required: true,
    placeholder: 'Má auto kompletní servisní historii? Je možná zkušební jízda?...',
    description: 'Co přesně se zájemce ptá'
  },
  {
    id: 'buyerType',
    label: 'Typ zájemce',
    type: 'select',
    required: true,
    options: [
      { label: 'Soukromá osoba - první auto', value: 'soukromy_prvni' },
      { label: 'Soukromá osoba - zkušený', value: 'soukromy_zkuseny' },
      { label: 'Podnikatel/firma', value: 'podnikatel' },
      { label: 'Auto dealer/výkupce', value: 'dealer' },
      { label: 'Nejasný/nespecifikovaný', value: 'nejasny' }
    ],
    placeholder: 'Kdo má zájem o vozidlo'
  },
  {
    id: 'responseInformation',
    label: 'Informace pro odpověď',
    type: 'textarea',
    required: true,
    placeholder: 'Ano, kompletní servis BMW, poslední 10/2023, garáže, nekuřácké...',
    description: 'Faktické informace k zodpovězení dotazu'
  },
  {
    id: 'negotiationPosition',
    label: 'Vyjednávací pozice',
    type: 'select',
    required: false,
    options: [
      { label: 'Pevná cena - bez slev', value: 'pevna_cena' },
      { label: 'Malý prostor pro slevu', value: 'mala_sleva' },
      { label: 'Standardní vyjednávání', value: 'standardni' },
      { label: 'Rychlý prodej - větší sleva', value: 'rychly_prodej' }
    ],
    placeholder: 'Pokud jde o cenu'
  },
  {
    id: 'urgency',
    label: 'Naléhavost prodeje',
    type: 'select',
    required: false,
    options: [
      { label: 'Bez časového tlaku', value: 'bez_tlaku' },
      { label: 'Preferuji rychlý prodej', value: 'rychly' },
      { label: 'Urgentní prodej', value: 'urgentni' }
    ],
    placeholder: 'Jak rychle chcete prodat'
  },
  {
    id: 'availabilityInfo',
    label: 'Dostupnost a podmínky',
    type: 'textarea',
    required: true,
    placeholder: 'K dispozici ihned, prohlídka po domluvě, Praha 5...',
    description: 'Praktické informace o dostupnosti vozidla'
  },
  {
    id: 'competitiveAdvantage',
    label: 'Konkurenční výhody',
    type: 'textarea',
    required: false,
    placeholder: 'Nejnižší cena v kategorii, servisní historie, garáž...',
    description: 'Co dělá vaše vozidlo lepší než konkurence'
  },
  {
    id: 'responseStyle',
    label: 'Styl odpovědi',
    type: 'select',
    required: true,
    options: [
      { label: 'Profesionální a formální', value: 'formalni' },
      { label: 'Přátelský a osobní', value: 'pratelsky' },
      { label: 'Stručný a věcný', value: 'strucny' },
      { label: 'Detailní a vyčerpávající', value: 'detailni' }
    ],
    placeholder: 'Jak komunikovat se zájemcem'
  },
  {
    id: 'contactPreference',
    label: 'Preferovaný kontakt',
    type: 'select',
    required: false,
    options: [
      { label: 'Telefonicky', value: 'telefon' },
      { label: 'E-mailem', value: 'email' },
      { label: 'SMS/WhatsApp', value: 'sms' },
      { label: 'Osobní setkání', value: 'osobne' }
    ],
    placeholder: 'Jak vás může kontaktovat'
  }
];

function generateBuyerInquiryPrompt(data: FormData): string {
  return `Vytvoř profesionální odpověď na dotaz zájemce o vozidlo s těmito parametry:

TYP A KONTEXT DOTAZU:
- Typ dotazu: ${data.inquiryType}
- Typ zájemce: ${data.buyerType}
- Styl odpovědi: ${data.responseStyle}

VOZIDLO:
${data.vehicleInfo}

KONKRÉTNÍ DOTAZ:
${data.specificQuestion}

INFORMACE PRO ODPOVĚĎ:
${data.responseInformation}

DOSTUPNOST A PODMÍNKY:
${data.availabilityInfo}

${data.negotiationPosition ? `VYJEDNÁVACÍ POZICE: ${data.negotiationPosition}` : ''}
${data.urgency ? `NALÉHAVOST PRODEJE: ${data.urgency}` : ''}
${data.competitiveAdvantage ? `KONKURENČNÍ VÝHODY:
${data.competitiveAdvantage}` : ''}
${data.contactPreference ? `PREFEROVANÝ KONTAKT: ${data.contactPreference}` : ''}

Požadavky na odpověď:
1. Zodpověz všechny položené otázky
2. Buď transparentní a čestný
3. Poskytni všechny relevantní informace
4. Přizpůsob jazyk typu zájemce
5. Vytvoř zájem a motivaci k dalšímu kontaktu
6. Navrhni konkrétní další kroky
7. Zdůrazni výhody a jedinečnost vozidla
8. Buď profesionální ale lidský
9. Zohledni vyjednávací pozici (pokud relevantní)
10. Zahrň jasné kontaktní informace

Struktura odpovědi:
- Poděkování za zájem
- Přímé odpovědi na otázky
- Doplňující užitečné informace
- Zdůraznění výhod vozidla
- Návrh dalších kroků (prohlídka, zkouška)
- Kontaktní informace a dostupnost

Tón odpovědi:
- Podle typu zájemce (laik vs. expert)
- Přizpůsobený stylu komunikace
- Vybalancovaný mezi profesionalitou a přátelskostí
- Motivující k dalšímu kontaktu

Délka: 100-200 slov
Styl: ${data.responseStyle}
Jazyk: Čeština`;
}

export const buyerInquiryFunction: QuickFunction = {
  id: 'buyer-inquiry-response',
  title: 'Odpovědi zájemcům',
  description: 'Profesionální odpovědi na dotazy zájemců o vozidla s různými scénáři',
  icon: <MessageCircle className="w-4 h-4" />,
  category: 'auto-moto',
  tier: 'top',
  badge: 'Komunikace',
  formFields: buyerInquiryFields,
  generatePrompt: generateBuyerInquiryPrompt,
  useCaseRelevance: ['prodej_vozidel', 'zakaznicka_komunikace', 'auto_bazar']
}; 