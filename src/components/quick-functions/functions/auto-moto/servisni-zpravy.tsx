import { QuickFunction, FormField, FormData } from '../../types';
import { Wrench, Camera, FileText, CheckCircle } from 'lucide-react';

const serviceReportsFields: FormField[] = [
  {
    id: 'servicePhotos',
    label: 'Fotografie před/po servisu',
    type: 'file',
    required: false,
    multiple: true,
    accept: 'image/*',
    placeholder: 'Nahrajte fotografie z provádění servisu',
    description: 'Fotografie před servisem, během prací a po dokončení',
    priority: 1
  },
  {
    id: 'vehicleInfo',
    label: 'Údaje o vozidle',
    type: 'textarea',
    required: true,
    placeholder: 'Škoda Octavia III, SPZ: 2B3 4567, VIN: TMBJK123456789012, rok výroby 2018, motor 1.6 TDI',
    description: 'Identifikační údaje vozidla (značka, model, SPZ, VIN, rok, motor)',
    priority: 2
  },
  {
    id: 'customerInfo',
    label: 'Údaje o zákazníkovi',
    type: 'textarea',
    required: true,
    placeholder: 'Jméno: Jan Novák, Telefon: 777 123 456, E-mail: jan.novak@email.cz',
    description: 'Kontaktní údaje majitele vozidla',
    priority: 3
  },
  {
    id: 'mileage',
    label: 'Stav tachometru',
    type: 'number',
    required: true,
    placeholder: '85000',
    description: 'Aktuální stav kilometrů při přijetí do servisu',
    priority: 4
  },
  {
    id: 'serviceType',
    label: 'Typ servisu',
    type: 'select',
    required: true,
    options: [
      { label: '🔧 Pravidelný servis (malý)', value: 'servis_maly' },
      { label: '🔩 Pravidelný servis (velký)', value: 'servis_velky' },
      { label: '🚗 Příprava na STK/emisní kontrolu', value: 'stk_emise' },
      { label: '⚠️ Oprava/odstranění závady', value: 'oprava' },
      { label: '🏁 Předprodejní příprava', value: 'predprodejni' },
      { label: '🔍 Diagnostika', value: 'diagnostika' },
      { label: '🛞 Přezouvání/geometrie', value: 'pneumatiky' },
      { label: '🎨 Karosářské práce', value: 'karosarie' }
    ],
    placeholder: 'Vyberte typ prováděného servisu',
    priority: 5
  },
  {
    id: 'workPerformed',
    label: 'Provedené práce',
    type: 'textarea',
    required: true,
    placeholder: 'Výměna motorového oleje a filtru, kontrola brzd, výměna kabinového filtru, diagnostika motoru...',
    description: 'Detailní popis všech provedených prací a výměn',
    priority: 6
  },
  {
    id: 'partsUsed',
    label: 'Použité díly a materiály',
    type: 'textarea',
    required: true,
    placeholder: 'Motorový olej 5W-30 5L (Castrol), Olejový filtr (Mann W67/2), Kabinový filtr (Bosch)...',
    description: 'Seznam všech použitých náhradních dílů a materiálů s čísly dílů',
    priority: 7
  },
  {
    id: 'issuesFound',
    label: 'Zjištěné závady/doporučení',
    type: 'textarea',
    required: false,
    placeholder: 'Opotřebené přední brzdové destičky (zbývá 30%), úniky oleje z diferenciálu...',
    description: 'Závady nalezené během servisu a doporučení pro budoucí opravy',
    priority: 8
  },
  {
    id: 'nextServiceDue',
    label: 'Další servis doporučen',
    type: 'text',
    required: false,
    placeholder: '95 000 km nebo za 12 měsíců',
    description: 'Kdy je doporučen další servis (km nebo datum)',
    priority: 9
  },
  {
    id: 'laborHours',
    label: 'Normohodiny práce',
    type: 'number',
    required: true,
    placeholder: '2.5',
    description: 'Celkový čas strávený prací na vozidle',
    priority: 10
  },
  {
    id: 'warranty',
    label: 'Záruka na práce',
    type: 'select',
    required: true,
    options: [
      { label: '6 měsíců / 10 000 km', value: '6m_10k' },
      { label: '12 měsíců / 20 000 km', value: '12m_20k' },
      { label: '24 měsíců / 40 000 km', value: '24m_40k' },
      { label: 'Podle záruky výrobce', value: 'vyrobce' },
      { label: 'Bez záruky', value: 'bez_zaruky' }
    ],
    placeholder: 'Vyberte záruku na provedené práce',
    priority: 11
  },
  {
    id: 'technician',
    label: 'Technik/mechanik',
    type: 'text',
    required: true,
    placeholder: 'Petr Svoboda',
    description: 'Jméno technika, který práce prováděl',
    priority: 12
  },
  {
    id: 'additionalNotes',
    label: 'Dodatečné poznámky',
    type: 'textarea',
    required: false,
    placeholder: 'Speciální pokyny, doporučení pro zákazníka, další informace...',
    description: 'Jakékoliv další důležité informace k servisu',
    priority: 13
  }
];

const generateServiceReportsPrompt = (data: FormData): string => {
  return `Vytvoř profesionální servisní dokumentaci pro auto/moto servis s těmito údaji:

VOZIDLO A ZÁKAZNÍK:
Vozidlo: ${data.vehicleInfo}
Zákazník: ${data.customerInfo}
Stav tachometru: ${data.mileage} km

SERVIS:
Typ servisu: ${data.serviceType}
Technik: ${data.technician}
Normohodiny: ${data.laborHours}
Záruka: ${data.warranty}

PRÁCE A DÍLY:
Provedené práce: ${data.workPerformed}
Použité díly: ${data.partsUsed}

${data.issuesFound ? `ZJIŠTĚNÉ ZÁVADY:
${data.issuesFound}` : ''}

${data.nextServiceDue ? `DALŠÍ SERVIS: ${data.nextServiceDue}` : ''}

${data.additionalNotes ? `POZNÁMKY: ${data.additionalNotes}` : ''}

Požadavky na dokumentaci:
1. Vytvoř oficiální servisní protokol pro zákazníka
2. Sestav kontrolní list pro interní potřeby servisu
3. Vygeneruj zárukové podmínky a pokyny
4. Připrav doporučení pro budoucí údržbu
5. Zahrň všechny povinné údaje podle českých standardů
6. Použij profesionální terminologii
7. Strukturuj pro snadné archivování

Výstup by měl obsahovat:
- Servisní protokol pro zákazníka
- Kontrolní list mechanika
- Zárukové podmínky
- Plán budoucí údržby

Styl: Profesionální, technicky přesný, zákaznicky orientovaný
Jazyk: Čeština
Délka: Každý dokument 200-350 slov`;
};

export const serviceReportsFunction: QuickFunction = {
  id: 'service-reports',
  title: 'Servisní zprávy a kontrolní protokoly',
  description: 'Generuje kompletní servisní dokumentaci, protokoly a zárukové listy pro autoservisy a mechaniky',
  icon: <Wrench className="w-4 h-4" />,
  image: '/servisni-zpravy.png',
  category: 'auto-moto',
  tier: 'high',
  badge: '🔧 Servis',
  formFields: serviceReportsFields,
  generatePrompt: generateServiceReportsPrompt,
  useCaseRelevance: ['autoservisy', 'mechanici', 'servisni_dokumentace']
}; 