import { QuickFunction, FormField, FormData } from '../../types';
import { Target } from 'lucide-react';

export const marketingStrategieFunction: QuickFunction = {
  id: 'marketing-strategie',
  title: 'Marketing strategie',
  description: 'Komplexní marketing strategie a plány pro brand building a customer acquisition',
  icon: <Target className="w-4 h-4" />,
  category: 'podnikatelé',
  tier: 'high',
  badge: 'Marketing',
  useCaseRelevance: ['marketing', 'cmo', 'brand_strategy', 'customer_acquisition'],
  formFields: [
    {
      id: 'typ_strategie',
      type: 'select',
      label: 'Typ marketing strategie',
      placeholder: 'Vyberte typ strategie',
      required: true,
      options: [
        { label: 'Go-to-market strategie', value: 'go_to_market' },
        { label: 'Brand strategy', value: 'brand' },
        { label: 'Digital marketing strategy', value: 'digital' },
        { label: 'Content marketing strategy', value: 'content' },
        { label: 'Product launch strategy', value: 'product_launch' },
        { label: 'Customer acquisition strategy', value: 'acquisition' },
        { label: 'Customer retention strategy', value: 'retention' },
        { label: 'Market penetration strategy', value: 'penetration' },
        { label: 'Rebranding strategy', value: 'rebrand' },
        { label: 'International expansion', value: 'expansion' }
      ]
    },
    {
      id: 'fáze_business',
      type: 'select',
      label: 'Fáze podnikání',
      placeholder: 'V jaké fázi se nacházíte?',
      required: true,
      options: [
        { label: 'Pre-launch (před uvedením)', value: 'pre_launch' },
        { label: 'Startup (early stage)', value: 'startup' },
        { label: 'Growth stage', value: 'growth' },
        { label: 'Mature business', value: 'mature' },
        { label: 'Pivot/restart', value: 'pivot' }
      ]
    },
    {
      id: 'název_produktu',
      type: 'text',
      label: 'Název produktu/služby/firmy',
      placeholder: 'Zadejte název produktu nebo firmy',
      required: true
    },
    {
      id: 'popis_produktu',
      type: 'textarea',
      label: 'Popis produktu/služby',
      placeholder: 'Co nabízíte? Jaký problém řešíte? Jaké jsou klíčové benefity?',
      required: true
    },
    {
      id: 'cílová_skupina',
      type: 'textarea',
      label: 'Cílová skupina (personas)',
      placeholder: 'Popište detailně vaše ideální zákazníky - demografika, psychografika, behavior patterns...',
      required: true
    },
    {
      id: 'trh_a_konkurence',
      type: 'textarea',
      label: 'Trh a konkurenční analýza',
      placeholder: 'Velikost trhu, hlavní konkurenti, vaše positioning, competitive advantages...'
    },
    {
      id: 'rozpočet',
      type: 'select',
      label: 'Marketing rozpočet',
      placeholder: 'Kolik máte na marketing?',
      options: [
        { label: 'Minimální (do 50k/měsíc)', value: 'minimal' },
        { label: 'Malý (50k-200k/měsíc)', value: 'small' },
        { label: 'Střední (200k-500k/měsíc)', value: 'medium' },
        { label: 'Velký (500k-1M/měsíc)', value: 'large' },
        { label: 'Enterprise (1M+/měsíc)', value: 'enterprise' },
        { label: 'Neurčeno', value: 'unspecified' }
      ]
    },
    {
      id: 'cíle_kpis',
      type: 'textarea',
      label: 'Marketing cíle a KPIs',
      placeholder: 'Jaké jsou vaše hlavní marketing cíle? Brand awareness, leads, sales, retention... Konkrétní čísla?',
      required: true
    },
    {
      id: 'časový_rámec',
      type: 'select',
      label: 'Časový rámec strategie',
      placeholder: 'Na jak dlouho plánujete?',
      required: true,
      options: [
        { label: '3 měsíce (quick wins)', value: '3_mesice' },
        { label: '6 měsíců', value: '6_mesicu' },
        { label: '1 rok', value: '1_rok' },
        { label: '2-3 roky (dlouhodobá)', value: '2_3_roky' }
      ]
    },
    {
      id: 'preferované_kanály',
      type: 'select',
      label: 'Preferované marketing kanály',
      placeholder: 'Které kanály chcete využívat?',
      options: [
        { label: 'Digital first (online zaměření)', value: 'digital' },
        { label: 'Traditional + digital mix', value: 'mixed' },
        { label: 'B2B channels', value: 'b2b' },
        { label: 'Social media heavy', value: 'social' },
        { label: 'Content marketing focus', value: 'content' },
        { label: 'Paid advertising focus', value: 'paid' },
        { label: 'PR a events', value: 'pr_events' },
        { label: 'Partnership marketing', value: 'partnerships' }
      ]
    },
    {
      id: 'brand_positioning',
      type: 'textarea',
      label: 'Current brand positioning',
      placeholder: 'Jak se aktuálně pozicionujete? Jaká je vaše brand personality a value proposition?'
    },
    {
      id: 'customer_journey',
      type: 'textarea',
      label: 'Customer journey insights',
      placeholder: 'Co víte o cestě vašich zákazníků? Touchpointy, pain pointy, decision factors...'
    },
    {
      id: 'specifické_výzvy',
      type: 'textarea',
      label: 'Specifické výzvy/problémy',
      placeholder: 'Jaké marketing challenges řešíte? Co vám nejde? Kde potřebujete pomoc?'
    },
    {
      id: 'týmové_zdroje',
      type: 'select',
      label: 'Marketing tým/zdroje',
      placeholder: 'Jaké máte marketing zdroje?',
      options: [
        { label: 'Solo founder/owner', value: 'solo' },
        { label: 'Malý tým (2-3 lidé)', value: 'small_team' },
        { label: 'Dedikovaný marketing tým', value: 'dedicated' },
        { label: 'External agencies', value: 'agencies' },
        { label: 'Mix internal + external', value: 'mixed_team' }
      ]
    },
    {
      id: 'prioritní_oblasti',
      type: 'select',
      label: 'Prioritní oblast pro zlepšení',
      placeholder: 'Na co se chcete zaměřit nejvíce?',
      options: [
        { label: 'Brand awareness', value: 'awareness' },
        { label: 'Lead generation', value: 'leads' },
        { label: 'Conversion optimization', value: 'conversion' },
        { label: 'Customer retention', value: 'retention' },
        { label: 'Market education', value: 'education' },
        { label: 'Competitive differentiation', value: 'differentiation' },
        { label: 'Customer acquisition cost', value: 'cac_optimization' }
      ]
    }
  ],
  generatePrompt: (inputs) => {
    const {
      typ_strategie,
      fáze_business,
      název_produktu,
      popis_produktu,
      cílová_skupina,
      trh_a_konkurence,
      rozpočet,
      cíle_kpis,
      časový_rámec,
      preferované_kanály,
      brand_positioning,
      customer_journey,
      specifické_výzvy,
      týmové_zdroje,
      prioritní_oblasti
    } = inputs;

    let prompt = `Vytvoř strategickou marketing strategii pro "${název_produktu}".

**Typ strategie:** ${typ_strategie}
**Business fáze:** ${fáze_business}
**Časový rámec:** ${časový_rámec}
**Rozpočet:** ${rozpočet || 'Nespecifikován'}
**Prioritní oblast:** ${prioritní_oblasti || 'Obecné zlepšení'}

**EXECUTIVE SUMMARY**
Shrň klíčové strategické směry a očekávané výsledky.

**1. SITUAČNÍ ANALÝZA**

**Produkt/Služba:**
${popis_produktu}

**Cílové skupiny:**
${cílová_skupina}

**Trh a konkurence:**
${trh_a_konkurence || 'Analyzuj competitive landscape a market opportunities.'}

${brand_positioning ? `**Current brand positioning:** ${brand_positioning}` : ''}

${customer_journey ? `**Customer journey insights:** ${customer_journey}` : ''}

${specifické_výzvy ? `**Klíčové výzvy:** ${specifické_výzvy}` : ''}

**2. STRATEGIC FRAMEWORK**

**Marketing cíle a KPIs:**
${cíle_kpis}

Konkretizuj SMART cíle:
- Brand awareness metrics
- Lead generation targets  
- Conversion rate goals
- Customer acquisition targets
- Revenue attribution goals
- Customer lifetime value targets`;

    if (typ_strategie === 'go_to_market') {
      prompt += `

**3. GO-TO-MARKET STRATEGIE**
- Market entry strategy
- Product-market fit validation
- Pricing strategy
- Distribution channels
- Sales enablement
- Launch timeline
- Success metrics`;
    }

    if (typ_strategie === 'brand') {
      prompt += `

**3. BRAND STRATEGY**
- Brand positioning statement
- Brand personality a values
- Visual identity guidelines
- Brand voice a tone
- Brand differentiation
- Brand experience design
- Brand measurement framework`;
    }

    if (typ_strategie === 'digital') {
      prompt += `

**3. DIGITAL MARKETING STRATEGY**
- Digital ecosystem mapping
- Website/e-commerce optimization
- SEO/SEM strategy
- Social media strategy
- Email marketing
- Marketing automation
- Analytics a measurement`;
    }

    prompt += `

**4. CUSTOMER PERSONAS & SEGMENTATION**
Detailní profily na základě: ${cílová_skupina}

Pro každou personu:
- Demographics a psychographics
- Pain points a motivace
- Media consumption habits
- Buying journey mapping
- Preferred communication channels
- Key messaging

**5. COMPETITIVE POSITIONING**
- Competitive analysis matrix
- Differentiation strategy
- Value proposition refinement
- Market gaps identification
- Competitive response plan

**6. MARKETING MIX STRATEGY (4P+)**

**Product:** Features, benefits, USP refinement
**Price:** Pricing strategy a positioning
**Place:** Distribution channels a partnerships  
**Promotion:** Communication strategy`;

    if (preferované_kanály) {
      prompt += `

**7. CHANNEL STRATEGY**
Fokus na: ${preferované_kanály}

Pro každý kanál:
- Objectives a KPIs
- Target audience
- Content strategy
- Budget allocation
- Success metrics
- Timeline`;
    } else {
      prompt += `

**7. CHANNEL STRATEGY**
- Paid media strategy (PPC, social ads)
- Owned media (website, email, apps)
- Earned media (PR, influencers, reviews)
- Content marketing
- Social media marketing
- Partnership marketing
- Events a experiential`;
    }

    prompt += `

**8. CONTENT STRATEGY**
- Content pillars a themes
- Content calendar framework
- Content types a formats
- SEO content strategy
- Social content strategy
- Thought leadership content
- User-generated content

**9. CUSTOMER ACQUISITION FUNNEL**
- Awareness stage tactics
- Consideration stage nurturing
- Decision stage conversion
- Onboarding a activation
- Retention a loyalty programs
- Referral programs

**10. BUDGET ALLOCATION & ROI**
${rozpočet ? `Rozpočet: ${rozpočet}` : 'Navrhni optimální budget allocation.'}

- Channel budget breakdown
- Cost per acquisition targets
- Marketing qualified leads costs
- Customer lifetime value projections
- ROI expectations po kanálech

**11. IMPLEMENTATION ROADMAP**
Časový rámec: ${časový_rámec}

**Fáze 1 (První měsíc):**
- Quick wins a foundational setup

**Fáze 2 (2-3 měsíc):**
- Core campaigns a content creation

**Fáze 3 (4-6 měsíc):**
- Optimization a scaling

**Long-term (6+ měsíců):**
- Advanced strategies a innovation`;

    if (týmové_zdroje) {
      prompt += `

**12. RESOURCE PLANNING**
Současné zdroje: ${týmové_zdroje}

- Team structure recommendations
- Skill gaps identification
- External vs. internal capabilities
- Training a development needs
- Tool stack recommendations`;
    }

    prompt += `

**13. MEASUREMENT & ANALYTICS**
- KPI dashboard design
- Attribution modeling
- A/B testing framework
- Performance tracking cadence
- Reporting structure
- Optimization process

**14. RISK MANAGEMENT**
- Market risks a mitigation
- Competitive threats
- Budget contingencies
- Performance scenarios
- Pivot strategies

**15. SUCCESS FACTORS & NEXT STEPS**
- Critical success factors
- Key milestones
- Review cadence
- Optimization opportunities
- Scale-up plans`;

    if (prioritní_oblasti === 'awareness') {
      prompt += `

**BRAND AWARENESS FOCUS:**
- PR a earned media strategy
- Influencer partnerships
- Content thought leadership
- Event marketing
- Brand measurement tactics`;
    }

    if (prioritní_oblasti === 'leads') {
      prompt += `

**LEAD GENERATION FOCUS:**
- Lead magnet strategy
- Landing page optimization
- Marketing automation workflows
- Lead scoring a qualification
- Sales handoff process`;
    }

    if (prioritní_oblasti === 'conversion') {
      prompt += `

**CONVERSION OPTIMIZATION FOCUS:**
- Funnel analysis a optimization
- User experience improvements
- A/B testing strategy
- Personalization tactics
- Cart abandonment solutions`;
    }

    prompt += `

**TONE & APPROACH:**
Strategie by měla být actionable, data-driven a přizpůsobená ${fáze_business} fázi business. Zaměř se na ${prioritní_oblasti} jako hlavní prioritu. Poskytni konkrétní taktics a timelines, ne jen obecné rady.`;

    return prompt;
  }
}; 