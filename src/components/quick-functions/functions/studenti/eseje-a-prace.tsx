import { QuickFunction, FormField, FormData } from '../../types';
import { PenTool } from 'lucide-react';

const essayPaperFields: FormField[] = [
  {
    id: 'workType',
    label: 'Typ práce',
    type: 'select',
    required: true,
    options: [
      { label: 'Seminární práce', value: 'seminalni_prace' },
      { label: 'Esej', value: 'esej' },
      { label: 'Bakalářská práce', value: 'bakalarska_prace' },
      { label: 'Diplomová práce', value: 'diplomova_prace' },
      { label: 'Disertační práce', value: 'disertacni_prace' },
      { label: 'Referát/Prezentace', value: 'referat' },
      { label: 'Analýza textu', value: 'analyza_textu' },
      { label: 'Recenze', value: 'recenze' }
    ],
    placeholder: 'Typ akademické práce'
  },
  {
    id: 'subject',
    label: 'Předmět/Obor',
    type: 'select',
    required: true,
    options: [
      { label: 'České/Zahraniční literatury', value: 'literatura' },
      { label: 'Historie', value: 'historie' },
      { label: 'Filozofie', value: 'filozofie' },
      { label: 'Psychologie', value: 'psychologie' },
      { label: 'Sociologie', value: 'sociologie' },
      { label: 'Politologie', value: 'politologie' },
      { label: 'Ekonomie', value: 'ekonomie' },
      { label: 'Právo', value: 'pravo' },
      { label: 'Pedagogika', value: 'pedagogika' },
      { label: 'Přírodní vědy', value: 'prirodni_vedy' },
      { label: 'Technické obory', value: 'technicke_obory' },
      { label: 'Jiný obor', value: 'jiny_obor' }
    ],
    placeholder: 'Oblast studia'
  },
  {
    id: 'academicLevel',
    label: 'Úroveň studia',
    type: 'select',
    required: true,
    options: [
      { label: 'Střední škola', value: 'stredni_skola' },
      { label: 'Bakalářské studium', value: 'bakalarske' },
      { label: 'Magisterské studium', value: 'magisterske' },
      { label: 'Doktorské studium', value: 'doktorske' }
    ],
    placeholder: 'Vaše úroveň studia'
  },
  {
    id: 'topic',
    label: 'Téma práce',
    type: 'textarea',
    required: true,
    placeholder: 'Analýza postavy Hamleta v Shakespearově dramatu...',
    description: 'Konkrétní téma nebo zadání práce'
  },
  {
    id: 'requirements',
    label: 'Požadavky na práci',
    type: 'textarea',
    required: true,
    placeholder: 'Rozsah 10-15 stran, 5 zdrojů, APA citace, obsahuje úvod/závěr...',
    description: 'Technické požadavky, rozsah, počet zdrojů, citační styl'
  },
  {
    id: 'workPart',
    label: 'Část práce',
    type: 'select',
    required: true,
    options: [
      { label: 'Celá práce - osnova', value: 'cela_prace_osnova' },
      { label: 'Úvod', value: 'uvod' },
      { label: 'Hlavní část/Argumentace', value: 'hlavni_cast' },
      { label: 'Závěr', value: 'zaver' },
      { label: 'Abstrakt/Shrnutí', value: 'abstrakt' },
      { label: 'Literatura/Zdroje', value: 'literatura' },
      { label: 'Konkrétní kapitola', value: 'kapitola' }
    ],
    placeholder: 'Co potřebujete vypracovat'
  },
  {
    id: 'existingContent',
    label: 'Stávající obsah/Výzkum',
    type: 'textarea',
    required: false,
    placeholder: 'Již napsané části, poznámky, citace, výzkum, který máte k dispozici...',
    description: 'Materiály, se kterými už pracujete'
  },
  {
    id: 'argumentationApproach',
    label: 'Přístup k argumentaci',
    type: 'select',
    required: true,
    options: [
      { label: 'Analytický přístup', value: 'analyticky' },
      { label: 'Komparativní analýza', value: 'komparativni' },
      { label: 'Kritické zhodnocení', value: 'kriticke' },
      { label: 'Historický vývoj', value: 'historicky' },
      { label: 'Teoretická aplikace', value: 'teoreticka' },
      { label: 'Empirický výzkum', value: 'empiricky' }
    ],
    placeholder: 'Jak budete argumentovat'
  },
  {
    id: 'sources',
    label: 'Dostupné zdroje',
    type: 'textarea',
    required: false,
    placeholder: 'Seznam knih, článků, webových zdrojů, které máte k dispozici...',
    description: 'Zdroje, které máte nebo potřebujete doporučit'
  },
  {
    id: 'writingStyle',
    label: 'Styl psaní',
    type: 'select',
    required: true,
    options: [
      { label: 'Akademický/Formální', value: 'akademicky' },
      { label: 'Esejistický/Volnější', value: 'esejisticky' },
      { label: 'Odborný/Vědecký', value: 'odborny' },
      { label: 'Publicistický', value: 'publicisticky' }
    ],
    placeholder: 'Požadovaný styl textu'
  },
  {
    id: 'specificFocus',
    label: 'Specifické zaměření',
    type: 'textarea',
    required: false,
    placeholder: 'Konkrétní aspekty tématu, na které se chcete zaměřit...',
    description: 'Úhel pohledu nebo specifická hlediska'
  },
  {
    id: 'deadline',
    label: 'Časový rámec',
    type: 'select',
    required: false,
    options: [
      { label: 'Mám dostatek času', value: 'dostatek_casu' },
      { label: 'Standardní termín (týdny)', value: 'standardni' },
      { label: 'Krátký termín (dny)', value: 'kratky' },
      { label: 'Urgentní (hodiny)', value: 'urgentni' }
    ],
    placeholder: 'Jak rychle potřebujete práci dokončit'
  }
];

