import { QuickFunction, FormField, FormData } from '../../types';
import { MessageCircle } from 'lucide-react';

const automaticResponsesFields: FormField[] = [
  {
    id: 'clientInquiry',
    label: 'Zkopírujte dotaz klienta',
    type: 'textarea',
    required: true,
    placeholder: 'Ahoj, potřebujeme pomoc s marketingem pro naši značku. Jaké máte služby a kolik to stojí? Máte nějaké case studie?',
    description: 'Jen zkopírujte celý dotaz klienta - AI automaticky rozpozná o co jde',
    priority: 1
  },
  {
    id: 'serviceBasics',
    label: 'Rychlé info o službě/kampani',
    type: 'text',
    required: true,
    placeholder: 'Social media marketing, PPC kampaně, 20-50k měsíc, B2C e-commerce',
    description: 'Stačí základní údaje: typ služby, rozpočet, cílová skupina',
    priority: 2
  },
  {
    id: 'responseStyle',
    label: 'Styl odpovědi',
    type: 'select',
    required: true,
    options: [
      { label: '🤝 Přátelský a kreativní', value: 'pratelsky' },
      { label: '💼 Profesionální business', value: 'profesionalni' },
      { label: '⚡ Rychlý a efektivní', value: 'strucny' },
      { label: '🏆 Expertní strategický', value: 'expertni' }
    ],
    placeholder: 'Jak chcete odpovídat',
    priority: 3
  },
  {
    id: 'additionalInfo',
    label: 'Doplňující informace (volitelné)',
    type: 'textarea',
    required: false,
    placeholder: 'Case studies, výsledky kampaní, specializace, dostupnost...',
    description: 'Jakékoli další informace, které chcete do odpovědi zahrnout',
    priority: 4
  }
];

function generateAutomaticResponsesPrompt(data: FormData): string {
  return `Jsi EXPERT na automatické odpovědi klientům v marketingu. Tvým úkolem je vytvořit PERFEKTNÍ odpověď na dotaz klienta.

**DOTAZ KLIENTA:**
${data.clientInquiry}

**SLUŽBA/KAMPAŇ:**
${data.serviceBasics}

**STYL ODPOVĚDI:** ${data.responseStyle}

${data.additionalInfo ? `**DALŠÍ INFORMACE:**
${data.additionalInfo}` : ''}

**TVŮJ ÚKOL:**
1. Automaticky rozpoznej O CO SE KLIENT PTÁ
2. Odpověz PŘESNĚ na jeho dotaz
3. Buď ${data.responseStyle === 'pratelsky' ? 'přátelský a kreativní' : data.responseStyle === 'profesionalni' ? 'profesionální a důvěryhodný' : data.responseStyle === 'strucny' ? 'rychlý a konkrétní' : 'expertní a strategický'}
4. Motivuj ho k AKCI (konzultace, strategy call, audit)
5. Zmiň VÝSLEDKY a úspěchy

**STRUKTURA ODPOVĚDI:**
✅ Pozdrav + poděkování za zájem
✅ Zodpovězení VŠECH otázek z dotazu
✅ Doplnění užitečných informací o službách
✅ Zvýraznění výsledků a case studies
✅ Návrh konkrétního dalšího kroku
✅ Kontakt a dostupnost

**DŮLEŽITÉ:**
- Odpověz PŘESNĚ na to, na co se ptá
- Buď konkrétní ohledně služeb a výsledků
- Vytvoř důvěru a odbornost
- Motivuj k bezplatné konzultaci
- Uveď konkrétní úspěchy a metriky
- Jazyk: Čeština
- Délka: Optimální (ne moc krátké, ne moc dlouhé)
- Marketingová profesionalita a kreativita`;
}

export const marketerAutomaticResponsesFunction: QuickFunction = {
  id: 'marketer-automatic-responses',
  title: 'Automatické odpovědi klientům',
  description: 'Ultra-rychlé automatické odpovědi na jakékoli dotazy klientů. Jen zkopírujte dotaz a máte hotovo.',
  icon: <MessageCircle className="w-4 h-4" />,
  image: '/odpovedi-zajemcum.png',
  category: 'markeťáci',
  tier: 'top',
  badge: '🤖 Automatické',
  formFields: automaticResponsesFields,
  generatePrompt: generateAutomaticResponsesPrompt,
  useCaseRelevance: ['marketing_komunikace', 'zakaznicka_komunikace', 'ziskavani_klientu']
}; 