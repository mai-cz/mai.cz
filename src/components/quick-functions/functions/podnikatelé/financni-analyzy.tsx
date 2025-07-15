import { QuickFunction, FormField, FormData } from '../../types';
import { BarChart3 } from 'lucide-react';

export const financniAnalyzyFunction: QuickFunction = {
  id: 'financni-analyzy',
  title: 'Finanční analýzy',
  description: 'Detailní finanční analýzy, reporty a dashboardy pro business rozhodování',
  icon: <BarChart3 className="w-4 h-4" />,
  category: 'podnikatelé',
  tier: 'high',
  badge: 'Finance',
  useCaseRelevance: ['financni_analyza', 'cfo', 'business_intelligence', 'reporting'],
  formFields: [
    {
      id: 'typ_analyzy',
      type: 'select',
      label: 'Typ finanční analýzy',
      placeholder: 'Vyberte typ analýzy',
      required: true,
      options: [
        { label: 'Analýza ziskovosti', value: 'ziskovost' },
        { label: 'Cash flow analýza', value: 'cashflow' },
        { label: 'Break-even analýza', value: 'breakeven' },
        { label: 'ROI/ROE analýza', value: 'roi' },
        { label: 'Rozpočet vs. skutečnost', value: 'budget_vs_actual' },
        { label: 'Trend analýza', value: 'trend' },
        { label: 'Ratio analýza', value: 'ratio' },
        { label: 'Nákladová analýza', value: 'naklady' },
        { label: 'Cenová analýza', value: 'pricing' },
        { label: 'Forecast a projekce', value: 'forecast' },
        { label: 'Investiční analýza', value: 'investicni' },
        { label: 'Finanční zdraví firmy', value: 'financial_health' }
      ]
    },
    {
      id: 'účel_analýzy',
      type: 'select',
      label: 'Účel analýzy',
      placeholder: 'K čemu analýzu používáte?',
      required: true,
      options: [
        { label: 'Strategické rozhodování', value: 'strategicke' },
        { label: 'Investor reporting', value: 'investor' },
        { label: 'Board presentation', value: 'board' },
        { label: 'Bankovní úvěr', value: 'uver' },
        { label: 'Interní monitoring', value: 'monitoring' },
        { label: 'Audit preparation', value: 'audit' },
        { label: 'M&A due diligence', value: 'ma' },
        { label: 'Grant application', value: 'grant' },
        { label: 'Daňové optimalizace', value: 'dane' }
      ]
    },
    {
      id: 'název_firmy',
      type: 'text',
      label: 'Název firmy/projektu',
      placeholder: 'Zadejte název firmy pro kterou děláte analýzu',
      required: true
    },
    {
      id: 'odvětví',
      type: 'select',
      label: 'Odvětví',
      placeholder: 'V jakém odvětví působíte?',
      required: true,
      options: [
        { label: 'SaaS/Software', value: 'saas' },
        { label: 'E-commerce', value: 'ecommerce' },
        { label: 'Manufacturing', value: 'manufacturing' },
        { label: 'Retail', value: 'retail' },
        { label: 'Services', value: 'services' },
        { label: 'Healthcare', value: 'healthcare' },
        { label: 'Fintech', value: 'fintech' },
        { label: 'Real Estate', value: 'realestate' },
        { label: 'Food & Beverage', value: 'food' },
        { label: 'Technology', value: 'technology' },
        { label: 'Consulting', value: 'consulting' },
        { label: 'Media & Marketing', value: 'media' }
      ]
    },
    {
      id: 'velikost_firmy',
      type: 'select',
      label: 'Velikost firmy',
      placeholder: 'Kolik má firma zaměstnanců?',
      options: [
        { label: 'Startup (1-10)', value: 'startup' },
        { label: 'Malá firma (11-50)', value: 'mala' },
        { label: 'Střední firma (51-250)', value: 'stredni' },
        { label: 'Velká firma (250+)', value: 'velka' }
      ]
    },
    {
      id: 'časové_období',
      type: 'select',
      label: 'Časové období analýzy',
      placeholder: 'Za jaké období analyzujete?',
      required: true,
      options: [
        { label: 'Měsíční data', value: 'mesicni' },
        { label: 'Čtvrtletní data', value: 'ctvrtletni' },
        { label: 'Roční data', value: 'rocni' },
        { label: 'Historické trendy (3+ roky)', value: 'historicke' },
        { label: 'Forecast (budoucí)', value: 'forecast' }
      ]
    },
    {
      id: 'klíčové_metriky',
      type: 'textarea',
      label: 'Klíčové finanční data',
      placeholder: 'Zadejte hlavní finanční údaje: tržby, náklady, zisk, cash flow, aktiva, závazky...',
      required: true
    },
    {
      id: 'konkrétní_otázky',
      type: 'textarea',
      label: 'Specifické otázky/problémy',
      placeholder: 'Jaké konkrétní otázky chcete řešit? Na co se zaměřit?'
    },
    {
      id: 'benchmarking',
      type: 'textarea',
      label: 'Benchmarking data',
      placeholder: 'Máte data konkurentů nebo odvětvové průměry pro srovnání?'
    },
    {
      id: 'cílová_skupina',
      type: 'select',
      label: 'Pro koho je analýza určena?',
      placeholder: 'Kdo bude výsledky číst?',
      options: [
        { label: 'Vedení firmy/CEO', value: 'vedeni' },
        { label: 'Investoři', value: 'investori' },
        { label: 'Board of Directors', value: 'board' },
        { label: 'CFO/Finance tým', value: 'finance' },
        { label: 'Bankéři', value: 'bank' },
        { label: 'Auditory', value: 'audit' },
        { label: 'Interní management', value: 'management' }
      ]
    },
    {
      id: 'formát_výstupu',
      type: 'select',
      label: 'Preferovaný formát',
      placeholder: 'V jakém formátu chcete výstup?',
      options: [
        { label: 'Executive summary', value: 'executive' },
        { label: 'Detailní report', value: 'detailni' },
        { label: 'Dashboard/KPI přehled', value: 'dashboard' },
        { label: 'Prezentace/slides', value: 'prezentace' },
        { label: 'Tabulkový formát', value: 'tabulka' }
      ]
    },
    {
      id: 'priority_analýzy',
      type: 'select',
      label: 'Hlavní priorita',
      placeholder: 'Co je nejdůležitější?',
      options: [
        { label: 'Identifikace problémů', value: 'problemy' },
        { label: 'Hledání příležitostí', value: 'prilezitosti' },
        { label: 'Optimalizace nákladů', value: 'optimalizace' },
        { label: 'Růstová strategie', value: 'rust' },
        { label: 'Risk management', value: 'rizika' },
        { label: 'Performance monitoring', value: 'performance' }
      ]
    }
  ],
  generatePrompt: (inputs) => {
    const {
      typ_analyzy,
      účel_analýzy,
      název_firmy,
      odvětví,
      velikost_firmy,
      časové_období,
      klíčové_metriky,
      konkrétní_otázky,
      benchmarking,
      cílová_skupina,
      formát_výstupu,
      priority_analýzy
    } = inputs;

    let prompt = `Vytvoř profesionální finanční analýzu pro "${název_firmy}".

**Typ analýzy:** ${typ_analyzy}
**Účel:** ${účel_analýzy}
**Odvětví:** ${odvětví}
**Časové období:** ${časové_období}
**Cílová skupina:** ${cílová_skupina || 'Management'}
**Formát:** ${formát_výstupu || 'Detailní report'}

**EXECUTIVE SUMMARY**
Shrň klíčové findings a doporučení na 1-2 odstavce.

**1. METODOLOGIE A DATA**
- Popis použitých dat a zdrojů
- Časové období analýzy
- Omezení a předpoklady

**2. KLÍČOVÁ FINANČNÍ DATA**
${klíčové_metriky}

Zpracuj data do přehledných kategorií:
- Revenue streams a jejich vývoj
- Cost structure breakdown  
- Profitability metrics
- Cash flow komponenty
- Balance sheet pozice`;

    if (typ_analyzy === 'ziskovost') {
      prompt += `

**3. ANALÝZA ZISKOVOSTI**
- Gross margin analýza
- Operating margin trends
- Net profit margin
- EBITDA analýza
- Contribution margin by product/service
- Break-even analysis`;
    }

    if (typ_analyzy === 'cashflow') {
      prompt += `

**3. CASH FLOW ANALÝZA**
- Operating cash flow trends
- Free cash flow calculation
- Working capital analýza
- Cash conversion cycle
- Seasonal patterns
- Cash burn rate (pro startupy)`;
    }

    if (typ_analyzy === 'roi') {
      prompt += `

**3. ROI/ROE ANALÝZA**
- Return on Investment calculation
- Return on Equity trends
- Return on Assets
- ROIC (Return on Invested Capital)
- Benchmark protiv odvětví
- Value creation analýza`;
    }

    if (typ_analyzy === 'ratio') {
      prompt += `

**3. RATIO ANALÝZA**
- Liquidity ratios (current, quick, cash)
- Profitability ratios (ROE, ROA, margins)
- Efficiency ratios (turnover ratios)
- Leverage ratios (debt-to-equity, etc.)
- Market ratios (pokud relevantní)`;
    }

    if (benchmarking) {
      prompt += `

**4. BENCHMARKING A POROVNÁNÍ**
Benchmarking data: ${benchmarking}

- Porovnání s odvětvovými průměry
- Competitive positioning
- Best practices identifikace
- Performance gaps analýza`;
    }

    if (konkrétní_otázky) {
      prompt += `

**5. SPECIFICKÉ ANALÝZY**
Řešené otázky: ${konkrétní_otázky}

Detailní rozbor podle zadaných otázek.`;
    }

    prompt += `

**6. TRENDY A VZORCE**
- Historické trendy
- Seasonality patterns
- Growth rates
- Volatilita analýza
- Inflection points`;

    if (priority_analýzy === 'problemy') {
      prompt += `

**7. IDENTIFIKACE PROBLÉMŮ**
- Červené vlajky ve financích
- Areas of concern
- Root cause analýza
- Impact assessment`;
    }

    if (priority_analýzy === 'prilezitosti') {
      prompt += `

**7. PŘÍLEŽITOSTI PRO ZLEPŠENÍ**
- Revenue enhancement možnosti
- Cost reduction areas
- Efficiency improvements
- Strategic initiatives`;
    }

    prompt += `

**8. RISK ASSESSMENT**
- Finanční rizika
- Market risks
- Operational risks
- Mitigation strategies

**9. FORECAST A PROJEKCE**
- Short-term forecast (3-6 měsíců)
- Scenario analysis (best/worst/realistic)
- Key assumptions
- Sensitivity analýza

**10. DOPORUČENÍ A AKČNÍ PLÁN**
- Prioritized recommendations
- Implementation timeline
- Expected impact quantification
- Success metrics

**11. MONITORING DASHBOARD**
Návrh KPI pro ongoing monitoring:
- Key financial metrics
- Early warning indicators
- Reporting frequency
- Responsible parties`;

    if (formát_výstupu === 'dashboard') {
      prompt += `

**DASHBOARD DESIGN**
- Top-level KPIs (4-6 metrics)
- Trend charts (line graphs)
- Comparison charts (bar/column)
- Red/amber/green indicators
- Drill-down capabilities`;
    }

    if (formát_výstupu === 'executive') {
      prompt += `

Zkrať celou analýzu na executive summary formát:
- Max 2 stránky
- Bullet points
- Klíčové grafy
- Clear action items`;
    }

    prompt += `

**PRESENTATION NOTES:**
- Používej konkrétní čísla a procenta
- Visualizuj data pomocí grafů/tabulek
- Zdůrazni actionable insights
- Kontextualizuj pro ${odvětví} odvětví
- Adjust complexity pro ${cílová_skupina}

Analýzu strukturuj profesionálně s clear storyline a data-driven závěry. Zaměř se na ${priority_analýzy} jako hlavní prioritu.`;

    return prompt;
  }
}; 