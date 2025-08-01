import { QuickFunction, FormField, FormData } from '../../types';
import { MessageCircle, Clock, Heart, Star } from 'lucide-react';

const followUpCommunicationFields: FormField[] = [
  {
    id: 'communicationType',
    label: 'Typ follow-up komunikace',
    type: 'select',
    required: true,
    options: [
      { label: '🚗 Follow-up po prodeji vozidla', value: 'po_prodeji' },
      { label: '🔧 Follow-up po servisu', value: 'po_servisu' },
      { label: '📅 Připomínka servisní kontroly', value: 'pripominka_servis' },
      { label: '🛞 Připomínka výměny pneumatik', value: 'pripominka_pneumatiky' },
      { label: '📝 Připomínka STK/emisí', value: 'pripominka_stk' },
      { label: '⭐ Žádost o recenzi/hodnocení', value: 'zadost_recenzi' },
      { label: '🎉 Gratulace k výročí', value: 'vyroci' },
      { label: '🎁 Nabídka dalších služeb', value: 'dalsi_sluzby' }
    ],
    placeholder: 'Vyberte typ komunikace',
    priority: 1
  },
  {
    id: 'customerInfo',
    label: 'Údaje o zákazníkovi',
    type: 'textarea',
    required: true,
    placeholder: 'Pan/Paní Novák, věrný zákazník od roku 2020, majitel Škoda Octavia',
    description: 'Základní informace o zákazníkovi a historii',
    priority: 2
  },
  {
    id: 'vehicleInfo',
    label: 'Údaje o vozidle',
    type: 'textarea',
    required: true,
    placeholder: 'Škoda Octavia III Combi, rok 2019, naposledy v servisu 15.1.2024',
    description: 'Informace o vozidle zákazníka',
    priority: 3
  },
  {
    id: 'lastInteraction',
    label: 'Poslední kontakt/služba',
    type: 'textarea',
    required: true,
    placeholder: 'Prodej vozidla 15.12.2023, pravidelný servis 10.1.2024, výměna brzd...',
    description: 'Co se stalo při posledním kontaktu',
    priority: 4
  },
  {
    id: 'timeSinceLastContact',
    label: 'Doba od posledního kontaktu',
    type: 'select',
    required: true,
    options: [
      { label: '1 týden', value: '1_tyden' },
      { label: '2 týdny', value: '2_tydny' },
      { label: '1 měsíc', value: '1_mesic' },
      { label: '3 měsíce', value: '3_mesice' },
      { label: '6 měsíců', value: '6_mesicu' },
      { label: '1 rok', value: '1_rok' },
      { label: 'Více než rok', value: 'vice_rok' }
    ],
    placeholder: 'Jak dlouho od posledního kontaktu',
    priority: 5
  },
  {
    id: 'communicationGoal',
    label: 'Cíl komunikace',
    type: 'select',
    required: true,
    options: [
      { label: '😊 Zjistit spokojenost zákazníka', value: 'spokojenost' },
      { label: '🔧 Nabídnout další servisní služby', value: 'servisni_sluzby' },
      { label: '🛞 Připomenout sezónní výměnu', value: 'sezonni_vymena' },
      { label: '⭐ Získat recenzi/doporučení', value: 'recenze' },
      { label: '🎯 Udržet vztah se zákazníkem', value: 'udrzet_vztah' },
      { label: '📈 Nabídnout upgrade/nákup', value: 'prodej' },
      { label: '🏆 Poděkovat za věrnost', value: 'podekovat' }
    ],
    placeholder: 'Hlavní cíl této komunikace',
    priority: 6
  },
  {
    id: 'customerPersonality',
    label: 'Typ zákazníka',
    type: 'select',
    required: true,
    options: [
      { label: '😊 Přátelský a komunikativní', value: 'pratelsky' },
      { label: '💼 Obchodní a praktický', value: 'obchodni' },
      { label: '🤓 Technicky orientovaný', value: 'technicky' },
      { label: '⏰ Časově vytížený', value: 'vytizeny' },
      { label: '💰 Orientovaný na cenu', value: 'cenovy' },
      { label: '🏆 Požaduje prémiové služby', value: 'premium' },
      { label: '👴 Senior (potřebuje detaily)', value: 'senior' }
    ],
    placeholder: 'Jaký je zákazník',
    priority: 7
  },
  {
    id: 'preferredChannel',
    label: 'Preferovaný kanál komunikace',
    type: 'select',
    required: true,
    options: [
      { label: '📧 E-mail', value: 'email' },
      { label: '📱 SMS', value: 'sms' },
      { label: '📞 Telefonní hovor', value: 'telefon' },
      { label: '💬 WhatsApp/Messenger', value: 'messenger' },
      { label: '📮 Poštovní zásilka', value: 'posta' },
      { label: '🏢 Osobní návštěva', value: 'osobne' }
    ],
    placeholder: 'Jak zákazník preferuje komunikaci',
    priority: 8
  },
  {
    id: 'specificOffer',
    label: 'Konkrétní nabídka/akce',
    type: 'textarea',
    required: false,
    placeholder: '20% sleva na jarní servis, bezplatná kontrola před cestou, výměna zimních pneumatik...',
    description: 'Pokud máte konkrétní nabídku pro zákazníka',
    priority: 9
  },
  {
    id: 'upcomingNeeds',
    label: 'Očekávané potřeby',
    type: 'textarea',
    required: false,
    placeholder: 'STK za 3 měsíce, výměna na letní pneumatiky, plánuje koupi nového auta...',
    description: 'Co zákazník pravděpodobně bude potřebovat',
    priority: 10
  },
  {
    id: 'personalTouch',
    label: 'Osobní prvek',
    type: 'textarea',
    required: false,
    placeholder: 'Vzpomínka na narozeniny, dosažení mety kilometrů, rodinná událost...',
    description: 'Něco osobního pro vytvoření vztahu',
    priority: 11
  },
  {
    id: 'urgencyLevel',
    label: 'Naléhavost komunikace',
    type: 'select',
    required: true,
    options: [
      { label: '🔥 Urgentní (bezpečnost)', value: 'urgentni' },
      { label: '⚠️ Důležité (termín)', value: 'dulezite' },
      { label: '📅 Plánované (pravidelné)', value: 'planovane' },
      { label: '💬 Neformální (vztahové)', value: 'neformalni' }
    ],
    placeholder: 'Jak naléhavé je to kontaktovat',
    priority: 12
  }
];

