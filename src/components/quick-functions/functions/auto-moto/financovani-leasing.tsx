import { QuickFunction, FormField, FormData } from '../../types';
import { CreditCard, Calculator, TrendingUp, DollarSign } from 'lucide-react';

const financeOffersFields: FormField[] = [
  {
    id: 'vehicleDetails',
    label: 'Údaje o vozidle',
    type: 'textarea',
    required: true,
    placeholder: 'Škoda Superb Combi 2.0 TDI Style, rok 2023, nové vozidlo, cena 890 000 Kč',
    description: 'Detailní popis vozidla a prodejní cena',
    priority: 1
  },
  {
    id: 'customerInfo',
    label: 'Údaje o klientovi',
    type: 'textarea',
    required: true,
    placeholder: 'Jméno: Pavel Novák, Věk: 35 let, Zaměstnání: IT specialista, Příjem: 65 000 Kč/měsíc',
    description: 'Základní údaje o zákazníkovi pro finanční posouzení',
    priority: 2
  },
  {
    id: 'financeType',
    label: 'Typ financování',
    type: 'select',
    required: true,
    options: [
      { label: '🏦 Spotřebitelský úvěr', value: 'spotrebitelsky_uver' },
      { label: '🚗 Úvěr na auto', value: 'uver_auto' },
      { label: '📋 Operativní leasing', value: 'operativni_leasing' },
      { label: '🏢 Finanční leasing', value: 'financni_leasing' },
      { label: '💼 Leasing pro podnikatele', value: 'leasing_podnikatel' },
      { label: '🔄 Kombinované financování', value: 'kombinovane' }
    ],
    placeholder: 'Vyberte typ financování',
    priority: 3
  },
  {
    id: 'downPayment',
    label: 'Výše akontace',
    type: 'number',
    required: true,
    placeholder: '150000',
    description: 'Částka kterou zákazník zaplatí předem (v Kč)',
    priority: 4
  },
  {
    id: 'loanTerm',
    label: 'Doba financování',
    type: 'select',
    required: true,
    options: [
      { label: '12 měsíců', value: '12' },
      { label: '24 měsíců', value: '24' },
      { label: '36 měsíců', value: '36' },
      { label: '48 měsíců', value: '48' },
      { label: '60 měsíců', value: '60' },
      { label: '72 měsíců', value: '72' },
      { label: '84 měsíců', value: '84' }
    ],
    placeholder: 'Zvolte dobu splácení',
    priority: 5
  },
  {
    id: 'monthlyIncome',
    label: 'Měsíční příjem klienta',
    type: 'number',
    required: true,
    placeholder: '65000',
    description: 'Čistý měsíční příjem v Kč',
    priority: 6
  },
  {
    id: 'employmentType',
    label: 'Typ zaměstnání',
    type: 'select',
    required: true,
    options: [
      { label: '👔 Zaměstnanec (smlouva na dobu neurčitou)', value: 'zam_neurcito' },
      { label: '📝 Zaměstnanec (smlouva na dobu určitou)', value: 'zam_urcito' },
      { label: '🏢 Podnikatel/OSVČ', value: 'podnikatel' },
      { label: '👨‍💼 Vedoucí pracovník', value: 'vedouci' },
      { label: '👩‍⚕️ Státní zaměstnanec', value: 'statni' },
      { label: '👨‍🎓 Student', value: 'student' },
      { label: '👴 Důchodce', value: 'duchodce' }
    ],
    placeholder: 'Typ zaměstnání zákazníka',
    priority: 7
  },
  {
    id: 'interestRate',
    label: 'Úroková sazba (%)',
    type: 'number',
    required: true,
    placeholder: '7.9',
    description: 'Roční úroková sazba v procentech',
    priority: 8
  },
  {
    id: 'additionalServices',
    label: 'Doplňkové služby',
    type: 'textarea',
    required: false,
    placeholder: 'Povinné ručení, havarijní pojištění, GAP pojištění, servisní balíček...',
    description: 'Další služby zahrnuté do financování',
    priority: 9
  },
  {
    id: 'specialOffer',
    label: 'Speciální akce/sleva',
    type: 'textarea',
    required: false,
    placeholder: 'Akce 0% na první rok, sleva pro stálé zákazníky, bonus za výkup...',
    description: 'Aktuální promoce nebo speciální podmínky',
    priority: 10
  },
  {
    id: 'residualValue',
    label: 'Zůstatková hodnota (leasing)',
    type: 'number',
    required: false,
    placeholder: '350000',
    description: 'Předpokládaná hodnota vozidla na konci leasingu (v Kč)',
    priority: 11
  },
  {
    id: 'insuranceRequired',
    label: 'Povinné pojištění',
    type: 'select',
    required: true,
    options: [
      { label: '✅ Povinné ručení + havarijní pojištění', value: 'full' },
      { label: '🛡️ Pouze povinné ručení', value: 'basic' },
      { label: '💼 Dle volby klienta', value: 'optional' }
    ],
    placeholder: 'Požadavky na pojištění',
    priority: 12
  },
  {
    id: 'competitorOffer',
    label: 'Konkurenční nabídka',
    type: 'textarea',
    required: false,
    placeholder: 'Banka XY nabízí 6.5% na 60 měsíců, splátka 14 500 Kč...',
    description: 'Nabídka konkurence pro srovnání',
    priority: 13
  }
];

