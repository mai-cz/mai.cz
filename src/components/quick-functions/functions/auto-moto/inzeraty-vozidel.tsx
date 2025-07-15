import { QuickFunction, FormField, FormData } from '../../types';
import { Car } from 'lucide-react';

const vehicleListingFields: FormField[] = [
  {
    id: 'vehicleType',
    label: 'Typ vozidla',
    type: 'select',
    required: true,
    options: [
      { label: 'Osobní automobil', value: 'osobni' },
      { label: 'Motocykl', value: 'motocykl' },
      { label: 'Užitkové vozidlo', value: 'uzitkove' },
      { label: 'Nákladní vozidlo', value: 'nakladni' },
      { label: 'Autobus', value: 'autobus' },
      { label: 'Přívěs/Návěs', value: 'prives' }
    ],
    placeholder: 'Kategorie vozidla'
  },
  {
    id: 'vehicleBasics',
    label: 'Základní údaje',
    type: 'textarea',
    required: true,
    placeholder: 'BMW 320d, 2018, 2.0 diesel, 190 HP, automat, 85 000 km...',
    description: 'Značka, model, rok, motor, výkon, převodovka, kilometry'
  },
  {
    id: 'price',
    label: 'Cena',
    type: 'text',
    required: true,
    placeholder: '450 000 Kč nebo 18 500 EUR',
    description: 'Prodejní cena vozidla'
  },
  {
    id: 'condition',
    label: 'Stav vozidla',
    type: 'select',
    required: true,
    options: [
      { label: 'Nové - nejeté', value: 'nove' },
      { label: 'Velmi dobré', value: 'velmi_dobre' },
      { label: 'Dobré', value: 'dobre' },
      { label: 'Průměrné', value: 'prumerne' },
      { label: 'Vyžaduje opravu', value: 'oprava' }
    ],
    placeholder: 'Celkový stav'
  },
  {
    id: 'equipment',
    label: 'Výbava',
    type: 'textarea',
    required: true,
    placeholder: 'Klimatizace, navigace, xenony, kožená sedadla, parkovací senzory...',
    description: 'Hlavní prvky výbavy a příslušenství'
  },
  {
    id: 'maintenance',
    label: 'Servis a údržba',
    type: 'textarea',
    required: true,
    placeholder: 'Kompletní servisní historie, včasná STK/EK, výměna oleje...',
    description: 'Historie servisu a technického stavu'
  },
  {
    id: 'defects',
    label: 'Závady a poškození',
    type: 'textarea',
    required: false,
    placeholder: 'Škrábance na zadním nárazníku, opotřebení řadicí páky...',
    description: 'Честné uvedení všech nedostatků'
  },
  {
    id: 'sellingReason',
    label: 'Důvod prodeje',
    type: 'select',
    required: false,
    options: [
      { label: 'Výměna za jiné auto', value: 'vymena' },
      { label: 'Nepotřebuji auto', value: 'nepotrebuji' },
      { label: 'Firemní vozidlo', value: 'firemni' },
      { label: 'Stěhování do zahraničí', value: 'stehovani' },
      { label: 'Finanční důvody', value: 'financni' }
    ],
    placeholder: 'Proč vozidlo prodáváte'
  },
  {
    id: 'targetBuyer',
    label: 'Cílový kupující',
    type: 'select',
    required: true,
    options: [
      { label: 'Rodiny s dětmi', value: 'rodiny' },
      { label: 'Mladí řidiči', value: 'mladi' },
      { label: 'Senioři', value: 'seniori' },
      { label: 'Podnikatelé', value: 'podnikatele' },
      { label: 'Nadšenci/sběratelé', value: 'nadsenci' }
    ],
    placeholder: 'Komu je vozidlo určeno'
  },
  {
    id: 'urgency',
    label: 'Rychlost prodeje',
    type: 'select',
    required: false,
    options: [
      { label: 'Čekám na dobrou nabídku', value: 'bez_specha' },
      { label: 'Chci prodat do měsíce', value: 'do_mesice' },
      { label: 'Rychlý prodej', value: 'rychly' }
    ],
    placeholder: 'Jak rychle chcete prodat'
  },
  {
    id: 'location',
    label: 'Lokalita',
    type: 'text',
    required: true,
    placeholder: 'Praha, Brno, Ostrava...',
    description: 'Kde se vozidlo nachází'
  }
];

function generateVehicleListingPrompt(data: FormData): string {
  return `Vytvoř atraktivní inzerát na prodej vozidla s těmito informacemi:

TYP A ZÁKLADNÍ ÚDAJE:
- Typ vozidla: ${data.vehicleType}
- Základní údaje: ${data.vehicleBasics}
- Cena: ${data.price}
- Stav: ${data.condition}
- Lokalita: ${data.location}

TECHNICKÉ INFORMACE:
VÝBAVA:
${data.equipment}

SERVIS A ÚDRŽBA:
${data.maintenance}

${data.defects ? `ZÁVADY/POŠKOZENÍ:
${data.defects}` : ''}

PRODEJNÍ INFORMACE:
- Cílový kupující: ${data.targetBuyer}
${data.sellingReason ? `- Důvod prodeje: ${data.sellingReason}` : ''}
${data.urgency ? `- Rychlost prodeje: ${data.urgency}` : ''}

Požadavky na inzerát:
1. Vytvoř poutavý nadpis s klíčovými údaji
2. Začni přehledným seznamem základních parametrů
3. Zdůrazni nejlepší vlastnosti a výbavu
4. Buď transparentní ohledně stavu a závad
5. Použij emocionální apely relevantní pro cílovou skupinu
6. Zdůrazni servisní historii a spolehlivost
7. Uveď praktické informace (prohlídka, zkouška)
8. Přizpůsob jazyk typu vozidla a kupujícímu
9. Optimalizuj pro vyhledávání na portálech
10. Zahrň call-to-action pro kontakt

Struktura inzerátu:
- Nadpis: Značka Model, rok, motor
- Základní parametry: Přehledný seznam
- Hlavní text: Popis výbavy a stavu
- Transparentní informace o defektech
- Servisní historie
- Kontaktní informace a další kroky

Délka: 200-350 slov
Styl: Transparentní, přesvědčivý, faktický
Jazyk: Čeština`;
}

export const vehicleListingFunction: QuickFunction = {
  id: 'vehicle-listing',
  title: 'Inzeráty vozidel',
  description: 'Profesionální inzeráty pro prodej aut, motorek a užitkových vozidel',
  icon: <Car className="w-4 h-4" />,
  image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=200&fit=crop&crop=entropy&auto=format&q=80',
  category: 'auto-moto',
  tier: 'high',
  badge: 'Prodej vozidel',
  formFields: vehicleListingFields,
  generatePrompt: generateVehicleListingPrompt,
  useCaseRelevance: ['prodej_vozidel', 'auto_bazar', 'motorky']
}; 