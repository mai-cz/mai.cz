import { FormField, QuickFunction } from "../../types";
import { Palette } from "lucide-react";

export const logoGeneratorFunction: QuickFunction = {
  id: 'logo-generator',
  title: 'Logo Generátor',
  description: 'Vytvoří návrh loga podle vašich požadavků a stylu značky',
  icon: <Palette className="h-5 w-5" />,
  category: 'ai-tools',
  tier: 'high',
  badge: 'AI',
  useCaseRelevance: ['branding', 'startup', 'marketing'],
  formFields: [
    {
      id: 'companyName',
      label: 'Název společnosti/značky',
      type: 'text',
      placeholder: 'Např. TechStart',
      required: true
    },
    {
      id: 'industry',
      label: 'Odvětví/obor podnikání',
      type: 'text',
      placeholder: 'Např. technologie, zdravotnictví, vzdělání',
      required: true
    },
    {
      id: 'style',
      label: 'Styl loga',
      type: 'select',
      options: [
        { value: 'minimalisticky', label: 'Minimalistický' },
        { value: 'moderni', label: 'Moderní' },
        { value: 'klasicky', label: 'Klasický' },
        { value: 'kreativni', label: 'Kreativní' },
        { value: 'profesionalni', label: 'Profesionální' },
        { value: 'hravy', label: 'Hravý' },
        { value: 'luxusni', label: 'Luxusní' }
      ],
      required: true
    },
    {
      id: 'colors',
      label: 'Preferované barvy',
      type: 'text',
      placeholder: 'Např. modrá, bílá, nebo nechte prázdné pro návrhy',
      required: false
    },
    {
      id: 'elements',
      label: 'Specifické elementy/symboly',
      type: 'textarea',
      placeholder: 'Popis elementů, které chcete zahrnout (např. strom, šipka, technologické prvky)',
      required: false
    },
    {
      id: 'target',
      label: 'Cílová skupina',
      type: 'text',
      placeholder: 'Např. mladí profesionálové, rodiny, B2B klienti',
      required: false
    }
  ],
  generatePrompt: (data: Record<string, any>) => {
    const { companyName, industry, style, colors, elements, target } = data;
    
    let prompt = `Vytvoř detailní popis návrhu loga pro společnost "${companyName}" z odvětví "${industry}".

Parametry návrhu:
- Styl: ${style}
- Název: ${companyName}
- Odvětví: ${industry}`;

    if (colors) {
      prompt += `\n- Preferované barvy: ${colors}`;
    }

    if (elements) {
      prompt += `\n- Specifické elementy: ${elements}`;
    }

    if (target) {
      prompt += `\n- Cílová skupina: ${target}`;
    }

    prompt += `

Vytvořte:
1. Detailní popis koncepce loga (kompozice, typografie, symboly)
2. Zdůvodnění designových rozhodnutí
3. Varianty barevného schématu
4. Popis jak logo reprezentuje hodnoty značky
5. Doporučení pro použití (velikosti, formáty)
6. Alternativní návrhy/variace

Logo by mělo být:
- Zapamatovatelné a jedinečné
- Škálovatelné (funguje v malých i velkých velikostech)
- Relevantní k oboru podnikání
- Vizuálně atraktivní pro cílovou skupinu`;

    return prompt;
  }
}; 