function generateEssayPaperPrompt(data: FormData): string {
  return `Pomoz vytvořit akademickou práci s těmito parametry:

TYP A KONTEXT PRÁCE:
- Typ práce: ${data.workType}
- Část práce: ${data.workPart}
- Obor: ${data.subject}
- Úroveň studia: ${data.academicLevel}
- Styl psaní: ${data.writingStyle}

TÉMA A ZADÁNÍ:
${data.topic}

POŽADAVKY:
${data.requirements}

PŘÍSTUP K ARGUMENTACI: ${data.argumentationApproach}

${data.existingContent ? `STÁVAJÍCÍ OBSAH/VÝZKUM:
${data.existingContent}` : ''}

${data.sources ? `DOSTUPNÉ ZDROJE:
${data.sources}` : ''}

${data.specificFocus ? `SPECIFICKÉ ZAMĚŘENÍ:
${data.specificFocus}` : ''}

${data.deadline ? `ČASOVÝ RÁMEC: ${data.deadline}` : ''}

Požadavky na akademickou práci:
1. Dodržuj akademické standardy a etiku
2. Strukturuj práci logicky podle typu
3. Používej vhodný odborný jazyk
4. Zahrň relevantní teoretické pozadí
5. Vytvořte silnou argumentační linii
6. Cituj všechny použité zdroje
7. Přizpůsob obsah akademické úrovni
8. Dodržuj formální náležitosti
9. Zajisti koherenci a soudržnost textu
10. Zaměř se na originalitu a kritické myšlení

Struktura podle typu práce:
- Seminární práce: Úvod → Teoretická část → Analýza → Závěr
- Esej: Teze → Argumentace → Protiargumenty → Syntéza
- Bakalářská/Diplomová: Úvod → Literatura → Metodologie → Výsledky → Diskuse → Závěr
- Referát: Úvod → Hlavní body → Příklady → Shrnutí
- Analýza: Kontext → Metoda → Rozbor → Interpretace

Přístupy podle oboru:
- Literatura: Analýza textu, interpretace, kontextualizace
- Historie: Chronologie, analýza zdrojů, kauzalita
- Filozofie: Konceptuální analýza, argumentace, logika
- Společenské vědy: Teorie, empirie, metodologie
- Přírodní vědy: Hypotéza, experiment, závěry

Stylistické požadavky:
- Akademický: Objektivita, preciznost, formálnost
- Esejistický: Osobnější tón, reflexe, kreativita
- Odborný: Terminologie, systematičnost
- Publicistický: Srozumitelnost, aktuálnost

Struktura podle části:
- Úvod: Kontext → Problém → Cíle → Struktura
- Hlavní část: Argumenty → Důkazy → Analýza
- Závěr: Shrnutí → Implikace → Limity → Další výzkum

Délka: Podle typu práce a požadavků
Styl: ${data.writingStyle}
Jazyk: Čeština, akademická`;
}

export const essayPaperFunction: QuickFunction = {
  id: 'essay-academic-paper',
  title: 'Eseje a práce',
  description: 'Tvorba akademických prací, esejů a seminárních úkolů s profesionální strukturou',
  icon: <PenTool className="w-4 h-4" />,
  image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'studenti',
  tier: 'top',
  badge: 'Akademické psaní',
  formFields: essayPaperFields,
  generatePrompt: generateEssayPaperPrompt,
  useCaseRelevance: ['student', 'akademicke_psani', 'seminarne_prace', 'eseje']
}; 