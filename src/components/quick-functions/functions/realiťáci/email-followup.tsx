import { QuickFunction, FormField, FormData } from '../../types';
import { Mail } from 'lucide-react';

const emailFollowUpFields: FormField[] = [
  {
    id: 'followUpType',
    label: 'Typ follow-up',
    type: 'select',
    required: true,
    options: [
      { label: 'Po prohlídce nemovitosti', value: 'po_prohlidce' },
      { label: 'Po změně nabídky', value: 'zmena_nabidky' },
      { label: 'Pravidelný kontakt s klientem', value: 'pravidelny_kontakt' },
      { label: 'Reakce na dotaz klienta', value: 'reakce_dotaz' },
      { label: 'Pozvánka na nové nemovitosti', value: 'nove_nemovitosti' },
      { label: 'Příprava na podpis smlouvy', value: 'priprava_smlouva' }
    ],
    placeholder: 'Důvod follow-up emailu'
  },
  {
    id: 'clientStage',
    label: 'Fáze klienta',
    type: 'select',
    required: true,
    options: [
      { label: 'První kontakt', value: 'prvni_kontakt' },
      { label: 'Aktivní zájemce', value: 'aktivni_zajemce' },
      { label: 'Po prohlídce - zvažuje', value: 'po_prohlidce' },
      { label: 'Připraven jednat', value: 'pripraven_jednat' },
      { label: 'Dlouhodobý klient', value: 'dlouhodoby' }
    ],
    placeholder: 'V jaké fázi se klient nachází'
  },
  {
    id: 'propertyInfo',
    label: 'Informace o nemovitosti',
    type: 'text',
    required: true,
    placeholder: 'Byt 3+1, Praha 2, Vinohrady, 4,5 mil. Kč',
    description: 'Základní údaje o nemovitosti'
  },
  {
    id: 'clientName',
    label: 'Jméno klienta',
    type: 'text',
    required: false,
    placeholder: 'Pan Novák, Paní Svobodová...',
    description: 'Pro personalizaci emailu'
  },
  {
    id: 'previousInteraction',
    label: 'Předchozí interakce',
    type: 'textarea',
    required: true,
    placeholder: 'Prohlídka 15.1., klient se zajímal o..., zmínil dotazy ohledně...',
    description: 'Co se událo při posledním kontaktu'
  },
  {
    id: 'specificUpdate',
    label: 'Nové informace/aktuality',
    type: 'textarea',
    required: false,
    placeholder: 'Snížení ceny, nové fotky, oprava vytápění, konkurenční nabídka...',
    description: 'Co nového se stalo od posledního kontaktu'
  },
  {
    id: 'nextSteps',
    label: 'Navrhované další kroky',
    type: 'textarea',
    required: true,
    placeholder: 'Druhá prohlídka, setkání s právníkem, příprava financování...',
    description: 'Co by mělo následovat'
  },
  {
    id: 'urgency',
    label: 'Naléhavost',
    type: 'select',
    required: false,
    options: [
      { label: 'Bez časového tlaku', value: 'bez_tlaku' },
      { label: 'Mírně urgentní', value: 'mirne_urgentni' },
      { label: 'Vysoká priorita', value: 'vysoka_priorita' }
    ],
    placeholder: 'Jak urgentní je odpověď'
  },
  {
    id: 'competitiveInfo',
    label: 'Informace o konkurenci',
    type: 'textarea',
    required: false,
    placeholder: 'Jiní zájemci, podobné nabídky na trhu, cenové srovnání...',
    description: 'Relevantní tržní kontext'
  },
  {
    id: 'personalTouch',
    label: 'Osobní poznámka',
    type: 'textarea',
    required: false,
    placeholder: 'Reference na předchozí rozhovor, rodinné potřeby, speciální požadavky...',
    description: 'Osobní detaily pro navázání vztahu'
  },
  {
    id: 'emailTone',
    label: 'Tón emailu',
    type: 'select',
    required: true,
    options: [
      { label: 'Profesionální a formální', value: 'formalni' },
      { label: 'Přátelský a osobní', value: 'pratelsky' },
      { label: 'Obchodní a přesvědčivý', value: 'obchodni' },
      { label: 'Informativní a faktický', value: 'informativni' }
    ],
    placeholder: 'Jak má email působit'
  }
];

function generateEmailFollowUpPrompt(data: FormData): string {
  return `Vytvoř profesionální follow-up email pro realitního makléře s těmito parametry:

TYP A KONTEXT:
- Typ follow-up: ${data.followUpType}
- Fáze klienta: ${data.clientStage}
- Tón emailu: ${data.emailTone}

ÚDAJE O NEMOVITOSTI:
${data.propertyInfo}

${data.clientName ? `KLIENT: ${data.clientName}` : ''}

PŘEDCHOZÍ INTERAKCE:
${data.previousInteraction}

${data.specificUpdate ? `NOVÉ INFORMACE:
${data.specificUpdate}` : ''}

NAVRHOVANÉ DALŠÍ KROKY:
${data.nextSteps}

${data.urgency ? `NALÉHAVOST: ${data.urgency}` : ''}

${data.competitiveInfo ? `INFORMACE O KONKURENCI:
${data.competitiveInfo}` : ''}

${data.personalTouch ? `OSOBNÍ POZNÁMKA:
${data.personalTouch}` : ''}

Požadavky na follow-up email:
1. Vytvoř relevantní a poutavý předmět emailu
2. Začni personalizovaným oslovením
3. Navažuj na předchozí interakci
4. Poskytni nové užitečné informace
5. Zdůrazni hodnotu a příležitosti
6. Navrhni konkrétní další kroky
7. Vytvoř pocit urgence (pokud je relevantní)
8. Zahrň profesionální podpis
9. Udržuj vztah a důvěru
10. Motivuj k rychlé odpovědi/akci

Struktura emailu:
- Předmět: Krátký a specifický
- Oslovení: Personalizované
- Úvodní věta: Navázání na předchozí kontakt
- Hlavní obsah: Nové informace a aktualizace
- Call-to-action: Jasné další kroky
- Uzavření: Profesionální a přátelské
- Podpis: Kontaktní informace

Délka: 150-250 slov
Styl: ${data.emailTone}
Jazyk: Čeština`;
}

export const emailFollowUpFunction: QuickFunction = {
  id: 'email-followup',
  title: 'Email follow-up',
  description: 'Systematické follow-up emaily pro udržení vztahů s klienty a uzavření obchodů',
  icon: <Mail className="w-4 h-4" />,
  category: 'realiťáci',
  tier: 'top',
  badge: '📧 Follow-up',
  formFields: emailFollowUpFields,
  generatePrompt: generateEmailFollowUpPrompt,
  useCaseRelevance: ['realitni_makler', 'zakaznicka_komunikace', 'email_marketing']
}; 