const generateFinanceOffersPrompt = (data: FormData): string => {
  return `Vytvoř profesionální nabídku financování pro auto/moto segment s těmito údaji:

VOZIDLO:
${data.vehicleDetails}

KLIENT:
${data.customerInfo}
Typ zaměstnání: ${data.employmentType}
Měsíční příjem: ${data.monthlyIncome} Kč

PARAMETRY FINANCOVÁNÍ:
Typ: ${data.financeType}
Akontace: ${data.downPayment} Kč
Doba: ${data.loanTerm} měsíců
Úroková sazba: ${data.interestRate}%
Pojištění: ${data.insuranceRequired}

${data.residualValue ? `Zůstatková hodnota: ${data.residualValue} Kč` : ''}

${data.additionalServices ? `DOPLŇKOVÉ SLUŽBY:
${data.additionalServices}` : ''}

${data.specialOffer ? `SPECIÁLNÍ AKCE:
${data.specialOffer}` : ''}

${data.competitorOffer ? `KONKURENČNÍ NABÍDKA:
${data.competitorOffer}` : ''}

Požadavky na nabídku:
1. Vypočítej přesnou měsíční splátku
2. Ukaj celkovou cenu financování
3. Porovnej s konkurencí (pokud je uvedena)
4. Zdůvodni výhody navrhovaného řešení
5. Uveď všechny poplatky a podmínky
6. Specifikuj požadavky na schválení
7. Zahrň časový harmonogram
8. Připrav argumenty pro prodej

Výstup by měl obsahovat:
- Přehled nabídky s klíčovými parametry
- Výpočet splátek a celkových nákladů
- Srovnání variant financování
- Výhody a benefity pro zákazníka
- Požadované dokumenty
- Další kroky a termíny

Styl: Profesionální, přesvědčivý, transparentní
Jazyk: Čeština
Délka: 400-600 slov`;
};

export const financeOffersFunction: QuickFunction = {
  id: 'finance-offers',
  title: 'Nabídky financování a leasingu',
  description: 'Generuje profesionální nabídky úvěrů, leasingu a dalších forem financování vozidel s výpočty splátek',
  icon: <CreditCard className="w-4 h-4" />,
  image: '/financovani-leasingu.png',
  category: 'auto-moto',
  tier: 'high',
  badge: '💰 Finance',
  formFields: financeOffersFields,
  generatePrompt: generateFinanceOffersPrompt,
  useCaseRelevance: ['financovani_aut', 'leasing', 'prodej_vozidel']
}; 