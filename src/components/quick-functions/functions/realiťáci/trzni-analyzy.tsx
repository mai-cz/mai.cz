import { QuickFunction, FormField, FormData } from '../../types';
import { TrendingUp } from 'lucide-react';

const marketAnalysisFields: FormField[] = [
  {
    id: 'analysisType',
    label: 'Typ analýzy',
    type: 'select',
    required: true,
    options: [
      { label: 'Odhad tržní ceny', value: 'odhad_ceny' },
      { label: 'Analýza lokality', value: 'analyza_lokality' },
      { label: 'Porovnání s konkurencí', value: 'porovnani_konkurence' },
      { label: 'Investiční analýza', value: 'investicni_analyza' },
      { label: 'Tržní trendy', value: 'trzni_trendy' }
    ],
    placeholder: 'Typ požadované analýzy'
  },
  {
    id: 'propertyType',
    label: 'Typ nemovitosti',
    type: 'select',
    required: true,
    options: [
      { label: 'Byt', value: 'byt' },
      { label: 'Rodinný dům', value: 'rodinny_dum' },
      { label: 'Komerční prostor', value: 'komercni' },
      { label: 'Pozemek', value: 'pozemek' },
      { label: 'Celý realitní segment', value: 'segment' }
    ],
    placeholder: 'Analyzovaný typ nemovitosti'
  },
  {
    id: 'location',
    label: 'Lokalita',
    type: 'text',
    required: true,
    placeholder: 'Praha 2, Vinohrady nebo širší oblast',
    description: 'Geografické vymezení analýzy'
  },
  {
    id: 'propertyDetails',
    label: 'Parametry nemovitosti',
    type: 'textarea',
    required: true,
    placeholder: 'Velikost, dispozice, stav, rok výstavby, vybavení...',
    description: 'Technické údaje pro porovnání'
  },
  {
    id: 'timeFrame',
    label: 'Časové období',
    type: 'select',
    required: true,
    options: [
      { label: 'Aktuální stav', value: 'aktualni' },
      { label: 'Posledních 6 měsíců', value: '6mesicu' },
      { label: 'Poslední rok', value: 'rok' },
      { label: 'Dlouhodobý trend (3 roky)', value: '3roky' }
    ],
    placeholder: 'Sledované období'
  },
  {
    id: 'purposeOfAnalysis',
    label: 'Účel analýzy',
    type: 'select',
    required: true,
    options: [
      { label: 'Stanovení prodejní ceny', value: 'prodejni_cena' },
      { label: 'Investiční rozhodnutí', value: 'investicni_rozhodnuti' },
      { label: 'Úvěrové řízení', value: 'uverove_rizeni' },
      { label: 'Pojistné ocenění', value: 'pojistne_oceneni' },
      { label: 'Strategické plánování', value: 'strategicke_planovani' }
    ],
    placeholder: 'K čemu analýzu použijete'
  },
  {
    id: 'competitorProperties',
    label: 'Srovnávané nemovitosti',
    type: 'textarea',
    required: false,
    placeholder: 'Konkrétní nabídky v okolí s cenami a parametry...',
    description: 'Pro porovnávací analýzu'
  },
  {
    id: 'marketFactors',
    label: 'Tržní faktory',
    type: 'textarea',
    required: false,
    placeholder: 'Dopravní dostupnost, plánovaný rozvoj, změny v okolí...',
    description: 'Faktory ovlivňující cenu'
  },
  {
    id: 'clientType',
    label: 'Pro koho je analýza',
    type: 'select',
    required: true,
    options: [
      { label: 'Soukromého klienta', value: 'soukromy_klient' },
      { label: 'Investora', value: 'investor' },
      { label: 'Banku/Úvěrového poradce', value: 'banka' },
      { label: 'Pojišťovnu', value: 'pojistovna' },
      { label: 'Interní použití RK', value: 'interni' }
    ],
    placeholder: 'Cílová skupina analýzy'
  },
  {
    id: 'dataAvailability',
    label: 'Dostupná data',
    type: 'select',
    required: false,
    options: [
      { label: 'Kompletní databáze transakcí', value: 'kompletni' },
      { label: 'Omezená data z portálů', value: 'omezena' },
      { label: 'Pouze lokální pozorování', value: 'lokalni' }
    ],
    placeholder: 'Jaká data máte k dispozici'
  }
];

function generateMarketAnalysisPrompt(data: FormData): string {
  return `Vytvoř podrobnou tržní analýzu nemovitosti s těmito parametry:

TYP A ROZSAH ANALÝZY:
- Typ analýzy: ${data.analysisType}
- Typ nemovitosti: ${data.propertyType}
- Účel analýzy: ${data.purposeOfAnalysis}
- Cílová skupina: ${data.clientType}

GEOGRAFICKÉ A ČASOVÉ VYMEZENÍ:
- Lokalita: ${data.location}
- Časové období: ${data.timeFrame}

PARAMETRY NEMOVITOSTI:
${data.propertyDetails}

${data.competitorProperties ? `SROVNÁVANÉ NEMOVITOSTI:
${data.competitorProperties}` : ''}

${data.marketFactors ? `TRŽNÍ FAKTORY:
${data.marketFactors}` : ''}

${data.dataAvailability ? `DOSTUPNOST DAT: ${data.dataAvailability}` : ''}

Požadavky na analýzu:
1. Vytvoř exekutivní souhrn s klíčovými zjištěními
2. Proveď analýzu lokality a její atraktivity
3. Porovnej s podobnými nemovitostmi v okolí
4. Zhodnoť cenové trendy a jejich důvody
5. Identifikuj faktory ovlivňující cenu
6. Navrhni cenové rozpětí nebo konkrétní odhad
7. Zhodnoť investiční potenciál
8. Upozorni na rizika a příležitosti
9. Zahrň praktická doporučení
10. Použij objektivní a faktické údaje

Struktura analýzy:
- Exekutivní souhrn
- Charakteristika lokality
- Analýza trhu a trendů
- Porovnávací analýza
- Cenové zhodnocení
- Rizika a příležitosti
- Závěry a doporučení

Délka: 500-800 slov
Styl: Analytický, objektivní, podložený daty
Jazyk: Čeština`;
}

export const marketAnalysisFunction: QuickFunction = {
  id: 'market-analysis',
  title: 'Tržní analýzy',
  description: 'Komplexní analýzy realitního trhu, ocenění a investiční doporučení',
  icon: <TrendingUp className="w-4 h-4" />,
  image: '/trzni-analyzy-reality.png',
  category: 'realiťáci',
  tier: 'high',
  badge: 'Analýzy',
  formFields: marketAnalysisFields,
  generatePrompt: generateMarketAnalysisPrompt,
  useCaseRelevance: ['realitni_makler', 'investor_nemovitosti', 'analyza_trhu']
}; 