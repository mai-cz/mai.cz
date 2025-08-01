import { QuickFunction, FormField, FormData } from '../../types';
import { MessageSquare } from 'lucide-react';

const freelancerCommunicationFields: FormField[] = [
  {
    id: 'communicationType',
    label: 'Typ komunikace',
    type: 'select',
    required: true,
    options: [
      { label: 'Úvodní představení', value: 'uvodni_predstaveni' },
      { label: 'Update o průběhu projektu', value: 'update_prubeh' },
      { label: 'Dotaz na zpětnou vazbu', value: 'dotaz_feedback' },
      { label: 'Řešení problému/komplikace', value: 'reseni_problemu' },
      { label: 'Žádost o dodatečné informace', value: 'zadost_info' },
      { label: 'Dodání hotové práce', value: 'dodani_prace' },
      { label: 'Následné služby/údržba', value: 'nasledne_sluzby' }
    ],
    placeholder: 'Účel komunikace'
  },
  {
    id: 'projectStage',
    label: 'Fáze projektu',
    type: 'select',
    required: true,
    options: [
      { label: 'Před začátkem projektu', value: 'pred_zacatkem' },
      { label: 'Úvodní fáze', value: 'uvodni_faze' },
      { label: 'Průběh práce', value: 'prubeh_prace' },
      { label: 'Testování/Revize', value: 'testovani_revize' },
      { label: 'Dokončení', value: 'dokonceni' },
      { label: 'Po dokončení projektu', value: 'po_dokonceni' }
    ],
    placeholder: 'V jaké fázi se projekt nachází'
  },
  {
    id: 'clientRelationship',
    label: 'Vztah s klientem',
    type: 'select',
    required: true,
    options: [
      { label: 'Nový klient - první spolupráce', value: 'novy_klient' },
      { label: 'Opakující klient', value: 'opakujici_klient' },
      { label: 'Dlouhodobý partner', value: 'dlouhodoby_partner' },
      { label: 'Problematický klient', value: 'problematicky_klient' }
    ],
    placeholder: 'Jaký máte vztah s klientem'
  },
  {
    id: 'projectDetails',
    label: 'Detaily projektu/situace',
    type: 'textarea',
    required: true,
    placeholder: 'Tvorba webových stránek pro restauraci, dokončeno 70%, čeká se na obsah...',
    description: 'Stručný popis projektu a aktuální situace'
  },
  {
    id: 'specificMessage',
    label: 'Specifické sdělení',
    type: 'textarea',
    required: true,
    placeholder: 'Potřebuji fotky produktů, mám dotaz ohledně funkcionality, narazil jsem na problém...',
    description: 'Co konkrétně chcete klientovi sdělit'
  },
  {
    id: 'urgency',
    label: 'Naléhavost',
    type: 'select',
    required: false,
    options: [
      { label: 'Rutinní komunikace', value: 'rutinni' },
      { label: 'Důležité', value: 'dulezite' },
      { label: 'Urgentní', value: 'urgentni' },
      { label: 'Kritické', value: 'kriticke' }
    ],
    placeholder: 'Jak urgentní je komunikace'
  },
  {
    id: 'expectedResponse',
    label: 'Očekávaná odpověď',
    type: 'textarea',
    required: false,
    placeholder: 'Schválení návrhu, dodání materiálů, potvrzení termínu...',
    description: 'Co od klienta očekáváte nebo potřebujete'
  },
  {
    id: 'timeline',
    label: 'Časový rámec',
    type: 'text',
    required: false,
    placeholder: 'Do zítřka, do konce týdne, není urgentní...',
    description: 'Kdy potřebujete odpověď nebo reakci'
  },
  {
    id: 'attachments',
    label: 'Přílohy/Odkazy',
    type: 'textarea',
    required: false,
    placeholder: 'Náhled webu na: www.example.com, screenshot v příloze...',
    description: 'Odkazy nebo přílohy, které posíláte'
  },
  {
    id: 'nextSteps',
    label: 'Další kroky',
    type: 'textarea',
    required: false,
    placeholder: 'Po schválení pokračuji v implementaci, naplánujeme schůzku...',
    description: 'Co se bude dít po této komunikaci'
  },
  {
    id: 'communicationStyle',
    label: 'Styl komunikace',
    type: 'select',
    required: true,
    options: [
      { label: 'Formální a profesionální', value: 'formalni' },
      { label: 'Přátelský ale profesionální', value: 'pratelsky_profesionalni' },
      { label: 'Neformální a relaxovaný', value: 'neformalni' },
      { label: 'Stručný a věcný', value: 'strucny' }
    ],
    placeholder: 'Jak komunikovat s klientem'
  },
  {
    id: 'problemSeverity',
    label: 'Závažnost problému',
    type: 'select',
    required: false,
    options: [
      { label: 'Bez problému', value: 'bez_problemu' },
      { label: 'Drobná komplikace', value: 'drobna_komplikace' },
      { label: 'Středně závažný problém', value: 'stredni_problem' },
      { label: 'Vážný problém', value: 'vazny_problem' }
    ],
    placeholder: 'Pokud řešíte problém'
  }
];

