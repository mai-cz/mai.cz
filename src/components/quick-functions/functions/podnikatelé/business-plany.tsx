import { QuickFunction, FormField, FormData } from '../../types';
import { FileText } from 'lucide-react';

export const businessPlanyFunction: QuickFunction = {
  id: 'business-plany',
  title: 'Business plány',
  description: 'Tvorba profesionálních obchodních plánů pro různé účely a typy podnikání',
  icon: <FileText className="w-4 h-4" />,
  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'podnikatelé',
  tier: 'top',
  badge: 'Podnikání',
  useCaseRelevance: ['startup', 'podnikatel', 'investor', 'business_plan'],
  formFields: [
    {
      id: 'typ_planu',
      type: 'select',
      label: 'Typ business plánu',
      placeholder: 'Vyberte typ plánu',
      required: true,
      options: [
        { label: 'Startup - nové podnikání', value: 'startup' },
        { label: 'Rozšíření stávajícího podnikání', value: 'rozsireni' },
        { label: 'Pro investory/financování', value: 'investori' },
        { label: 'Pro bankovní úvěr', value: 'uver' },
        { label: 'Pro granty a dotace', value: 'granty' },
        { label: 'Interní strategický plán', value: 'interni' },
        { label: 'Franchise podnikání', value: 'franchise' },
        { label: 'E-commerce projekt', value: 'ecommerce' },
        { label: 'Technologický startup', value: 'tech_startup' },
        { label: 'Sociální podnikání', value: 'socialni' }
      ]
    },
    {
      id: 'odvětví',
      type: 'select',
      label: 'Odvětví podnikání',
      placeholder: 'Vyberte odvětví',
      required: true,
      options: [
        { label: 'IT a technologie', value: 'it_technologie' },
        { label: 'E-commerce a online obchod', value: 'ecommerce' },
        { label: 'Maloobchod a retail', value: 'retail' },
        { label: 'Služby pro firmy (B2B)', value: 'b2b_sluzby' },
        { label: 'Služby pro spotřebitele (B2C)', value: 'b2c_sluzby' },
        { label: 'Výroba a průmysl', value: 'vyroba' },
        { label: 'Vzdělávání a kurzy', value: 'vzdelavani' },
        { label: 'Zdravotnictví a wellness', value: 'zdravotnictvi' },
        { label: 'Gastronomie a pohostinství', value: 'gastronomie' },
        { label: 'Nemovitosti', value: 'nemovitosti' },
        { label: 'Marketing a reklama', value: 'marketing' },
        { label: 'Kreativní služby', value: 'kreativni' },
        { label: 'Logistika a doprava', value: 'logistika' },
        { label: 'Finanční služby', value: 'finance' },
        { label: 'Jiné', value: 'jine' }
      ]
    },
    {
      id: 'název_projektu',
      type: 'text',
      label: 'Název projektu/firmy',
      placeholder: 'Zadejte název vašeho podnikatelského projektu',
      required: true
    },
    {
      id: 'popis_projektu',
      type: 'textarea',
      label: 'Popis projektu/služby',
      placeholder: 'Popište podrobně, co váš projekt nabízí, jaký problém řešíte...',
      required: true
    },
    {
      id: 'cílová_skupina',
      type: 'textarea',
      label: 'Cílová skupina',
      placeholder: 'Popište vaše potenciální zákazníky (demografické údaje, potřeby, chování...)',
      required: true
    },
    {
      id: 'konkurence',
      type: 'textarea',
      label: 'Analýza konkurence',
      placeholder: 'Popište hlavní konkurenty, jejich silné/slabé stránky, vaše konkurenční výhody...'
    },
    {
      id: 'obchodní_model',
      type: 'select',
      label: 'Obchodní model',
      placeholder: 'Jak budete vydělávat?',
      required: true,
      options: [
        { label: 'Přímý prodej produktů', value: 'primy_prodej' },
        { label: 'Předplatné (subscription)', value: 'predplatne' },
        { label: 'Freemium model', value: 'freemium' },
        { label: 'Licencování', value: 'licence' },
        { label: 'Provize z transakcí', value: 'provize' },
        { label: 'Reklamní model', value: 'reklama' },
        { label: 'Konzultační služby', value: 'konzultace' },
        { label: 'Kombinovaný model', value: 'kombinovany' },
        { label: 'Jiný', value: 'jiny' }
      ]
    },
    {
      id: 'investice_požadovaná',
      type: 'select',
      label: 'Požadovaná investice',
      placeholder: 'Kolik potřebujete investovat?',
      options: [
        { label: 'Do 100 000 Kč', value: 'do_100k' },
        { label: '100 000 - 500 000 Kč', value: '100k_500k' },
        { label: '500 000 Kč - 1 mil. Kč', value: '500k_1m' },
        { label: '1 - 5 mil. Kč', value: '1m_5m' },
        { label: '5 - 10 mil. Kč', value: '5m_10m' },
        { label: 'Nad 10 mil. Kč', value: 'nad_10m' },
        { label: 'Nespecifikováno', value: 'nespecifikovano' }
      ]
    },
    {
      id: 'tým',
      type: 'textarea',
      label: 'Tým a klíčové pozice',
      placeholder: 'Popište klíčové členy týmu, jejich zkušenosti, chybějící pozice...'
    },
    {
      id: 'časový_horizont',
      type: 'select',
      label: 'Časový horizont plánu',
      placeholder: 'Na jak dlouho plánujete?',
      required: true,
      options: [
        { label: '1 rok', value: '1_rok' },
        { label: '3 roky', value: '3_roky' },
        { label: '5 let', value: '5_let' },
        { label: 'Jiný', value: 'jiny' }
      ]
    },
    {
      id: 'geografické_působení',
      type: 'select',
      label: 'Geografické působení',
      placeholder: 'Kde chcete působit?',
      options: [
        { label: 'Místní trh (město/region)', value: 'mistni' },
        { label: 'Celá ČR', value: 'cr' },
        { label: 'ČR + Slovensko', value: 'cr_sk' },
        { label: 'Střední Evropa', value: 'stredni_evropa' },
        { label: 'Evropa', value: 'evropa' },
        { label: 'Globálně', value: 'globalne' },
        { label: 'Online bez omezení', value: 'online' }
      ]
    },
    {
      id: 'priority',
      type: 'multiselect',
      label: 'Klíčové priority',
      placeholder: 'Co je pro váš plán nejdůležitější?',
      options: [
        { label: 'Detailní finanční analýza', value: 'financni_analyza' },
        { label: 'Marketingová strategie', value: 'marketing' },
        { label: 'Analýza rizik', value: 'rizika' },
        { label: 'Plán růstu a škálování', value: 'rust' },
        { label: 'Analýza trhu', value: 'trh' },
        { label: 'Operační plán', value: 'operace' },
        { label: 'Technologické řešení', value: 'technologie' },
        { label: 'HR strategie', value: 'hr' },
        { label: 'Udržitelnost a ESG', value: 'udrzitelnost' }
      ]
    }
  ],
  generatePrompt: (inputs) => {
    const {
      typ_planu,
      odvětví,
      název_projektu,
      popis_projektu,
      cílová_skupina,
      konkurence,
      obchodní_model,
      investice_požadovaná,
      tým,
      časový_horizont,
      geografické_působení,
      priorities
    } = inputs;

    let prompt = `Vytvoř profesionální business plán pro projekt "${název_projektu}".

**Typ plánu:** ${typ_planu}
**Odvětví:** ${odvětví}
**Časový horizont:** ${časový_horizont}

**EXECUTIVE SUMMARY**
Začni stručným shrnutím celého projektu, klíčových příležitostí a finančních projekcí.

**1. POPIS PROJEKTU/FIRMY**
${popis_projektu}

**2. ANALÝZA TRHU A CÍLOVÉ SKUPINY**
Cílová skupina: ${cílová_skupina}
${geografické_působení ? `Geografické působení: ${geografické_působení}` : ''}

Proveď analýzu:
- Velikost trhu a jeho potenciál
- Trendy v odvětví
- Segmentace zákazníků
- Odhad poptávky

**3. KONKURENČNÍ ANALÝZA**
${konkurence ? `Současná situace: ${konkurence}` : 'Analyzuj hlavní konkurenty v odvětví.'}

Zahrň:
- Přímá a nepřímá konkurence
- SWOT analýza
- Konkurenční výhody
- Cenová strategie vs. konkurence

**4. OBCHODNÍ MODEL A STRATEGIE**
Obchodní model: ${obchodní_model}

Detailně rozpracuj:
- Revenue streams
- Cenová strategie  
- Distribuční kanály
- Partnerství a aliance`;

    if (priorities && priorities.includes('Marketingová strategie')) {
      prompt += `

**5. MARKETINGOVÁ STRATEGIE**
- Marketing mix (4P)
- Digitální marketing strategie
- Branding a komunikace
- Plán kampaní a rozpočet`;
    }

    if (tým) {
      prompt += `

**6. TÝM A ORGANIZACE**
Současný tým: ${tým}

Doplň:
- Organizační struktura
- Klíčové kompetence
- Plán náboru
- Odměňování a motivace`;
    }

    if (priorities && priorities.includes('Operační plán')) {
      prompt += `

**7. OPERAČNÍ PLÁN**
- Provozní procesy
- Technologie a systémy
- Dodavatelé a logistika
- Kvalita a standardy`;
    }

    prompt += `

**8. FINANČNÍ PLÁN A PROJEKCE**
${investice_požadovaná ? `Požadovaná investice: ${investice_požadovaná}` : ''}

Vytvoř detailní finanční model zahrnující:
- Počáteční investice a kapitálové požadavky
- Projekce tržeb na ${časový_horizont}
- Provozní náklady a cashflow
- Break-even analýza
- ROI a rentabilita
- Scénáře (optimistický, realistický, pesimistický)`;

    if (priorities && priorities.includes('Analýza rizik')) {
      prompt += `

**9. ANALÝZA RIZIK**
- Identifikace klíčových rizik
- Pravděpodobnost a dopad
- Mitigační strategie
- Kontingenční plány`;
    }

    if (priorities && priorities.includes('Plán růstu a škálování')) {
      prompt += `

**10. STRATEGIE RŮSTU**
- Milníky a KPI
- Plán expanze
- Škálování operací
- Exit strategie (pokud relevantní)`;
    }

    prompt += `

**IMPLEMENTAČNÍ PLÁN**
- Timeline klíčových aktivit
- Kritická cesta
- Zodpovědnosti a role
- Monitoring a reporting

**ZÁVĚR A DOPORUČENÍ**
Shrň klíčové faktory úspěchu a další kroky.

Plán piš v profesionálním tónu vhodném pro ${typ_planu.toLowerCase()}. Používej konkrétní čísla, data a realistické odhady. Struktura musí být přehledná s jasnými sekcemi a podsekcemi.`;

    return prompt;
  }
}; 