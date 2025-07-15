import { QuickFunction, FormField, FormData } from '../../types';
import { Calculator } from 'lucide-react';

const pricingEstimationFields: FormField[] = [
  {
    id: 'estimationType',
    label: 'Typ ocenění',
    type: 'select',
    required: true,
    options: [
      { label: 'Tržní hodnota pro prodej', value: 'trzni_prodej' },
      { label: 'Pojistná hodnota', value: 'pojistna' },
      { label: 'Zůstatková hodnota', value: 'zustatova' },
      { label: 'Výkupní cena', value: 'vykupni' },
      { label: 'Odhad pro výměnu', value: 'vymena' }
    ],
    placeholder: 'Účel cenového odhadu'
  },
  {
    id: 'vehicleInfo',
    label: 'Informace o vozidle',
    type: 'textarea',
    required: true,
    placeholder: 'BMW 320d, 2019, automat, 95 000 km, Business line...',
    description: 'Značka, model, rok, výbava, stav, kilometry'
  },
  {
    id: 'condition',
    label: 'Stav vozidla',
    type: 'select',
    required: true,
    options: [
      { label: 'Výborný - jako nové', value: 'vyborny' },
      { label: 'Velmi dobrý', value: 'velmi_dobry' },
      { label: 'Dobrý', value: 'dobry' },
      { label: 'Průměrný', value: 'prumerny' },
      { label: 'Podprůměrný', value: 'podprumerny' },
      { label: 'Špatný - nutná oprava', value: 'spatny' }
    ],
    placeholder: 'Celkový stav vozidla'
  },
  {
    id: 'marketComparables',
    label: 'Srovnávací nabídky',
    type: 'textarea',
    required: false,
    placeholder: 'Podobná vozidla na trhu: 450K, 485K, 520K...',
    description: 'Ceny podobných vozidel na trhu'
  },
  {
    id: 'equipmentValue',
    label: 'Hodnotná výbava',
    type: 'textarea',
    required: false,
    placeholder: 'Navigace Professional, M-paket, xenony, kožené sedačky...',
    description: 'Prvky výbavy zvyšující hodnotu'
  },
  {
    id: 'negativeFactors',
    label: 'Snižující faktory',
    type: 'textarea',
    required: false,
    placeholder: 'Škrábance, vysoké kilometry, chybějící servisní kniha...',
    description: 'Faktory snižující hodnotu vozidla'
  },
  {
    id: 'location',
    label: 'Lokalita prodeje',
    type: 'select',
    required: true,
    options: [
      { label: 'Praha', value: 'praha' },
      { label: 'Brno', value: 'brno' },
      { label: 'Ostrava', value: 'ostrava' },
      { label: 'Plzeň', value: 'plzen' },
      { label: 'Jiné velké město', value: 'velke_mesto' },
      { label: 'Menší město/venkov', value: 'venkov' }
    ],
    placeholder: 'Kde se vozidlo prodává'
  },
  {
    id: 'urgency',
    label: 'Rychlost prodeje',
    type: 'select',
    required: true,
    options: [
      { label: 'Čekám na nejlepší nabídku', value: 'bez_specha' },
      { label: 'Standardní prodej (1-3 měsíce)', value: 'standardni' },
      { label: 'Rychlý prodej (do měsíce)', value: 'rychly' },
      { label: 'Urgentní prodej (do týdne)', value: 'urgentni' }
    ],
    placeholder: 'Jak rychle chcete prodat'
  },
  {
    id: 'saleChannel',
    label: 'Prodejní kanál',
    type: 'select',
    required: true,
    options: [
      { label: 'Autobazar/dealer', value: 'autobazar' },
      { label: 'Online portály (AAA, Sauto)', value: 'online_portaly' },
      { label: 'Soukromý prodej', value: 'soukromy' },
      { label: 'Výkup/směna', value: 'vykup' }
    ],
    placeholder: 'Jak budete vozidlo prodávat'
  },
  {
    id: 'seasonality',
    label: 'Sezónní vlivy',
    type: 'select',
    required: false,
    options: [
      { label: 'Bez vlivu', value: 'bez_vlivu' },
      { label: 'Letní sezóna - kabriolety, SUV', value: 'letni' },
      { label: 'Zimní sezóna - 4x4, dodávky', value: 'zimni' },
      { label: 'Před registrací (leden-březen)', value: 'pred_registraci' }
    ],
    placeholder: 'Vliv ročního období'
  },
  {
    id: 'targetBuyer',
    label: 'Cílový kupující',
    type: 'select',
    required: true,
    options: [
      { label: 'Soukromý uživatel', value: 'soukromy' },
      { label: 'Podnikatel/firmy', value: 'podnikatel' },
      { label: 'Auto dealers/bazary', value: 'dealers' },
      { label: 'Exportéři', value: 'exporteri' }
    ],
    placeholder: 'Kdo bude vozidlo kupovat'
  }
];

function generatePricingEstimationPrompt(data: FormData): string {
  return `Vytvoř odborný cenový odhad vozidla s těmito parametry:

TYP A ÚČEL OCENĚNÍ:
- Typ ocenění: ${data.estimationType}
- Cílový kupující: ${data.targetBuyer}
- Prodejní kanál: ${data.saleChannel}

VOZIDLO:
${data.vehicleInfo}
- Stav: ${data.condition}
- Lokalita: ${data.location}
- Rychlost prodeje: ${data.urgency}

${data.marketComparables ? `SROVNÁVACÍ NABÍDKY:
${data.marketComparables}` : ''}

${data.equipmentValue ? `HODNOTNÁ VÝBAVA:
${data.equipmentValue}` : ''}

${data.negativeFactors ? `SNIŽUJÍCÍ FAKTORY:
${data.negativeFactors}` : ''}

${data.seasonality ? `SEZÓNNÍ VLIVY: ${data.seasonality}` : ''}

Požadavky na cenový odhad:
1. Proveď analýzu aktuálního trhu
2. Zohledni stav a kilometráž vozidla
3. Vyhodnoť vliv výbavy na cenu
4. Zohledni negativní faktory
5. Zahrň regionální cenové rozdíly
6. Započítej rychlost požadovaného prodeje
7. Navrhni cenové rozpětí (min-optimum-max)
8. Vysvětli metodiku stanovení ceny
9. Uveď faktory ovlivňující konečnou cenu
10. Doporuč prodejní strategii

Struktura odhadu:
- Exekutivní souhrn s doporučenou cenou
- Analýza trhu a srovnání s konkurencí
- Hodnocení stavu a vlivu na cenu
- Vliv výbavy a specifikace
- Regionální a sezónní faktory
- Cenové rozpětí podle rychlosti prodeje
- Doporučení pro optimalizaci ceny
- Prodejní strategie a tipy

Výstup:
- Doporučená prodejní cena
- Minimální přijatelná cena
- Maximální realistická cena
- Faktory nejistoty a rizika

Délka: 300-500 slov
Styl: Analytický, objektivní, podložený fakty
Jazyk: Čeština`;
}

export const pricingEstimationFunction: QuickFunction = {
  id: 'pricing-estimation',
  title: 'Cenové odhady',
  description: 'Odborné ocenění vozidel založené na tržní analýze a stavu vozidla',
  icon: <Calculator className="w-4 h-4" />,
  category: 'auto-moto',
  tier: 'high',
  badge: 'Ocenění',
  formFields: pricingEstimationFields,
  generatePrompt: generatePricingEstimationPrompt,
  useCaseRelevance: ['ocenovani_vozidel', 'prodej_aut', 'pojistne_udalosti']
}; 