function generateFreelancerCommunicationPrompt(data: FormData): string {
  return `Vytvoř profesionální komunikaci freelancera s klientem s těmito parametry:

TYP A KONTEXT:
- Typ komunikace: ${data.communicationType}
- Fáze projektu: ${data.projectStage}
- Vztah s klientem: ${data.clientRelationship}
- Styl komunikace: ${data.communicationStyle}

PROJEKT A SITUACE:
${data.projectDetails}

SPECIFICKÉ SDĚLENÍ:
${data.specificMessage}

${data.urgency ? `NALÉHAVOST: ${data.urgency}` : ''}

${data.expectedResponse ? `OČEKÁVANÁ ODPOVĚĎ:
${data.expectedResponse}` : ''}

${data.timeline ? `ČASOVÝ RÁMEC: ${data.timeline}` : ''}

${data.attachments ? `PŘÍLOHY/ODKAZY:
${data.attachments}` : ''}

${data.nextSteps ? `DALŠÍ KROKY:
${data.nextSteps}` : ''}

${data.problemSeverity ? `ZÁVAŽNOST PROBLÉMU: ${data.problemSeverity}` : ''}

Požadavky na komunikaci:
1. Začni vhodným oslovením podle vztahu s klientem
2. Jasně komunikuj účel zprávy
3. Buď transparentní a čestný
4. Strukturuj informace logicky
5. Přizpůsob tón vztahu s klientem
6. Navrhni konkrétní další kroky
7. Vytvoř důvěru a profesionalitu
8. Ukáž, že projekt máte pod kontrolou
9. Buď proaktivní a pozitivní
10. Zahrň jasné očekávání

Struktura komunikace:
- Oslovení a úvod
- Kontext a aktuální stav
- Hlavní sdělení nebo dotaz
- Detaily a vysvětlení (pokud potřeba)
- Očekávání a další kroky
- Uzavření a kontakt

Tón komunikace:
- Podle stylu a vztahu s klientem
- Profesionální ale lidský
- Pozitivní a konstruktivní
- Orientovaný na řešení

Speciální pokyny podle typu:
- Update: Konkrétní progress a milníky
- Problém: Řešení, ne pouze popis problému
- Dotaz: Jasně formulované otázky
- Dodání: Highlight klíčových výsledků

Délka: 100-250 slov
Styl: ${data.communicationStyle}
Jazyk: Čeština`;
}

export const freelancerCommunicationFunction: QuickFunction = {
  id: 'freelancer-communication',
  title: 'Komunikace s klienty',
  description: 'Profesionální komunikační šablony pro freelancery pro různé fáze projektů',
  icon: <MessageSquare className="w-4 h-4" />,
  category: 'freelanceři',
  tier: 'top',
  badge: '💬 Komunikace',
  formFields: freelancerCommunicationFields,
  generatePrompt: generateFreelancerCommunicationPrompt,
  useCaseRelevance: ['freelancer', 'zakaznicka_komunikace', 'projektovy_management']
}; 