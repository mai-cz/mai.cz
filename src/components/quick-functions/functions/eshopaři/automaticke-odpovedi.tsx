import { QuickFunction, FormField, FormData } from '../../types';
import { MessageCircle } from 'lucide-react';

const automaticResponsesFields: FormField[] = [
  {
    id: 'customerInquiry',
    label: 'Zkopírujte dotaz zákazníka',
    type: 'textarea',
    required: true,
    placeholder: 'Dobrý den, zajímá mě dostupnost produktu XY. Kdy můžete expedovat? Máte nějakou slevu? Děkuji.',
    description: 'Jen zkopírujte celý dotaz zákazníka - AI automaticky rozpozná o co jde',
    priority: 1
  },
  {
    id: 'productInfo',
    label: 'Rychlé info o produktu/objednávce',
    type: 'text',
    required: true,
    placeholder: 'iPhone 15 Pro, 35 000 Kč, skladem, expedice 1-2 dny',
    description: 'Stačí základní údaje: produkt, cena, dostupnost',
    priority: 2
  },
  {
    id: 'responseStyle',
    label: 'Styl odpovědi',
    type: 'select',
    required: true,
    options: [
      { label: '🤝 Přátelský a vstřícný', value: 'pratelsky' },
      { label: '💼 Profesionální obchodní', value: 'profesionalni' },
      { label: '⚡ Rychlý a efektivní', value: 'strucny' },
      { label: '🛍️ Prodejní a motivující', value: 'prodejni' }
    ],
    placeholder: 'Jak chcete odpovídat',
    priority: 3
  },
  {
    id: 'additionalInfo',
    label: 'Doplňující informace (volitelné)',
    type: 'textarea',
    required: false,
    placeholder: 'Aktuální akce, doprava zdarma, záruka, cross-sell produkty...',
    description: 'Jakékoli další informace, které chcete do odpovědi zahrnout',
    priority: 4
  }
];

function generateAutomaticResponsesPrompt(data: FormData): string {
  return `Jsi EXPERT na automatické odpovědi zákazníkům e-shopu. Tvým úkolem je vytvořit PERFEKTNÍ odpověď na dotaz zákazníka.

**DOTAZ ZÁKAZNÍKA:**
${data.customerInquiry}

**PRODUKT/OBJEDNÁVKA:**
${data.productInfo}

**STYL ODPOVĚDI:** ${data.responseStyle}

${data.additionalInfo ? `**DALŠÍ INFORMACE:**
${data.additionalInfo}` : ''}

**TVŮJ ÚKOL:**
1. Automaticky rozpoznej O CO SE ZÁKAZNÍK PTÁ
2. Odpověz PŘESNĚ na jeho dotaz
3. Buď ${data.responseStyle === 'pratelsky' ? 'přátelský a vstřícný' : data.responseStyle === 'profesionalni' ? 'profesionální a důvěryhodný' : data.responseStyle === 'strucny' ? 'rychlý a konkrétní' : 'prodejní a motivující'}
4. Motivuj ho k AKCI (objednávka, návštěva, kontakt)
5. Zmiň VÝHODY a nabídky

**STRUKTURA ODPOVĚDI:**
✅ Pozdrav + poděkování za zájem
✅ Zodpovězení VŠECH otázek z dotazu
✅ Doplnění užitečných informací o produktu
✅ Zvýraznění výhod a výhod nákupu
✅ Návrh konkrétního dalšího kroku
✅ Kontakt a dostupnost

**DŮLEŽITÉ:**
- Odpověz PŘESNĚ na to, na co se ptá
- Buď konkrétní ohledně dostupnosti a cen
- Vytvoř důvěru a spolehlivost
- Motivuj k dokončení nákupu
- Uveď praktické informace (doprava, platba)
- Jazyk: Čeština
- Délka: Optimální (ne moc krátké, ne moc dlouhé)
- E-commerce profesionalita a zákaznická spokojenost`;
}

export const eshopAutomaticResponsesFunction: QuickFunction = {
  id: 'eshop-automatic-responses',
  title: 'Automatické odpovědi zákazníkům',
  description: 'Ultra-rychlé automatické odpovědi na jakékoli dotazy zákazníků. Jen zkopírujte dotaz a máte hotovo.',
  icon: <MessageCircle className="w-4 h-4" />,
  image: '/odpovedi-zajemcum.png',
  category: 'eshopaři',
  tier: 'top',
  badge: '🤖 Automatické',
  formFields: automaticResponsesFields,
  generatePrompt: generateAutomaticResponsesPrompt,
  useCaseRelevance: ['eshop_komunikace', 'zakaznicka_komunikace', 'prodej_online']
}; 