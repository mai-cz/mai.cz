import { QuickFunction, FormField, FormData } from '../../types';
import { Presentation } from 'lucide-react';

export const investorPitcheFunction: QuickFunction = {
  id: 'investor-pitche',
  title: 'Investor pitche',
  description: 'Přesvědčivé prezentace pro investory s fokusem na získání financování',
  icon: <Presentation className="w-4 h-4" />,
  category: 'podnikatelé',
  tier: 'top',
  badge: 'Investice',
  useCaseRelevance: ['startup', 'investor', 'fundraising', 'pitch'],
  formFields: [
    {
      id: 'typ_pitche',
      type: 'select',
      label: 'Typ investor pitche',
      placeholder: 'Vyberte účel prezentace',
      required: true,
      options: [
        { label: 'Elevator pitch (2-3 min)', value: 'elevator' },
        { label: 'Demo day (5-7 min)', value: 'demo_day' },
        { label: 'Investor meeting (10-15 min)', value: 'investor_meeting' },
        { label: 'Due diligence (detailní)', value: 'due_diligence' },
        { label: 'Seed round prezentace', value: 'seed' },
        { label: 'Series A/B prezentace', value: 'series_ab' },
        { label: 'Crowdfunding kampaň', value: 'crowdfunding' }
      ]
    },
    {
      id: 'fáze_startupu',
      type: 'select',
      label: 'Fáze startupu',
      placeholder: 'V jaké fázi se nacházíte?',
      required: true,
      options: [
        { label: 'Idea stage (koncept)', value: 'idea' },
        { label: 'Pre-seed (MVP)', value: 'pre_seed' },
        { label: 'Seed (raný produkt)', value: 'seed' },
        { label: 'Early stage (trakce)', value: 'early' },
        { label: 'Growth stage (škálování)', value: 'growth' },
        { label: 'Mature (ziskovost)', value: 'mature' }
      ]
    },
    {
      id: 'název_startupu',
      type: 'text',
      label: 'Název startupu',
      placeholder: 'Zadejte název vašeho startupu',
      required: true
    },
    {
      id: 'problém_řešení',
      type: 'textarea',
      label: 'Problém a řešení',
      placeholder: 'Jaký problém řešíte a jak? Proč je vaše řešení jedinečné?',
      required: true
    },
    {
      id: 'velikost_trhu',
      type: 'textarea',
      label: 'Velikost trhu',
      placeholder: 'TAM, SAM, SOM - popište velikost a potenciál trhu, cílové segmenty...'
    },
    {
      id: 'obchodní_model',
      type: 'select',
      label: 'Revenue model',
      placeholder: 'Jak vydělávate peníze?',
      required: true,
      options: [
        { label: 'SaaS/Subscription', value: 'saas' },
        { label: 'Marketplace/Platform', value: 'marketplace' },
        { label: 'Freemium model', value: 'freemium' },
        { label: 'E-commerce', value: 'ecommerce' },
        { label: 'Advertising model', value: 'advertising' },
        { label: 'Transaction fees', value: 'transaction' },
        { label: 'Licensing', value: 'licensing' },
        { label: 'Hardware sales', value: 'hardware' },
        { label: 'Consulting/Services', value: 'services' }
      ]
    },
    {
      id: 'trakce_metriky',
      type: 'textarea',
      label: 'Trakce a klíčové metriky',
      placeholder: 'Růst uživatelů, revenue, retention, CAC, LTV, MRR... Jaké máte výsledky?'
    },
    {
      id: 'konkurence',
      type: 'textarea',
      label: 'Konkurenční analýza',
      placeholder: 'Kdo jsou vaši konkurenti? Jaké máte konkurenční výhody? Proč vyhrájete?'
    },
    {
      id: 'tým',
      type: 'textarea',
      label: 'Tým a zkušenosti',
      placeholder: 'Představte klíčové členy týmu, jejich zkušenosti a expertise...',
      required: true
    },
    {
      id: 'fundraising_cíl',
      type: 'select',
      label: 'Cíl fundraisingu',
      placeholder: 'Kolik chcete získat?',
      required: true,
      options: [
        { label: 'Do 1 mil. Kč', value: 'do_1m' },
        { label: '1-5 mil. Kč', value: '1m_5m' },
        { label: '5-10 mil. Kč', value: '5m_10m' },
        { label: '10-25 mil. Kč', value: '10m_25m' },
        { label: '25-50 mil. Kč', value: '25m_50m' },
        { label: 'Nad 50 mil. Kč', value: 'nad_50m' }
      ]
    },
    {
      id: 'použití_kapitálu',
      type: 'textarea',
      label: 'Použití kapitálu',
      placeholder: 'Na co konkrétně použijete získané prostředky? (product development, marketing, hiring...)',
      required: true
    },
    {
      id: 'financní_projekce',
      type: 'textarea',
      label: 'Finanční projekce',
      placeholder: 'Revenue projekce na 3-5 let, break-even point, unit economics...'
    },
    {
      id: 'exit_strategie',
      type: 'select',
      label: 'Exit strategie',
      placeholder: 'Jak si investoři vydělají?',
      options: [
        { label: 'IPO', value: 'ipo' },
        { label: 'Akvizice (M&A)', value: 'acquisition' },
        { label: 'Management buyout', value: 'buyout' },
        { label: 'Dividend strategy', value: 'dividend' },
        { label: 'Zatím nespecifikováno', value: 'nespecifikovano' }
      ]
    },
    {
      id: 'rizika_mitigace',
      type: 'textarea',
      label: 'Rizika a mitigace',
      placeholder: 'Jaká vidíte hlavní rizika a jak je plánujete řešit?'
    },
    {
      id: 'typ_investora',
      type: 'select',
      label: 'Typ cílového investora',
      placeholder: 'Pro koho je pitch určen?',
      options: [
        { label: 'Angel investor', value: 'angel' },
        { label: 'VC fond', value: 'vc' },
        { label: 'Corporate VC', value: 'corporate_vc' },
        { label: 'Family office', value: 'family_office' },
        { label: 'Crowdfunding', value: 'crowdfunding' },
        { label: 'Government grant', value: 'grant' },
        { label: 'Strategic partner', value: 'strategic' }
      ]
    }
  ],
  generatePrompt: (inputs) => {
    const {
      typ_pitche,
      fáze_startupu,
      název_startupu,
      problém_řešení,
      velikost_trhu,
      obchodní_model,
      trakce_metriky,
      konkurence,
      tým,
      fundraising_cíl,
      použití_kapitálu,
      financní_projekce,
      exit_strategie,
      rizika_mitigace,
      typ_investora
    } = inputs;

    let prompt = `Vytvoř přesvědčivý investor pitch pro startup "${název_startupu}".

**Typ prezentace:** ${typ_pitche}
**Fáze startupu:** ${fáze_startupu}
**Cílový investor:** ${typ_investora || 'General investor'}
**Fundraising cíl:** ${fundraising_cíl}

**STRUKTURA INVESTOR PITCHE:**

**1. HOOK & COMPANY INTRO (1 slide)**
- Silný opening statement
- Název a krátký popis startupu
- Vision statement

**2. PROBLÉM (1-2 slides)**
${problém_řešení ? `Současná situace: ${problém_řešení}` : 'Definuj bolest point, kterou řešíte.'}

Zahrň:
- Velikost a urgentnost problému
- Kdo je dotčen a jak moc
- Současná neuspokojivá řešení

**3. ŘEŠENÍ & PRODUKT (2 slides)**
- Jak elegantně řešíte problém
- Klíčové funkce a benefits
- Demo nebo screenshots (pokud máte)
- Unique value proposition

**4. MARKET OPPORTUNITY (1-2 slides)**
${velikost_trhu ? `Analýza trhu: ${velikost_trhu}` : 'Analyzuj TAM, SAM, SOM.'}

- Total Addressable Market
- Market trends a růstové faktory
- Go-to-market strategie

**5. BUSINESS MODEL (1 slide)**
Revenue model: ${obchodní_model}

- Jak vydělávate peníze
- Pricing strategy
- Unit economics (CAC, LTV)
- Revenue streams`;

    if (trakce_metriky) {
      prompt += `

**6. TRAKCE & METRIKY (1-2 slides)**
Současné výsledky: ${trakce_metriky}

Doplň:
- Klíčové milníky dosažené
- Growth rate a trendy
- Customer testimonials
- Key partnerships`;
    }

    if (konkurence) {
      prompt += `

**7. KONKURENCE & COMPETITIVE ADVANTAGE (1 slide)**
Konkurenční situace: ${konkurence}

- Positioning matrix
- Competitive moat
- Why you will win`;
    }

    prompt += `

**8. TÝM (1 slide)**
${tým}

Zdůrazni:
- Track record a expertise
- Previous exits nebo úspěchy
- Complementarity týmu
- Advisory board

**9. FINANČNÍ PROJEKCE (1-2 slides)**
${financní_projekce ? `Projekce: ${financní_projekce}` : 'Vytvoř realistické 3-5 letý forecast.'}

- Revenue growth
- Path to profitability
- Key assumptions
- Sensitivity analysis`;

    prompt += `

**10. FUNDRAISING (1 slide)**
- Částka: ${fundraising_cíl}
- Use of funds: ${použití_kapitálu}
- Milníky, kterých dosáhnete
- Timeline fundraisingu

**11. ASK & NEXT STEPS (1 slide)**
- Konkrétní ask
- Co potřebujete od investorů
- Timeline a proces
- Contact information`;

    if (exit_strategie && exit_strategie !== 'nespecifikovano') {
      prompt += `

**12. EXIT STRATEGY (optional)**
Exit plán: ${exit_strategie}
- Potential acquirers
- Market precedents
- Expected timeline`;
    }

    if (rizika_mitigace) {
      prompt += `

**APPENDIX: RISKS & MITIGATION**
${rizika_mitigace}`;
    }

    prompt += `

**PREZENTAČNÍ TIPS:**
- Každý slide max 6 bullet points
- Používej storytelling a emoce
- Konkrétní čísla a data
- Vizuály převažují nad textem
- Anticipuj otázky investorů
- Procvič timing a flow

**TONE:** Sebevědomý ale ne arogantní. Vášnivý ale založený na datech. Ambiciózní ale realistický.

Pitch strukturuj pro ${typ_pitche} - odpovídající délka a detail. Zaměř se na ${typ_investora} specifické priority a concerns.`;

    return prompt;
  }
}; 