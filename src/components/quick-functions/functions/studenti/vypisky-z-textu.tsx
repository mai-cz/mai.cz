import { QuickFunction, FormField, FormData } from '../../types';
import { FileText } from 'lucide-react';

const textSummaryFields: FormField[] = [
  {
    id: 'summaryType',
    label: 'Typ výpisků',
    type: 'select',
    required: true,
    options: [
      { label: 'Stručné shrnutí hlavních bodů', value: 'strucne_shrnuti' },
      { label: 'Detailní výpisky pro studium', value: 'detailni_vypisky' },
      { label: 'Příprava na zkoušku', value: 'priprava_zkouska' },
      { label: 'Výpisky pro seminární práci', value: 'seminalni_prace' },
      { label: 'Tahák/rychlé opakování', value: 'tahak' },
      { label: 'Kritická analýza textu', value: 'kriticka_analyza' }
    ],
    placeholder: 'Účel výpisků'
  },
  {
    id: 'sourceText',
    label: 'Zdrojový text',
    type: 'textarea',
    required: true,
    placeholder: 'Vložte text, ze kterého chcete udělat výpisky (článek, kapitola z knihy, přednáška...)',
    description: 'Text, ze kterého chcete vytvořit výpisky'
  },
  {
    id: 'subject',
    label: 'Předmět/Obor',
    type: 'select',
    required: true,
    options: [
      { label: 'Historie', value: 'historie' },
      { label: 'Literatura/Čeština', value: 'literatura' },
      { label: 'Biologie', value: 'biologie' },
      { label: 'Chemie', value: 'chemie' },
      { label: 'Fyzika', value: 'fyzika' },
      { label: 'Matematika', value: 'matematika' },
      { label: 'Ekonomie', value: 'ekonomie' },
      { label: 'Právo', value: 'pravo' },
      { label: 'Psychologie', value: 'psychologie' },
      { label: 'Sociologie', value: 'sociologie' },
      { label: 'Filozofie', value: 'filozofie' },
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
      { label: 'Doktorské studium', value: 'doktorske' },
      { label: 'Celoživotní vzdělávání', value: 'celozivotni' }
    ],
    placeholder: 'Vaše úroveň studia'
  },
  {
    id: 'focusAreas',
    label: 'Klíčové oblasti/témata',
    type: 'textarea',
    required: false,
    placeholder: 'Důležité termíny, koncepty nebo témata, na která se chcete zaměřit...',
    description: 'Co je pro vás v textu nejdůležitější'
  },
  {
    id: 'studyPurpose',
    label: 'Účel studia',
    type: 'select',
    required: true,
    options: [
      { label: 'Příprava na zkoušku', value: 'zkouska' },
      { label: 'Seminární/Bakalářská práce', value: 'zaverecna_prace' },
      { label: 'Prezentace/Referát', value: 'prezentace' },
      { label: 'Osobní vzdělávání', value: 'osobni_vzdelavani' },
      { label: 'Opakování učiva', value: 'opakovani' }
    ],
    placeholder: 'K čemu budete výpisky používat'
  },
  {
    id: 'outputFormat',
    label: 'Preferovaný formát',
    type: 'select',
    required: true,
    options: [
      { label: 'Odrážky a seznamy', value: 'odrazky' },
      { label: 'Strukturované poznámky', value: 'strukturovane' },
      { label: 'Mapy myšlení', value: 'myslenkove_mapy' },
      { label: 'Otázky a odpovědi', value: 'otazky_odpovedi' },
      { label: 'Tabulky a schémata', value: 'tabulky' },
      { label: 'Kombinovaný přístup', value: 'kombinovany' }
    ],
    placeholder: 'Jak chcete výpisky strukturovat'
  },
  {
    id: 'detailLevel',
    label: 'Úroveň detailu',
    type: 'select',
    required: true,
    options: [
      { label: 'Základní body (25% původního textu)', value: 'zakladni' },
      { label: 'Středně detailní (40% textu)', value: 'stredni' },
      { label: 'Podrobné (60% textu)', value: 'podrobne' },
      { label: 'Velmi detailní (80% textu)', value: 'velmi_podrobne' }
    ],
    placeholder: 'Jak detailní mají být výpisky'
  },
  {
    id: 'includeExamples',
    label: 'Zahrnout příklady',
    type: 'select',
    required: false,
    options: [
      { label: 'Ano - všechny příklady', value: 'vsechny_priklady' },
      { label: 'Pouze klíčové příklady', value: 'klicove_priklady' },
      { label: 'Ne - pouze teorie', value: 'jen_teorie' }
    ],
    placeholder: 'Jak pracovat s příklady v textu'
  },
  {
    id: 'memoryAids',
    label: 'Pomůcky pro zapamatování',
    type: 'select',
    required: false,
    options: [
      { label: 'Mnemonické pomůcky', value: 'mnemonicke' },
      { label: 'Zkratky a akronymy', value: 'zkratky' },
      { label: 'Vizuální schémata', value: 'vizualni' },
      { label: 'Slovní asociace', value: 'asociace' },
      { label: 'Bez speciálních pomůcek', value: 'bez_pomocek' }
    ],
    placeholder: 'Pomůcky pro lepší zapamatování'
  }
];

