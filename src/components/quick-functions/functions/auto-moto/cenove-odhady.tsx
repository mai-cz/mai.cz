import { QuickFunction, FormField, FormData } from '../../types';
import { Brain, Calculator, Camera, Link } from 'lucide-react';

const pricingEstimationFields: FormField[] = [
  {
    id: 'analysisMethod',
    label: 'Jak chcete analyzovat?',
    type: 'select',
    required: true,
    options: [
      { label: '📸 Nahrát fotografie', value: 'photos' },
      { label: '🔗 Zadat URL inzerátu', value: 'url' },
      { label: '✍️ Popsat slovně', value: 'description' }
    ],
    placeholder: 'Vyberte způsob analýzy',
    priority: 1
  },
  {
    id: 'productPhotos',
    label: 'Fotografie vozidla/produktu',
    type: 'file',
    required: false,
    multiple: true,
    accept: 'image/*',
    placeholder: 'Nahrajte fotografie pro AI analýzu',
    description: 'AI analyzuje stav, značku, model a odhadne cenu z fotografií',
    priority: 2
  },
  {
    id: 'adUrl',
    label: 'URL inzerátu',
    type: 'url',
    required: false,
    placeholder: 'https://www.sauto.cz/inzerat/...',
    description: 'Vložte odkaz na inzerát ze Sauto, Tipcars, AAA Auto, atd.',
    priority: 3
  },
  {
    id: 'vehicleInfo',
    label: 'Rychlý popis vozidla',
    type: 'textarea',
    required: false,
    placeholder: 'Škoda Octavia 2019, 80000 km, dobrý stav, 1.6 TDI',
    description: 'Stručně popište co chcete ohodnotit (značka, model, rok, km, stav)',
    priority: 4
  },
  {
    id: 'analysisGoal',
    label: 'Účel analýzy',
    type: 'select',
    required: true,
    options: [
      { label: '💰 Chci koupit - mám se rozhodnout?', value: 'koupit' },
      { label: '🏷️ Chci prodat - za kolik?', value: 'prodat' },
      { label: '📊 Chci znát tržní hodnotu', value: 'trh' },
      { label: '🔄 Zvažuji výměnu', value: 'vymena' },
      { label: '🔍 Obecné posouzení', value: 'posouzeni' }
    ],
    placeholder: 'Proč potřebujete odhad?',
    priority: 5
  },
  {
    id: 'budgetRange',
    label: 'Váš rozpočet/očekávání (volitelné)',
    type: 'text',
    required: false,
    placeholder: '300-500 tisíc Kč',
    description: 'Pomůže AI lépe zacílit doporučení',
    priority: 6
  }
];

const generatePricingEstimationPrompt = (data: FormData): string => {
  const method = data.analysisMethod as string;
  const goal = data.analysisGoal as string;
  
  let analysisInput = '';
  
  if (method === 'photos') {
    analysisInput = 'FOTOGRAFIE: Uživatel nahrál fotografie pro AI analýzu. Analyzuj stav, značku, model, rok, vybavení a viditelné závady z obrázků.';
  } else if (method === 'url') {
    analysisInput = `URL INZERÁTU: ${data.adUrl}
Načti a analyzuj inzerát z této URL. Extrahuj všechny dostupné informace o vozidle.`;
  } else {
    analysisInput = `POPIS VOZIDLA: ${data.vehicleInfo}`;
  }

  const goalText = {
    'koupit': 'CÍLEM je rozhodnout zda koupit - poskytni jasné doporučení ANO/NE s důvody',
    'prodat': 'CÍLEM je určit optimální prodejní cenu a strategii prodeje', 
    'trh': 'CÍLEM je zjistit aktuální tržní hodnotu a pozici na trhu',
    'vymena': 'CÍLEM je posoudit vhodnost pro výměnu a doporučit alternativy',
    'posouzeni': 'CÍLEM je obecné posouzení hodnoty a stavu vozidla'
  };

  return `Proveď KOMPLETNÍ HLOUBKOVOU AI ANALÝZU vozidla/produktu:

${analysisInput}

${goalText[goal as keyof typeof goalText]}

${data.budgetRange ? `ROZPOČET/OČEKÁVÁNÍ: ${data.budgetRange}` : ''}

POŽADOVANÁ ANALÝZA - musí být KOMPLETNÍ a HLOUBKOVÁ:

🔍 **1. IDENTIFIKACE A ZÁKLADNÍ ÚDAJE**
- Přesná identifikace (značka, model, verze, rok, motor)
- Technické parametry a vybavení
- Historie modelu a generace

💰 **2. CENOVÁ ANALÝZA**
- Aktuální tržní cena (rozmezí min-max)
- Porovnání s konkurencí
- Regionální cenové rozdíly
- Vývoj cen za posledních 12 měsíců

📊 **3. STAV A HODNOCENÍ**
- Posouzení stavu z dostupných informací
- Identifikace silných a slabých stránek
- Typické problémy tohoto modelu
- Odhad skutečného stavu (1-10)

🎯 **4. INVESTIČNÍ DOPORUČENÍ**
- Jasné doporučení: KOUPIT/NEKOUPIT nebo prodejní cena
- Důvody pro/proti rozhodnutí
- Rizika a příležitosti
- Vyjednávací prostor

📈 **5. TRŽNÍ POZICE**
- Pozice vůči konkurenci
- Rychlost prodeje na trhu
- Sezonní vlivy na cenu
- Budoucí vývoj hodnoty

⚠️ **6. SKRYTÉ NÁKLADY A RIZIKA**
- Očekávané náklady na opravy
- Pojistné a provozní náklady
- Ztráta hodnoty (odpisy)
- Právní a technická rizika

💡 **7. PRAKTICKÁ DOPORUČENÍ**
- Alternativní vozidla ve stejné kategorii
- Optimální timing pro nákup/prodej
- Financování a daňové aspekty
- Konkrétní next steps

Styl: Expertní, hloubkový, praktický s jasnými doporučeními
Formát: Strukturovaný s jasným závěrem a akčními kroky
Jazyk: Čeština
Délka: 600-800 slov (kompletní analýza)`;
};

export const pricingEstimationFunction: QuickFunction = {
  id: 'pricing-estimation',
  title: 'Cenový odhad / analýza',
  description: 'Ultra-rychlá AI analýza ceny a stavu vozidla jen z fotografií, URL inzerátu nebo popisu. Kompletní hloubková analýza trhu.',
  icon: <Brain className="w-4 h-4" />,
  image: '/cenove-odhady.png',
  category: 'auto-moto',
  tier: 'high',
  badge: 'AI Expert',
  formFields: pricingEstimationFields,
  generatePrompt: generatePricingEstimationPrompt,
  useCaseRelevance: ['ai_analyza', 'cenove_odhady', 'nakup_prodej'],
  roiScore: 10,
  creditCost: 8 // 0.8 Kč - pokročilá AI analýza s fotkami
}; 