import { QuickFunction, FormField, FormData } from '../../types';
import { MessageCircle } from 'lucide-react';

const buyerInquiryFields: FormField[] = [
  {
    id: 'buyerQuestion',
    label: 'Zkopírujte dotaz zájemce',
    type: 'textarea',
    required: true,
    placeholder: 'Ahoj, má to auto kompletní servisní historii? Kdy můžu přijet na prohlídku? Jde cena?',
    description: 'Jen zkopírujte celý dotaz zájemce - AI automaticky rozpozná o co jde',
    priority: 1
  },
  {
    id: 'vehicleBasics',
    label: 'Rychlé info o vozidle',
    type: 'text',
    required: true,
    placeholder: 'BMW 320d, 2019, 80 000 km, 450 000 Kč',
    description: 'Stačí základní údaje: značka, model, rok, km, cena',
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
      { label: '⚡ Rychlý a stručný', value: 'strucny' },
      { label: '🔧 Odborný technický', value: 'odborny' }
    ],
    placeholder: 'Jak chcete odpovídat',
    priority: 3
  },
  {
    id: 'additionalInfo',
    label: 'Doplňující informace (volitelné)',
    type: 'textarea',
    required: false,
    placeholder: 'Kompletní servis, garáž, nekuřák, k dispozici ihned, Praha 5...',
    description: 'Jakékoli další informace, které chcete do odpovědi zahrnout',
    priority: 4
  }
];

function generateBuyerInquiryPrompt(data: FormData): string {
  return `Jsi EXPERT na automatické odpovědi zájemcům o vozidla. Tvým úkolem je vytvořit PERFEKTNÍ odpověď na dotaz zájemce.

**DOTAZ ZÁJEMCE:**
${data.buyerQuestion}

**VOZIDLO:**
${data.vehicleBasics}

**STYL ODPOVĚDI:** ${data.responseStyle}

${data.additionalInfo ? `**DALŠÍ INFORMACE:**
${data.additionalInfo}` : ''}

**TVŮJ ÚKOL:**
1. Automaticky rozpoznej O CO SE ZÁJEMCE PTÁ
2. Odpověz PŘESNĚ na jeho dotaz
3. Buď ${data.responseStyle === 'pratelsky' ? 'přátelský a vstřícný' : data.responseStyle === 'profesionalni' ? 'profesionální a důvěryhodný' : data.responseStyle === 'strucny' ? 'rychlý a na věc' : 'odborný a technický'}
4. Motivuj ho k AKCI (prohlídka, kontakt)
5. Zmiň VÝHODY vozidla

**STRUKTURA ODPOVĚDI:**
✅ Pozdrav + poděkování za zájem
✅ Zodpovězení VŠECH otázek z dotazu
✅ Doplnění užitečných informací
✅ Zvýraznění výhod a kvality vozidla  
✅ Návrh konkrétního dalšího kroku
✅ Kontakt a dostupnost

**DŮLEŽITÉ:**
- Odpověz PŘESNĚ na to, na co se ptá
- Buď konkrétní a faktický
- Vytvoř důvěru a zájem
- Motivuj k prohlídce/kontaktu
- Jazyk: Čeština
- Délka: Optimální (ne moc krátké, ne moc dlouhé)`;
}

export const buyerInquiryFunction: QuickFunction = {
  id: 'buyer-inquiry-response',
  title: 'Automatické odpovědi zájemcům',
  description: 'Ultra-rychlé automatické odpovědi na jakékoli dotazy zájemců. Jen zkopírujte dotaz a máte hotovo.',
  icon: <MessageCircle className="w-4 h-4" />,
  image: '/odpovedi-zajemcum.png',
  category: 'auto-moto',
  tier: 'top',
  badge: '🤖 Automatické',
  formFields: buyerInquiryFields,
  generatePrompt: generateBuyerInquiryPrompt,
  useCaseRelevance: ['prodej_vozidel', 'zakaznicka_komunikace', 'auto_bazar']
}; 