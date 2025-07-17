import { QuickFunction, FormField, FormData } from '../../types';
import { Car, Camera, Upload, Sparkles } from 'lucide-react';

const vehicleListingFields: FormField[] = [
  {
    id: 'vehicleImages',
    label: 'Fotografie vozidla',
    type: 'file',
    required: false,
    multiple: true,
    accept: 'image/*',
    placeholder: 'Nahrajte fotografie vozidla',
    description: 'Přetáhněte nebo nahrajte fotografie vašeho vozidla. Více fotek = více zájemců!',
    priority: 1
  },
  {
    id: 'vehicleBasics',
    label: 'Základní údaje o vozidle',
    type: 'textarea',
    required: true,
    placeholder: 'Škoda Octavia Combi 1.6 TDI, 2018, 120 000 km, diesel, manuální převodovka, metalíza stříbrná...',
    description: 'Popište své vozidlo (značka, model, rok, kilometr, motor, převodovka, barva)',
    priority: 2
  },
  {
    id: 'price',
    label: 'Cena',
    type: 'text',
    required: true,
    placeholder: '350 000 Kč',
    description: 'Vaše představa o ceně',
    priority: 3
  },
  {
    id: 'vehicleCondition',
    label: 'Stav vozidla',
    type: 'select',
    required: true,
    options: [
      { label: '🌟 Nové (nejeté)', value: 'nove' },
      { label: '✨ Jako nové (excelentní stav)', value: 'jako_nove' },
      { label: '👌 Velmi dobré (bez vad)', value: 'velmi_dobre' },
      { label: '✅ Dobré (obvyklé opotřebení)', value: 'dobre' },
      { label: '⚠️ Průměrné (drobné vady)', value: 'prumerne' },
      { label: '🔧 Vyžaduje opravu', value: 'k_oprave' },
      { label: '🔩 Na náhradní díly', value: 'na_dily' }
    ],
    placeholder: 'Vyberte stav vozidla',
    priority: 4
  },
  {
    id: 'vehicleHighlights',
    label: 'Hlavní výhody a výbava',
    type: 'textarea',
    required: false,
    placeholder: 'Klimatizace, navigace, vyhřívané sedačky, parkovací senzory, nové pneumatiky, servisní kniha...',
    description: 'Co je na vašem vozidle nejlepší? Co láká kupce?',
    priority: 5
  },
  {
    id: 'sellingReason',
    label: 'Důvod prodeje',
    type: 'select',
    required: false,
    options: [
      { label: '🚗 Kupuji si jiné auto', value: 'vymena' },
      { label: '🏠 Stěhování/nepotřebuji', value: 'nepotrebuji' },
      { label: '🏢 Firemní vozidlo (leasing končí)', value: 'firemni' },
      { label: '✈️ Stěhování do zahraničí', value: 'stehovani' },
      { label: '💰 Potřebuji peníze', value: 'financni' },
      { label: '👴 Přestávám řídit', value: 'senior' }
    ],
    placeholder: 'Proč vozidlo prodáváte?',
    priority: 6
  },
  {
    id: 'targetPlatforms',
    label: 'Kde chcete inzerát použít',
    type: 'checkbox',
    required: false,
    options: [
      { label: '🚗 Sauto.cz - největší autobazar', value: 'sauto' },
      { label: '🏆 TipCars.cz - prémiové vozy', value: 'tipcars' },
      { label: '📱 Facebook Marketplace', value: 'facebook' },
      { label: '🔍 Bazoš.cz', value: 'bazos' },
      { label: '🛒 Auto.cz', value: 'auto_cz' },
      { label: '📸 Instagram', value: 'instagram' }
    ],
    description: 'Vybereme nejvhodnější styl pro každou platformu',
    priority: 7
  },
  {
    id: 'urgency',
    label: 'Rychlost prodeje',
    type: 'select',
    required: false,
    options: [
      { label: '⏰ Rychlý prodej (do týdne)', value: 'rychly' },
      { label: '📅 Standardní (do měsíce)', value: 'standard' },
      { label: '💎 Čekám na dobrou nabídku', value: 'bez_specha' }
    ],
    placeholder: 'Jak rychle chcete prodat?',
    priority: 8
  }
];

function generateVehicleListingPrompt(data: FormData): string {
  // Tato funkce bude použita jako prompt pro edge function
  // Edge function bude dostávat všechna data a zpracuje je podle auto/moto logiky
  
  // Vytvořím jednoduchý prompt jako placeholder - skutečná logika bude v edge function
  return `Vytvoř profesionální inzerát na prodej vozidla s použitím našeho specializovaného auto/moto systému.

Údaje k zpracování:
- Základní informace: ${data.vehicleBasics || 'Nezadáno'}
- Cena: ${data.price || 'Nezadáno'} 
- Stav: ${data.vehicleCondition || 'Nezadáno'}
- Výhody: ${data.vehicleHighlights || 'Žádné'}
- Důvod prodeje: ${data.sellingReason || 'Nezadán'}
- Rychlost: ${data.urgency || 'Standard'}

Systém automaticky zpracuje všechna data včetně obrázků a cílových platforem.`;
}

export const vehicleListingFunction: QuickFunction = {
  id: 'vehicle-listing',
  title: 'Inzeráty vozidel',
  description: 'Profesionální inzeráty pro prodej aut, motorek a užitkových vozidel s AI analýzou fotek',
  icon: <Car className="w-4 h-4" />,
  image: '/inzeraty-vozidel.png',
  category: 'auto-moto',
  tier: 'high',
  badge: 'AI auto-expert',
  formFields: vehicleListingFields,
  generatePrompt: generateVehicleListingPrompt,
  useCaseRelevance: ['prodej_vozidel', 'auto_bazar', 'motorky', 'autobazary', 'auto_inzeraty']
}; 