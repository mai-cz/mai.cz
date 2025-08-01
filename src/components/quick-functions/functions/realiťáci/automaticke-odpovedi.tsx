import { QuickFunction, FormField, FormData } from '../../types';
import { MessageCircle } from 'lucide-react';

const automaticResponsesFields: FormField[] = [
  {
    id: 'clientInquiry',
    label: 'Zkopírujte dotaz klienta',
    type: 'textarea',
    required: true,
    placeholder: 'Dobrý den, zajímá mě byt v Praze 5. Můžeme se domluvit na prohlídce? Jsou ještě volné termíny? Jaké jsou podmínky financování?',
    description: 'Jen zkopírujte celý dotaz klienta - AI automaticky rozpozná o co jde',
    priority: 1
  },
  {
    id: 'propertyBasics',
    label: 'Rychlé info o nemovitosti',
    type: 'text',
    required: true,
    placeholder: '3+1 Praha 5, 85 m², 7 500 000 Kč, nová výstavba',
    description: 'Stačí základní údaje: typ, lokalita, velikost, cena',
    priority: 2
  },
  {
    id: 'responseStyle',
    label: 'Styl odpovědi',
    type: 'select',
    required: true,
    options: [
      { label: '🤝 Přátelský a důvěryhodný', value: 'pratelsky' },
      { label: '💼 Profesionální obchodní', value: 'profesionalni' },
      { label: '⚡ Rychlý a efektivní', value: 'strucny' },
      { label: '🏆 Expertní poradenský', value: 'expertni' }
    ],
    placeholder: 'Jak chcete odpovídat',
    priority: 3
  },
  {
    id: 'additionalInfo',
    label: 'Doplňující informace (volitelné)',
    type: 'textarea',
    required: false,
    placeholder: 'Dostupné financování, volné termíny, výhody lokality, unikátní vlastnosti...',
    description: 'Jakékoli další informace, které chcete do odpovědi zahrnout',
    priority: 4
  }
];

function generateAutomaticResponsesPrompt(data: FormData): string {
  return `Jsi EXPERT na automatické odpovědi klientům v realitách. Tvým úkolem je vytvořit PERFEKTNÍ odpověď na dotaz klienta.

**DOTAZ KLIENTA:**
${data.clientInquiry}

**NEMOVITOST:**
${data.propertyBasics}

**STYL ODPOVĚDI:** ${data.responseStyle}

${data.additionalInfo ? `**DALŠÍ INFORMACE:**
${data.additionalInfo}` : ''}

**TVŮJ ÚKOL:**
1. Automaticky rozpoznej O CO SE KLIENT PTÁ
2. Odpověz PŘESNĚ na jeho dotaz
3. Buď ${data.responseStyle === 'pratelsky' ? 'přátelský a vytvářej důvěru' : data.responseStyle === 'profesionalni' ? 'profesionální a důvěryhodný' : data.responseStyle === 'strucny' ? 'rychlý a konkrétní' : 'expertní a poradenský'}
4. Motivuj ho k AKCI (prohlídka, schůzka)
5. Zmiň VÝHODY nemovitosti a lokality

**STRUKTURA ODPOVĚDI:**
✅ Pozdrav + poděkování za zájem
✅ Zodpovězení VŠECH otázek z dotazu
✅ Doplnění užitečných informací o nemovitosti
✅ Zvýraznění výhod a jedinečnosti
✅ Návrh konkrétního dalšího kroku
✅ Kontakt a dostupnost

**DŮLEŽITÉ:**
- Odpověz PŘESNĚ na to, na co se ptá
- Buď konkrétní a faktický
- Vytvoř důvěru a profesionalitu
- Motivuj k prohlídce/schůzce
- Uveď praktické informace (termíny, financování)
- Jazyk: Čeština
- Délka: Optimální (ne moc krátké, ne moc dlouhé)
- Realitní terminologie a profesionalita`;
}

export const automaticResponsesFunction: QuickFunction = {
  id: 'realitaci-automatic-responses',
  title: 'Automatické odpovědi klientům',
  description: 'Ultra-rychlé automatické odpovědi na jakékoli dotazy klientů. Jen zkopírujte dotaz a máte hotovo.',
  icon: <MessageCircle className="w-4 h-4" />,
  image: '/odpovedi-zajemcum.png',
  category: 'realiťáci',
  tier: 'top',
  badge: '🤖 Automatické',
  formFields: automaticResponsesFields,
  generatePrompt: generateAutomaticResponsesPrompt,
  useCaseRelevance: ['realitni_komunikace', 'zakaznicka_komunikace', 'prodej_nemovitosti']
}; 