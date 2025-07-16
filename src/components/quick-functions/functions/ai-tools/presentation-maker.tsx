import { FormField, QuickFunction } from "../../types";
import { Presentation } from "lucide-react";

export const presentationMakerFunction: QuickFunction = {
  id: 'presentation-maker',
  title: 'Tvůrce Prezentací',
  description: 'Vytvoří strukturu a obsah profesionální prezentace podle vašeho tématu',
  icon: <Presentation className="h-5 w-5" />,
  category: 'ai-tools',
  tier: 'high',
  badge: 'AI',
  useCaseRelevance: ['business', 'education', 'marketing'],
  formFields: [
    {
      id: 'topic',
      label: 'Téma prezentace',
      type: 'text',
      placeholder: 'Např. Digitální marketing pro malé firmy',
      required: true
    },
    {
      id: 'audience',
      label: 'Cílové publikum',
      type: 'text',
      placeholder: 'Např. manažeři středních firem, studenti, investoři',
      required: true
    },
    {
      id: 'duration',
      label: 'Délka prezentace',
      type: 'select',
      options: [
        { value: '5-10', label: '5-10 minut' },
        { value: '15-20', label: '15-20 minut' },
        { value: '30-45', label: '30-45 minut' },
        { value: '60', label: '60 minut' },
        { value: '90+', label: '90+ minut' }
      ],
      required: true
    },
    {
      id: 'presentationType',
      label: 'Typ prezentace',
      type: 'select',
      options: [
        { value: 'business', label: 'Obchodní prezentace' },
        { value: 'educational', label: 'Vzdělávací přednáška' },
        { value: 'product', label: 'Produktová prezentace' },
        { value: 'corporate', label: 'Firemní prezentace' },
        { value: 'conference', label: 'Konferenční příspěvek' },
        { value: 'pitch', label: 'Pitch deck' },
        { value: 'academic', label: 'Školní/univerzitní prezentace' }
      ],
      required: true
    },
    {
      id: 'keyPoints',
      label: 'Klíčové body k pokrytí',
      type: 'textarea',
      placeholder: 'Vyjmenujte hlavní témata a body, které chcete zahrnout',
      required: true
    },
    {
      id: 'goals',
      label: 'Cíle prezentace',
      type: 'textarea',
      placeholder: 'Co chcete dosáhnout? (informovat, přesvědčit, prodat, vzdělat)',
      required: true
    },
    {
      id: 'visualStyle',
      label: 'Vizuální styl',
      type: 'select',
      options: [
        { value: 'professional', label: 'Profesionální/korporátní' },
        { value: 'modern', label: 'Moderní/minimalistický' },
        { value: 'creative', label: 'Kreativní/barevný' },
        { value: 'academic', label: 'Akademický/formální' },
        { value: 'technical', label: 'Technický/data-driven' }
      ],
      required: false
    }
  ],
  generatePrompt: (data: Record<string, any>) => {
    const { topic, audience, duration, presentationType, keyPoints, goals, visualStyle } = data;
    
    let prompt = `Vytvořte kompletní strukturu a obsah prezentace na téma "${topic}".

ZÁKLADNÍ PARAMETRY:
- Téma: ${topic}
- Publikum: ${audience}
- Délka: ${duration}
- Typ: ${presentationType}
- Cíle: ${goals}`;

    if (visualStyle) {
      prompt += `\n- Vizuální styl: ${visualStyle}`;
    }

    prompt += `

KLÍČOVÉ BODY K POKRYTÍ:
${keyPoints}

POŽADAVKY NA VÝSTUP:

1. STRUKTURA PREZENTACE:
   - Úvodní snímek (název, autor, datum)
   - Agenda/obsah
   - Detailní struktura všech sekcí
   - Závěrečné snímky

2. OBSAH KAŽDÉHO SNÍMKU:
   - Název snímku
   - Hlavní text/body
   - Navrhované vizuální elementy
   - Poznámky pro řečníka

3. DOPORUČENÍ:
   - Návrhy pro interakci s publikem
   - Timing pro jednotlivé sekce
   - Přechodové fráze mezi snímky
   - Backup snímky pro možné otázky

4. VIZUÁLNÍ NÁVODY:
   - Doporučené typy grafů a diagramů
   - Návrhy rozložení textu a obrázků
   - Barevné schéma odpovídající stylu

Vytvořte prezentaci, která bude:
- Logicky strukturovaná a srozumitelná
- Přizpůsobená cílovému publiku
- Obsahově bohatá ale ne přeplněná
- Profesionálně vypadající
- Zapojující publikum`;

    return prompt;
  }
}; 