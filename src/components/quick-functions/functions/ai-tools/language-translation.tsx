import { FormField, QuickFunction } from "../../types";
import { Languages } from "lucide-react";

export const languageTranslationFunction: QuickFunction = {
  id: 'language-translation',
  title: 'Překladač Jazyků',
  description: 'Přeloží text do různých jazyků s kontextovým pochopením',
  icon: <Languages className="h-5 w-5" />,
  category: 'ai-tools',
  tier: 'medium',
  badge: 'AI',
  useCaseRelevance: ['communication', 'content', 'business'],
  formFields: [
    {
      id: 'sourceText',
      label: 'Text k překladu',
      type: 'textarea',
      placeholder: 'Vložte text, který chcete přeložit...',
      required: true
    },
    {
      id: 'sourceLanguage',
      label: 'Zdrojový jazyk',
      type: 'select',
      options: [
        { value: 'auto', label: 'Auto-detekce' },
        { value: 'cs', label: 'Čeština' },
        { value: 'en', label: 'Angličtina' },
        { value: 'de', label: 'Němčina' },
        { value: 'fr', label: 'Francouzština' },
        { value: 'es', label: 'Španělština' },
        { value: 'it', label: 'Italština' },
        { value: 'ru', label: 'Ruština' },
        { value: 'pl', label: 'Polština' },
        { value: 'sk', label: 'Slovenština' }
      ],
      required: true
    },
    {
      id: 'targetLanguage',
      label: 'Cílový jazyk',
      type: 'select',
      options: [
        { value: 'cs', label: 'Čeština' },
        { value: 'en', label: 'Angličtina' },
        { value: 'de', label: 'Němčina' },
        { value: 'fr', label: 'Francouzština' },
        { value: 'es', label: 'Španělština' },
        { value: 'it', label: 'Italština' },
        { value: 'ru', label: 'Ruština' },
        { value: 'pl', label: 'Polština' },
        { value: 'sk', label: 'Slovenština' }
      ],
      required: true
    },
    {
      id: 'style',
      label: 'Styl překladu',
      type: 'select',
      options: [
        { value: 'standard', label: 'Standardní' },
        { value: 'formal', label: 'Formální/obchodní' },
        { value: 'informal', label: 'Neformální/přátelský' },
        { value: 'technical', label: 'Technický' },
        { value: 'literary', label: 'Literární' },
        { value: 'marketing', label: 'Marketingový' }
      ],
      required: true
    },
    {
      id: 'context',
      label: 'Kontext/oblast použití',
      type: 'text',
      placeholder: 'Např. obchodní email, technická dokumentace, web',
      required: false
    },
    {
      id: 'specialInstructions',
      label: 'Speciální pokyny',
      type: 'textarea',
      placeholder: 'Jakékoli specifické požadavky na překlad...',
      required: false
    }
  ],
  generatePrompt: (data: Record<string, any>) => {
    const { sourceText, sourceLanguage, targetLanguage, style, context, specialInstructions } = data;
    
    let prompt = `Přelož následující text z jazyka "${sourceLanguage}" do jazyka "${targetLanguage}".

Text k překladu:
"${sourceText}"

Parametry překladu:
- Styl: ${style}
- Zdrojový jazyk: ${sourceLanguage}
- Cílový jazyk: ${targetLanguage}`;

    if (context) {
      prompt += `\n- Kontext použití: ${context}`;
    }

    if (specialInstructions) {
      prompt += `\n- Speciální pokyny: ${specialInstructions}`;
    }

    prompt += `

Požadavky na překlad:
1. Zachovej původní význam a tón textu
2. Přizpůsob styl cílové kultuře a jazyku
3. Použij přirozené formulace v cílovém jazyce
4. Zachovej odbornou terminologii pokud je relevantní
5. Dbej na gramatickou správnost
6. Pokud je potřeba, poskytni alternativní varianty některých formulací

Pokud text obsahuje kulturní specifika nebo idiomy, vysvětli je nebo navrhni vhodné ekvivalenty v cílovém jazyce.`;

    return prompt;
  }
}; 