const generateFollowUpCommunicationPrompt = (data: FormData): string => {
  return `Vytvoř profesionální follow-up komunikaci pro auto/moto zákazníka:

TYP KOMUNIKACE: ${data.communicationType}
CÍL: ${data.communicationGoal}
KANÁL: ${data.preferredChannel}

ZÁKAZNÍK:
${data.customerInfo}
Typ osobnosti: ${data.customerPersonality}

VOZIDLO: ${data.vehicleInfo}

KONTEXT:
Poslední kontakt: ${data.lastInteraction}
Doba od kontaktu: ${data.timeSinceLastContact}
Naléhavost: ${data.urgencyLevel}

${data.specificOffer ? `NABÍDKA:
${data.specificOffer}` : ''}

${data.upcomingNeeds ? `OČEKÁVANÉ POTŘEBY:
${data.upcomingNeeds}` : ''}

${data.personalTouch ? `OSOBNÍ PRVEK:
${data.personalTouch}` : ''}

Požadavky na komunikaci:
1. Přizpůsob tón a styl typu zákazníka
2. Použij správný formát pro zvolený kanál
3. Vytvoř osobní a autentický přístup
4. Zahrň konkrétní hodnotu pro zákazníka
5. Připrav jasný call-to-action
6. Ukaž, že si zákazníka vážíte
7. Buď stručný ale informativní
8. Motivuj k další spolupráci

Výstup podle kanálu:
- E-mail: Předmět + strukturovaný text
- SMS: Krátká zpráva do 160 znaků
- Telefon: Script pro hovor
- Messenger: Neformální zpráva
- Osobně: Poznámky k rozhovoru

Styl: Dle typu zákazníka - přátelský/obchodní/technický
Jazyk: Čeština
Délka: Přizpůsobená kanálu (SMS 160 znaků, e-mail 200-400 slov)`;
};

export const followUpCommunicationFunction: QuickFunction = {
  id: 'follow-up-communication',
  title: 'Follow-up komunikace po prodeji/servisu',
  description: 'Generuje personalizované follow-up zprávy pro udržení vztahů se zákazníky po prodeji nebo servisu',
  icon: <MessageCircle className="w-4 h-4" />,
  category: 'auto-moto',
  tier: 'high',
  badge: '📊 CRM',
  formFields: followUpCommunicationFields,
  generatePrompt: generateFollowUpCommunicationPrompt,
  useCaseRelevance: ['zakaznicke_vztahy', 'follow_up', 'crm']
}; 