function generateTextSummaryPrompt(data: FormData): string {
  return `Vytvoř studijní výpisky z textu s těmito parametry:

TYP A ÚČEL VÝPISKŮ:
- Typ výpisků: ${data.summaryType}
- Účel studia: ${data.studyPurpose}
- Preferovaný formát: ${data.outputFormat}
- Úroveň detailu: ${data.detailLevel}

AKADEMICKÝ KONTEXT:
- Předmět/Obor: ${data.subject}
- Úroveň studia: ${data.academicLevel}

${data.focusAreas ? `KLÍČOVÉ OBLASTI:
${data.focusAreas}` : ''}

${data.includeExamples ? `PRÁCE S PŘÍKLADY: ${data.includeExamples}` : ''}
${data.memoryAids ? `POMŮCKY PRO ZAPAMATOVÁNÍ: ${data.memoryAids}` : ''}

ZDROJOVÝ TEXT:
${data.sourceText}

Požadavky na výpisky:
1. Identifikuj a zvýrazni hlavní myšlenky a koncepty
2. Strukturuj informace logicky podle oboru
3. Používej jasný a srozumitelný jazyk
4. Přizpůsob styl akademické úrovni
5. Zahrň klíčové termíny a definice
6. Vytvoř hierarchii důležitosti informací
7. Zahrň praktické příklady (pokud relevantní)
8. Dodržuj zvolený formát a úroveň detailu
9. Vytvoř pomůcky pro zapamatování (pokud požadováno)
10. Optimalizuj pro zadaný účel studia

Struktura výpisků podle formátu:
- Odrážky: Hierarchické seznamy s hlavními a vedlejšími body
- Strukturované: Jasné sekce s nadpisy a podnadpisy
- Mapy myšlení: Centrální téma s větvícími se souvislostmi
- Otázky/odpovědi: Testovací formát pro aktivní učení
- Tabulky: Systematické porovnání a kategorizace
- Kombinovaný: Mix různých formátů pro maximální efektivitu

Speciální přístupy podle oboru:
- Přírodní vědy: Formule, procesy, definice
- Humanitní obory: Chronologie, interpretace, kontexty
- Společenské vědy: Teorie, studie, aplikace
- Jazyky: Gramatika, slovník, příklady

Pomůcky pro zapamatování:
- Mnemonické: Věty a fráze pro zapamatování
- Zkratky: Akronymy pro složité koncepty
- Vizuální: ASCII schémata a diagramy
- Asociace: Propojení s známými koncepty

Délka: Podle zvolené úrovně detailu
Styl: Studijní, systematický, jasný
Jazyk: Čeština s odbornými termíny`;
}

export const textSummaryFunction: QuickFunction = {
  id: 'text-summary-notes',
  title: 'Výpisky z textu',
  description: 'Strukturované výpisky a poznámky z textů pro efektivní studium',
  icon: <FileText className="w-4 h-4" />,
  category: 'studenti',
  tier: 'high',
  badge: 'Studijní materiály',
  formFields: textSummaryFields,
  generatePrompt: generateTextSummaryPrompt,
  useCaseRelevance: ['student', 'studijni_materialy', 'vypisky', 'priprava_zkousky']
}; 