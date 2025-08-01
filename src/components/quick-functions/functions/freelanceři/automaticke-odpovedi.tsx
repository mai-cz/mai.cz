import { QuickFunction, FormField, FormData } from '../../types';
import { MessageCircle } from 'lucide-react';

const automaticResponsesFields: FormField[] = [
  {
    id: 'clientInquiry',
    label: 'Zkopírujte dotaz klienta',
    type: 'textarea',
    required: true,
    placeholder: 'Ahoj, potřebujeme web pro náš e-shop. Kolik to bude stát a jak dlouho to bude trvat? Můžete poslat portfolio?',
    description: 'Jen zkopírujte celý dotaz klienta - AI automaticky rozpozná o co jde',
    priority: 1
  },
  {
    id: 'serviceBasics',
    label: 'Rychlé info o službě/projektu',
    type: 'text',
    required: true,
    placeholder: 'Webdev React/Node.js, 150-300 hodin, 50 000 - 100 000 Kč',
    description: 'Stačí základní údaje: typ služby, časový odhad, cenové pásmo',
    priority: 2
  },
  {
    id: 'responseStyle',
    label: 'Styl odpovědi',
    type: 'select',
    required: true,
    options: [
      { label: '🤝 Přátelský a otevřený', value: 'pratelsky' },
      { label: '💼 Profesionální business', value: 'profesionalni' },
      { label: '⚡ Rychlý a efektivní', value: 'strucny' },
      { label: '🏆 Expertní technický', value: 'expertni' }
    ],
    placeholder: 'Jak chcete odpovídat',
    priority: 3
  },
  {
    id: 'additionalInfo',
    label: 'Doplňující informace (volitelné)',
    type: 'textarea',
    required: false,
    placeholder: 'Portfolio ukázky, dostupnost, proces práce, výhody spolupráce...',
    description: 'Jakékoli další informace, které chcete do odpovědi zahrnout',
    priority: 4
  }
];

function generateAutomaticResponsesPrompt(data: FormData): string {
  return `Jsi EXPERT na automatické odpovědi klientům ve freelancingu. Tvým úkolem je vytvořit PERFEKTNÍ odpověď na dotaz klienta.

**DOTAZ KLIENTA:**
${data.clientInquiry}

**SLUŽBA/PROJEKT:**
${data.serviceBasics}

**STYL ODPOVĚDI:** ${data.responseStyle}

${data.additionalInfo ? `**DALŠÍ INFORMACE:**
${data.additionalInfo}` : ''}

**TVŮJ ÚKOL:**
1. Automaticky rozpoznej O CO SE KLIENT PTÁ
2. Odpověz PŘESNĚ na jeho dotaz
3. Buď ${data.responseStyle === 'pratelsky' ? 'přátelský a dostupný' : data.responseStyle === 'profesionalni' ? 'profesionální a důvěryhodný' : data.responseStyle === 'strucny' ? 'rychlý a konkrétní' : 'expertní a technický'}
4. Motivuj ho k AKCI (schůzka, call, detailní brief)
5. Zmiň VÝHODY spolupráce s vámi

**STRUKTURA ODPOVĚDI:**
✅ Pozdrav + poděkování za zájem
✅ Zodpovězení VŠECH otázek z dotazu
✅ Doplnění užitečných informací o procesu
✅ Zvýraznění výhod a zkušeností
✅ Návrh konkrétního dalšího kroku
✅ Kontakt a dostupnost

**DŮLEŽITÉ:**
- Odpověz PŘESNĚ na to, na co se ptá
- Buď konkrétní ohledně cen a časů
- Vytvoř důvěru a odbornost
- Motivuj k osobní schůzce/callu
- Uveď praktické informace (portfolio, proces)
- Jazyk: Čeština
- Délka: Optimální (ne moc krátké, ne moc dlouhé)
- Freelancerská profesionalita a spolehlivost`;
}

export const freelancerAutomaticResponsesFunction: QuickFunction = {
  id: 'freelancer-automatic-responses',
  title: 'Automatické odpovědi klientům',
  description: 'Ultra-rychlé automatické odpovědi na jakékoli dotazy klientů. Jen zkopírujte dotaz a máte hotovo.',
  icon: <MessageCircle className="w-4 h-4" />,
  image: '/odpovedi-zajemcum.png',
  category: 'freelanceři',
  tier: 'top',
  badge: '🤖 Automatické',
  formFields: automaticResponsesFields,
  generatePrompt: generateAutomaticResponsesPrompt,
  useCaseRelevance: ['freelance_komunikace', 'zakaznicka_komunikace', 'ziskavani_klientu']
}; 