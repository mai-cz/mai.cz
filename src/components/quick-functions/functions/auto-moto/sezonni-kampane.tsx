import { QuickFunction, FormField, FormData } from '../../types';
import { Calendar, Snowflake, Sun, Zap } from 'lucide-react';

const seasonalCampaignsFields: FormField[] = [
  {
    id: 'campaignSeason',
    label: 'Sezóna kampaně',
    type: 'select',
    required: true,
    options: [
      { label: '❄️ Zimní kampaň (říjen-únor)', value: 'zima' },
      { label: '🌸 Jarní kampaň (březen-květen)', value: 'jaro' },
      { label: '☀️ Letní kampaň (červen-srpen)', value: 'leto' },
      { label: '🍂 Podzimní kampaň (září-listopad)', value: 'podzim' },
      { label: '🎄 Vánoční akce', value: 'vanoce' },
      { label: '🎊 Novoroční akce', value: 'novy_rok' }
    ],
    placeholder: 'Vyberte sezónu',
    priority: 1
  },
  {
    id: 'businessType',
    label: 'Typ podnikání',
    type: 'select',
    required: true,
    options: [
      { label: '🚗 Prodej automobilů', value: 'prodej_aut' },
      { label: '🔧 Autoservis', value: 'autoservis' },
      { label: '🛞 Prodej pneumatik', value: 'pneumatiky' },
      { label: '🔩 Náhradní díly', value: 'nahradni_dily' },
      { label: '🏍️ Motocykly a skútry', value: 'motocykly' },
      { label: '🚛 Užitková vozidla', value: 'uzitkova' },
      { label: '🅿️ Autokomplexy', value: 'autokomplexy' }
    ],
    placeholder: 'Vyberte typ podnikání',
    priority: 2
  },
  {
    id: 'targetAudience',
    label: 'Cílová skupina',
    type: 'select',
    required: true,
    options: [
      { label: '👥 Běžní řidiči', value: 'bezni_ridici' },
      { label: '🏢 Podnikatelé a firmy', value: 'firmy' },
      { label: '👨‍👩‍👧‍👦 Rodiny s dětmi', value: 'rodiny' },
      { label: '👴 Senioři', value: 'seniori' },
      { label: '🏃‍♂️ Mladí řidiči', value: 'mladi' },
      { label: '🚗 Majitelé prémiových aut', value: 'premium' },
      { label: '🔧 Kutilové a mechanici', value: 'kutilove' }
    ],
    placeholder: 'Vyberte cílovou skupinu',
    priority: 3
  },
  {
    id: 'campaignGoal',
    label: 'Cíl kampaně',
    type: 'select',
    required: true,
    options: [
      { label: '💰 Zvýšení prodeje', value: 'prodej' },
      { label: '🧹 Vyprodání skladů', value: 'vyprodani' },
      { label: '👥 Získání nových zákazníků', value: 'novi_zakaznici' },
      { label: '🔄 Udržení stálých klientů', value: 'stali_klienti' },
      { label: '📈 Posílení značky', value: 'branding' },
      { label: '🏆 Konkurenční výhoda', value: 'konkurence' }
    ],
    placeholder: 'Hlavní cíl kampaně',
    priority: 4
  },
  {
    id: 'promotionType',
    label: 'Typ akce/slevy',
    type: 'textarea',
    required: true,
    placeholder: '20% sleva na zimní pneumatiky, výměna za staré, doprava zdarma...',
    description: 'Popište konkrétní nabídku nebo slevu',
    priority: 5
  },
  {
    id: 'urgencyFactor',
    label: 'Časová omezenost',
    type: 'select',
    required: true,
    options: [
      { label: '⚡ Pouze tento týden', value: 'tyden' },
      { label: '📅 Do konce měsíce', value: 'mesic' },
      { label: '🗓️ Celá sezóna', value: 'sezona' },
      { label: '🎯 Dokud zásoby nevydrží', value: 'zasoby' },
      { label: '🔥 Flash akce (1-3 dny)', value: 'flash' }
    ],
    placeholder: 'Jak dlouho akce trvá',
    priority: 6
  },
  {
    id: 'marketingChannels',
    label: 'Marketingové kanály',
    type: 'textarea',
    required: true,
    placeholder: 'Facebook, Instagram, Google Ads, e-maily, SMS, letáky, billboardy...',
    description: 'Kde chcete kampaň propagovat',
    priority: 7
  },
  {
    id: 'competitorAnalysis',
    label: 'Konkurenční analýza',
    type: 'textarea',
    required: false,
    placeholder: 'AutoMax nabízí 15% slevu, PneuServis má akci 2+1 zdarma...',
    description: 'Co nabízí konkurence v této době',
    priority: 8
  },
  {
    id: 'budget',
    label: 'Rozpočet kampaně',
    type: 'number',
    required: false,
    placeholder: '50000',
    description: 'Celkový rozpočet na kampaň v Kč',
    priority: 9
  },
  {
    id: 'specialFeatures',
    label: 'Speciální služby',
    type: 'textarea',
    required: false,
    placeholder: 'Mobilní servis, odvoz a přivoz, platba na splátky, záruka...',
    description: 'Dodatečné služby které nabízíte',
    priority: 10
  }
];

const generateSeasonalCampaignsPrompt = (data: FormData): string => {
  return `Vytvoř profesionální sezónní marketingovou kampaň pro auto/moto segment:

ZÁKLADNÍ PARAMETRY:
Sezóna: ${data.campaignSeason}
Typ podnikání: ${data.businessType}
Cílová skupina: ${data.targetAudience}
Cíl kampaně: ${data.campaignGoal}

NABÍDKA:
${data.promotionType}

ČASOVÉ OMEZENÍ: ${data.urgencyFactor}
KANÁLY: ${data.marketingChannels}
${data.budget ? `ROZPOČET: ${data.budget} Kč` : ''}

${data.competitorAnalysis ? `KONKURENCE:
${data.competitorAnalysis}` : ''}

${data.specialFeatures ? `SPECIÁLNÍ SLUŽBY:
${data.specialFeatures}` : ''}

Požadavky na kampaň:
1. Vytvoř atraktivní hlavní slogan kampaně
2. Napiš přesvědčivý text pro různé kanály
3. Definuj klíčové výhody pro zákazníka
4. Připrav call-to-action zprávy
5. Zahrň sezónní motivy a důvody nákupu
6. Vytvář pocit naléhavosti
7. Zdůrazni jedinečnost nabídky
8. Připrav varianty pro různé délky textu

Výstup by měl obsahovat:
- Hlavní slogan a motto kampaně
- Krátký text pro social media (Facebook/Instagram)
- Delší text pro e-mail marketing
- SMS zprávu pro zákazníky
- Text pro tiskové materiály
- Argumenty proti konkurenci

Styl: Přesvědčivý, sezónně laděný, akčně orientovaný
Jazyk: Čeština
Délka: Různé varianty 20-300 slov`;
};

export const seasonalCampaignsFunction: QuickFunction = {
  id: 'seasonal-campaigns',
  title: 'Sezónní marketingové kampaně',
  description: 'Generuje sezónní marketingové kampaně pro pneumatiky, servis, zimní vybavení a další auto/moto produkty',
  icon: <Calendar className="w-4 h-4" />,
  category: 'auto-moto',
  tier: 'high',
  badge: '📈 Marketing',
  formFields: seasonalCampaignsFields,
  generatePrompt: generateSeasonalCampaignsPrompt,
  useCaseRelevance: ['sezonni_marketing', 'pneumatiky', 'autoservisy']
}; 