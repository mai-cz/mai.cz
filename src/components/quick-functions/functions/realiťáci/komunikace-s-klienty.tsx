import { QuickFunction, FormField, FormData } from '../../types';
import { MessageSquare } from 'lucide-react';

const clientCommunicationFields: FormField[] = [
  {
    id: 'communicationType',
    label: 'Typ komunikace',
    type: 'select',
    required: true,
    options: [
      { label: 'První kontakt/představení', value: 'prvni_kontakt' },
      { label: 'Pozvánka na prohlídku', value: 'pozvanka_prohlidka' },
      { label: 'Follow-up po prohlídce', value: 'followup_prohlidka' },
      { label: 'Nabídka dalších nemovitostí', value: 'nabidka_nemovitosti' },
      { label: 'Informace o změnách ceny', value: 'zmena_ceny' },
      { label: 'Poděkování a reference', value: 'podekovani' }
    ],
    placeholder: 'Účel komunikace'
  },
  {
    id: 'clientType',
    label: 'Typ klienta',
    type: 'select',
    required: true,
    options: [
      { label: 'Kupující - první bydlení', value: 'kupujici_prvni' },
      { label: 'Kupující - zkušený investor', value: 'kupujici_investor' },
      { label: 'Prodávající - soukromník', value: 'prodavajici_soukromnik' },
      { label: 'Prodávající - developer', value: 'prodavajici_developer' },
      { label: 'Nájemce', value: 'najemce' }
    ],
    placeholder: 'S kým komunikujete'
  },
  {
    id: 'propertyDetails',
    label: 'Informace o nemovitosti',
    type: 'text',
    required: true,
    placeholder: 'Byt 3+1, Praha 2, 4,5 mil. Kč',
    description: 'Základní údaje o nemovitosti'
  },
  {
    id: 'clientName',
    label: 'Jméno klienta',
    type: 'text',
    required: false,
    placeholder: 'Pan/Paní...',
    description: 'Pro personalizaci komunikace'
  },
  {
    id: 'specificMessage',
    label: 'Specifické sdělení',
    type: 'textarea',
    required: true,
    placeholder: 'Detaily termínu prohlídky, změny v nabídce, odpovědi na otázky...',
    description: 'Co konkrétně chcete sdělit'
  },
  {
    id: 'urgency',
    label: 'Naléhavost',
    type: 'select',
    required: false,
    options: [
      { label: 'Standardní', value: 'standard' },
      { label: 'Důležité', value: 'dulezite' },
      { label: 'Urgentní', value: 'urgentni' }
    ],
    placeholder: 'Jak rychle potřebujete odpověď'
  },
  {
    id: 'communicationChannel',
    label: 'Komunikační kanál',
    type: 'select',
    required: true,
    options: [
      { label: 'E-mail', value: 'email' },
      { label: 'SMS', value: 'sms' },
      { label: 'WhatsApp', value: 'whatsapp' },
      { label: 'Telefonní hovor', value: 'telefon' }
    ],
    placeholder: 'Jak budete komunikovat'
  },
  {
    id: 'nextSteps',
    label: 'Další kroky',
    type: 'textarea',
    required: false,
    placeholder: 'Naplánovat prohlídku, připravit dokumenty, sjednat schůzku...',
    description: 'Co má následovat po této komunikaci'
  },
  {
    id: 'companyInfo',
    label: 'Informace o společnosti',
    type: 'text',
    required: false,
    placeholder: 'Název RK, licence, kontaktní údaje...',
    description: 'Pro podpis a kontaktní informace'
  },
  {
    id: 'personalStyle',
    label: 'Styl komunikace',
    type: 'select',
    required: true,
    options: [
      { label: 'Formální a profesionální', value: 'formalni' },
      { label: 'Přátelský a osobní', value: 'pratelsky' },
      { label: 'Stručný a věcný', value: 'strucny' }
    ],
    placeholder: 'Jak komunikovat'
  }
];

function generateClientCommunicationPrompt(data: FormData): string {
  return `Vytvoř profesionální komunikaci s klientem s těmito parametry:

TYP A KONTEXT:
- Typ komunikace: ${data.communicationType}
- Typ klienta: ${data.clientType}
- Komunikační kanál: ${data.communicationChannel}
- Styl komunikace: ${data.personalStyle}

ÚDAJE O NEMOVITOSTI:
${data.propertyDetails}

${data.clientName ? `KLIENT: ${data.clientName}` : ''}

SPECIFICKÉ SDĚLENÍ:
${data.specificMessage}

${data.urgency ? `NALÉHAVOST: ${data.urgency}` : ''}

${data.nextSteps ? `DALŠÍ KROKY:
${data.nextSteps}` : ''}

${data.companyInfo ? `SPOLEČNOST:
${data.companyInfo}` : ''}

Požadavky na komunikaci:
1. Začni vhodným oslovením podle typu klienta
2. Jasně uveď účel komunikace
3. Poskytni všechny potřebné informace
4. Použij profesionální, ale lidský tón
5. Přizpůsob jazyk zkušenostem klienta s nemovitostmi
6. Zahrň jasné call-to-action
7. Uveď kontaktní informace
8. Dodržuj etiku realitního makléřství
9. Optimalizuj pro daný komunikační kanál
10. Vytvoř důvěru a profesionalitu

Formát podle kanálu:
- E-mail: S předmětem, strukturovaný obsah
- SMS: Stručné, jasné, s nejdůležitějšími informacemi
- WhatsApp: Neformálnější, ale stále profesionální
- Telefon: Struktura pro telefonický rozhovor

Délka: Podle kanálu (SMS max 160 znaků, e-mail 150-300 slov)
Styl: ${data.personalStyle}
Jazyk: Čeština`;
}

export const clientCommunicationFunction: QuickFunction = {
  id: 'client-communication',
  title: 'Komunikace s klienty',
  description: 'Profesionální komunikační šablony pro různé scénáře v realitním business',
  icon: <MessageSquare className="w-4 h-4" />,
  category: 'realiťáci',
  tier: 'top',
  badge: '💬 Komunikace',
  formFields: clientCommunicationFields,
  generatePrompt: generateClientCommunicationPrompt,
  useCaseRelevance: ['realitni_makler', 'zakaznicka_komunikace']
}; 