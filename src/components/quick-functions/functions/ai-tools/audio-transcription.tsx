import { FormField, QuickFunction } from "../../types";
import { Mic } from "lucide-react";

export const audioTranscriptionFunction: QuickFunction = {
  id: 'audio-transcription',
  title: 'Audio Přepis',
  description: 'Převede mluvenou řeč z audio souborů na text s možností formátování',
  icon: <Mic className="h-5 w-5" />,
  category: 'ai-tools',
  tier: 'high',
  badge: 'AI',
  useCaseRelevance: ['content', 'documentation', 'accessibility'],
  formFields: [
    {
      id: 'audioDescription',
      label: 'Popis audio obsahu',
      type: 'textarea',
      placeholder: 'Popište obsah audio nahrávky (téma, jazyk, počet mluvčích, délka)',
      required: true
    },
    {
      id: 'language',
      label: 'Jazyk nahrávky',
      type: 'select',
      options: [
        { value: 'cs', label: 'Čeština' },
        { value: 'en', label: 'Angličtina' },
        { value: 'de', label: 'Němčina' },
        { value: 'fr', label: 'Francouzština' },
        { value: 'es', label: 'Španělština' },
        { value: 'sk', label: 'Slovenština' }
      ],
      required: true
    },
    {
      id: 'outputFormat',
      label: 'Formát výstupu',
      type: 'select',
      options: [
        { value: 'plain', label: 'Prostý text' },
        { value: 'structured', label: 'Strukturovaný text s odstavci' },
        { value: 'timestamps', label: 'Časové značky' },
        { value: 'dialog', label: 'Dialog (mluvčí A, mluvčí B)' },
        { value: 'summary', label: 'Shrnutí hlavních bodů' },
        { value: 'combined', label: 'Kombinace - přepis + shrnutí' }
      ],
      required: true
    },
    {
      id: 'speakerCount',
      label: 'Počet mluvčích',
      type: 'select',
      options: [
        { value: '1', label: '1 mluvčí' },
        { value: '2', label: '2 mluvčí' },
        { value: '3-5', label: '3-5 mluvčích' },
        { value: '5+', label: 'Více než 5 mluvčích' },
        { value: 'unknown', label: 'Neznám' }
      ],
      required: true
    },
    {
      id: 'audioType',
      label: 'Typ nahrávky',
      type: 'select',
      options: [
        { value: 'interview', label: 'Rozhovor/interview' },
        { value: 'presentation', label: 'Prezentace/přednáška' },
        { value: 'meeting', label: 'Schůzka/meeting' },
        { value: 'podcast', label: 'Podcast' },
        { value: 'call', label: 'Telefonní hovor' },
        { value: 'webinar', label: 'Webinář' },
        { value: 'other', label: 'Ostatní' }
      ],
      required: true
    },
    {
      id: 'specialRequests',
      label: 'Speciální požadavky',
      type: 'textarea',
      placeholder: 'Např. zdůraznit klíčová slova, upravit gramatiku, odstranit slovní vata',
      required: false
    }
  ],
  generatePrompt: (data: Record<string, any>) => {
    const { audioDescription, language, outputFormat, speakerCount, audioType, specialRequests } = data;
    
    let prompt = `Vytvořte instrukce pro přepis audio nahrávky s následujícími parametry:

Popis obsahu: ${audioDescription}
Jazyk: ${language}
Typ nahrávky: ${audioType}
Počet mluvčích: ${speakerCount}
Požadovaný formát: ${outputFormat}`;

    if (specialRequests) {
      prompt += `\nSpeciální požadavky: ${specialRequests}`;
    }

    prompt += `

Instrukce pro přepis:

1. PŘESNOST A KVALITA:
   - Přepište veškerý mluvený obsah věrně
   - Opravte gramatické chyby a nedokončené věty
   - Zachovejte původní význam a tón

2. FORMÁTOVÁNÍ PODLE TYPU "${outputFormat}":`;

    switch(outputFormat) {
      case 'plain':
        prompt += `\n   - Jednoduchý souvislý text bez speciálního formátování`;
        break;
      case 'structured':
        prompt += `\n   - Rozdělte do logických odstavců podle témat`;
        break;
      case 'timestamps':
        prompt += `\n   - Přidejte časové značky každých 30-60 sekund [00:30], [01:15]`;
        break;
      case 'dialog':
        prompt += `\n   - Označte každého mluvčího (Mluvčí 1:, Mluvčí 2:, atd.)`;
        break;
      case 'summary':
        prompt += `\n   - Vytvořte stručné shrnutí s klíčovými body v odrážkách`;
        break;
      case 'combined':
        prompt += `\n   - Nejprve kompletní přepis, poté shrnutí hlavních bodů`;
        break;
    }

    prompt += `

3. SPECIÁLNÍ POKYNY:
   - Označte nejasná místa jako [nesrozumitelné]
   - Vyznačte důležité informace **tučně**
   - Udržujte čitelnost a profesionální vzhled
   - Pro ${audioType} použijte odpovídající styl a terminologii

4. VÝSTUP:
   Poskytněte přepis připravený k použití s jasnou strukturou a správným českým pravopisem.`;

    return prompt;
  }
}; 