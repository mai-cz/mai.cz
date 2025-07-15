import React from "react";
import { Video } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'video_file',
    type: 'file',
    label: 'Video soubor',
    required: true,
    description: 'Nahrajte video soubor k přepsání (MP4, AVI, MOV, WMV)'
  },
  {
    id: 'video_language',
    type: 'select',
    label: 'Jazyk videa',
    required: true,
    options: [
      { value: 'cs', label: 'Čeština' },
      { value: 'sk', label: 'Slovenština' },
      { value: 'en', label: 'Angličtina' },
      { value: 'de', label: 'Němčina' },
      { value: 'fr', label: 'Francouzština' },
      { value: 'es', label: 'Španělština' },
      { value: 'it', label: 'Italština' },
      { value: 'pl', label: 'Polština' },
      { value: 'ru', label: 'Ruština' },
      { value: 'auto', label: 'Automatická detekce' }
    ],
    description: 'Vyberte jazyk mluveného slova ve videu'
  },
  {
    id: 'output_format',
    type: 'select',
    label: 'Formát výstupu',
    required: true,
    options: [
      { value: 'plain_text', label: 'Prostý text' },
      { value: 'structured', label: 'Strukturovaný text s odstavci' },
      { value: 'timestamps', label: 'Text s časovými značkami' },
      { value: 'speakers', label: 'Text s označením mluvčích' },
      { value: 'summary', label: 'Shrnutí obsahu' }
    ],
    description: 'Jak má být text naformátován'
  },
  {
    id: 'video_type',
    type: 'select',
    label: 'Typ videa',
    options: [
      { value: 'meeting', label: 'Schůzka/Meeting' },
      { value: 'presentation', label: 'Prezentace' },
      { value: 'interview', label: 'Rozhovor' },
      { value: 'lecture', label: 'Přednáška' },
      { value: 'webinar', label: 'Webinář' },
      { value: 'podcast', label: 'Podcast' },
      { value: 'training', label: 'Školení' },
      { value: 'conference', label: 'Konference' },
      { value: 'other', label: 'Ostatní' }
    ],
    description: 'Typ obsahu pomáhá s lepší přesností'
  },
  {
    id: 'include_punctuation',
    type: 'switch',
    label: 'Zahrnout interpunkci',
    description: 'Automaticky přidat čárky, tečky a další interpunkci'
  },
  {
    id: 'speaker_identification',
    type: 'switch',
    label: 'Identifikace mluvčích',
    description: 'Rozlišit různé mluvčí (funkce pro více osob)'
  },
  {
    id: 'remove_filler_words',
    type: 'switch',
    label: 'Odstranit výplňková slova',
    description: 'Vyčistit text od "ehm", "no", "jako" apod.'
  },
  {
    id: 'confidence_filter',
    type: 'select',
    label: 'Filtr přesnosti',
    options: [
      { value: 'all', label: 'Vše (včetně nejistých částí)' },
      { value: 'medium', label: 'Střední přesnost' },
      { value: 'high', label: 'Pouze vysoká přesnost' }
    ],
    description: 'Jak přísně filtrovat nejisté přepisy'
  },
  {
    id: 'custom_vocabulary',
    type: 'textarea',
    label: 'Vlastní slovník',
    placeholder: 'Zadejte specifické termíny, jména, značky...',
    rows: 3,
    description: 'Specifické výrazy pro lepší rozpoznání'
  }
];

const generatePrompt = (data: any): string => {
  const { 
    video_file, 
    video_language, 
    output_format, 
    video_type, 
    include_punctuation,
    speaker_identification,
    remove_filler_words,
    confidence_filter,
    custom_vocabulary
  } = data;
  
  let prompt = `Přepište následující video soubor do textu s těmito parametry:\n\n`;
  
  prompt += `Soubor: ${video_file?.name || 'Nahraný video soubor'}\n`;
  prompt += `Jazyk: ${video_language}\n`;
  prompt += `Výstupní formát: ${output_format}\n`;
  
  if (video_type) {
    prompt += `Typ obsahu: ${video_type}\n`;
  }
  
  if (confidence_filter) {
    prompt += `Filtr přesnosti: ${confidence_filter}\n`;
  }
  
  prompt += `\nNastavení zpracování:`;
  
  if (include_punctuation) {
    prompt += `\n- Přidat automatickou interpunkci`;
  }
  
  if (speaker_identification) {
    prompt += `\n- Identifikovat a označit různé mluvčí`;
  }
  
  if (remove_filler_words) {
    prompt += `\n- Odstranit výplňková slova a váhání`;
  }
  
  if (custom_vocabulary) {
    prompt += `\n- Použít vlastní slovník: ${custom_vocabulary}`;
  }
  
  prompt += `\n\nPožadavky na výstup:
- Přesný přepis mluveného slova
- Zachování smyslu a kontextu
- Čitelný a strukturovaný formát
- ${output_format === 'timestamps' ? 'Včetně časových značek' : ''}
- ${output_format === 'speakers' ? 'S označením mluvčích' : ''}
- ${output_format === 'summary' ? 'Se stručným shrnutím' : ''}`;
  
  return prompt;
};

export const videoTranscriptionFunction: QuickFunction = {
  id: 'video-transcription',
  title: 'Video přepis',
  description: 'Převedeme video na text během pár sekund.',
  icon: React.createElement(Video, { className: "h-4 w-4" }),
  image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'studenti',
  tier: 'top',
  badge: '🎥 AI',
  useCaseRelevance: ['content', 'education'],
  formFields,
  generatePrompt
}; 