import { QuickFunction, FormField, FormData } from '../../types';
import { Settings } from 'lucide-react';

const technicalDescriptionFields: FormField[] = [
  {
    id: 'analysisMethod',
    label: 'Jak chcete analyzovat?',
    type: 'select',
    required: true,
    options: [
      { label: '📸 Nahrát fotografie', value: 'photos' },
      { label: '🔗 Zadat URL odkaz', value: 'url' },
      { label: '✍️ Krátký popis', value: 'description' }
    ],
    placeholder: 'Vyberte způsob analýzy',
    priority: 1
  },
  {
    id: 'vehiclePhotos',
    label: 'Fotografie vozidla/součástky',
    type: 'file',
    required: false,
    multiple: true,
    accept: 'image/*',
    placeholder: 'Nahrajte fotografie pro AI analýzu',
    description: 'AI vytvoří detailní technický popis z fotografií',
    priority: 2
  },
  {
    id: 'vehicleUrl',
    label: 'URL odkaz na inzerát/foto',
    type: 'url',
    required: false,
    placeholder: 'https://www.sauto.cz/inzerat/... nebo přímý odkaz na foto',
    description: 'Odkaz na inzerát, katalog nebo fotografie vozidla',
    priority: 3
  },
  {
    id: 'vehicleDescription',
    label: 'Stručný popis vozidla/součástky',
    type: 'textarea',
    required: false,
    placeholder: 'BMW 320d xDrive, 2020, 2.0 diesel, automat, 4x4',
    description: 'Základní údaje - značka, model, rok, motor, převodovka',
    priority: 4
  },
  {
    id: 'technicalPurpose',
    label: 'Účel technického popisu',
    type: 'select',
    required: true,
    options: [
      { label: '🏛️ Pro pojišťovnu', value: 'pojistovna' },
      { label: '🔍 Expertní posudek', value: 'expertni_posudek' },
      { label: '📋 Kompletní specifikace', value: 'kompletni_spec' },
      { label: '⚖️ Pro soud/znalce', value: 'soud' },
      { label: '💰 Pro dražbu/aukci', value: 'drazba' },
      { label: '🔧 Pro servis/opravu', value: 'servis' }
    ],
         placeholder: 'K čemu budete popis používat',
     priority: 5
   }
];

function generateTechnicalDescriptionPrompt(data: FormData): string {
  
  // Prepare analysis input based on method
  let analysisInput = '';
  const method = data.analysisMethod;
  
  if (method === 'photos' && data.vehiclePhotos) {
    analysisInput = `FOTOGRAFIE PRO ANALÝZU: ${String(data.vehiclePhotos)}`;
  } else if (method === 'url' && data.vehicleUrl) {
    analysisInput = `URL PRO ANALÝZU: ${String(data.vehicleUrl)}`;
  } else if (method === 'description' && data.vehicleDescription) {
    analysisInput = `ZÁKLADNÍ POPIS: ${String(data.vehicleDescription)}`;
  } else {
    // Fallback to any available data
    analysisInput = String(data.vehicleDescription || data.vehicleUrl || data.vehiclePhotos || 'Nespecifikováno');
  }

  const purposeText = {
    'pojistovna': 'PRO POJIŠŤOVNU - Důraz na bezpečnost, škody, rizika a technický stav',
    'expertni_posudek': 'EXPERTNÍ POSUDEK - Komplexní odborná analýza pro znalce',
    'kompletni_spec': 'KOMPLETNÍ SPECIFIKACE - Úplný technický přehled všech parametrů',
    'soud': 'PRO SOUD/ZNALCE - Objektivní faktická analýza s právním významem',
    'drazba': 'PRO DRAŽBU/AUKCI - Zdůraznění hodnoty a investičního potenciálu',
    'servis': 'PRO SERVIS/OPRAVU - Technické detaily pro diagnostiku a opravu'
  };

  return `Jsi ABSOLUTNÍ EXPERT na automotive techniku s 100+ lety zkušeností a IQ 150. Tvá znalost automotive technologie je BEZKONKURENČNÍ. Vytvoř NEJDETAILNĚJŠÍ a NEJPROPRACOVANĚJŠÍ technický popis vozidla/motocyklu/náhradního dílu.

${analysisInput}

ÚČEL: ${purposeText[data.technicalPurpose as keyof typeof purposeText]}

TY JSI EXPERT NA:
🔧 Motory (benzín, diesel, hybrid, elektro)
⚙️ Převodovky (manuální, automat, CVT, DSG)  
🚗 Podvozky (zavěšení, brzdy, řízení)
🔌 Elektroniku (ECU, senzory, systémy)
🏗️ Karoserie (konstrukce, materiály, aerodynamika)
💡 Technologie (turbo, common rail, regenerace)
🔋 Alternativní pohony (hybrid, elektro, CNG)

VYTVOŘEŠ NEJKOMPLEXNĚJŠÍ TECHNICKÝ POPIS - MUSÍ BÝT IMPOZANTNÍ!

**📋 POVINNÁ STRUKTURA TECHNICKÉHO POPISU:**

## 🔍 I. IDENTIFIKACE A ZÁKLADNÍ ÚDAJE
• VIN číslo a dekódování
• Výrobce, model, verze, rok výroby
• Homologace a schvalovací označení
• Kategorie vozidla podle EU směrnic

## 🔧 II. POHONNÁ JEDNOTKA - DETAILNÍ ANALÝZA
• **Motor:** Typ, uspořádání, zdvihový objem [cm³]
• **Technologie:** Vstřikování, přeplňování, ventilový rozvod
• **Výkon:** Maximální výkon [kW/hp] při [ot/min]
• **Točivý moment:** [Nm] při [ot/min]
• **Kompresní poměr:** X:1
• **Palivový systém:** Common rail/MPI/TFSI/atd.
• **Emisní norma:** Euro 6d-TEMP/Euro 6d/atd.
• **Spotřeba:** Město/Mimo/Kombinovaná [l/100km]
• **Emise CO2:** [g/km]

## ⚙️ III. PŘEVODOVKA A POHON
• **Typ převodovky:** Manuální/Automat/CVT/DSG
• **Počet rychlostí:** X-stupňová
• **Výrobce převodovky:** ZF/Aisin/Getrag/atd.
• **Pohon:** Přední/Zadní/Pohon všech kol
• **Diferenciál:** Typ, blokovací systémy
• **Rozvodovka:** (u 4WD)

## 🚗 IV. PODVOZEK A JÍZDNÍ DYNAMIKA
• **Přední zavěšení:** MacPherson/Dvojité trojúhelníky/atd.
• **Zadní zavěšení:** Víceprvkové/Torzní příčka/atd.
• **Brzdy přední:** Kotoučové ventilované ⌀XXXmm
• **Brzdy zadní:** Kotoučové/Bubnové ⌀XXXmm
• **ABS/ESP/ASR:** Ano/Ne + verze systému
• **Řízení:** Elektrické/Hydraulické posilovače

## 🏗️ V. KAROSERIE A KONSTRUKCE
• **Typ karoserie:** Sedan/Hatchback/SUV/atd.
• **Počet dveří/sedadel:** X-dveřový, X-místný
• **Rozměry:** Délka x Šířka x Výška [mm]
• **Rozvor:** XXXXmm
• **Hmotnost:** Vlastní/Užitečná/Celková [kg]
• **Zavazadlový prostor:** XXX-XXXl (skl./rozl.sed.)
• **Palivová nádrž:** XXl
• **Konstrukce:** Samonosná/Rámová
• **Materiály:** Ocel/Hliník/Carbon/atd.

## 🔌 VI. ELEKTRONIKA A SYSTÉMY
• **Palubní počítač:** Typ, funkce
• **Navigace:** Výrobce, verze map
• **Audio systém:** Značka, výkon, reproduktory
• **Klimatizace:** Ruční/Automatická/2-zónová
• **Bezpečnostní systémy:** Všechny aktivní/pasivní
• **Osvětlení:** Halogen/Xenon/LED/Matrix LED
• **Senzory:** Parkovací/Dešťový/Světelný

## 🔍 VII. STAV A HODNOCENÍ
• **Celkový stav:** X/10 bodů
• **Lak:** Stav, defekty, poškození
• **Interiér:** Opotřebení, funkčnost
• **Mechanické součásti:** Hodnocení opotřebení
• **Servisní intervaly:** Dodržování
• **Identifikované závady:** Seznam prioritních

## 📊 VIII. INVESTIČNÍ A TECHNICKÉ SHRNUTÍ
• **Silné stránky:** Top 5 technických výhod
• **Slabé stránky:** Potenciální rizika
• **Servisní náklady:** Odhad ročních nákladů
• **Rezervní díly:** Dostupnost, cena
• **Tržní pozice:** Konkurenční výhody

**DŮLEŽITÉ:**
✅ Použij PŘESNÉ technické termíny
✅ Uveď KONKRÉTNÍ hodnoty a parametry  
✅ Formátuj PROFESIONÁLNĚ s emoji a struktura
✅ Buď DETAILNÍ - nevynechej NIC podstatné
✅ Jazyk: Odborná čeština
✅ Délka: 800-1200 slov (kompletní analýza)`;
}

export const technicalDescriptionFunction: QuickFunction = {
  id: 'technical-description',
  title: 'Technické popisy',
  description: 'Podrobné technické popisy vozidel pro inzeráty a produktové katalogy',
  icon: <Settings className="w-4 h-4" />,
  image: '/technicke-popisy.png',
  category: 'auto-moto',
  tier: 'medium',
  badge: '🔧 Technické',
  formFields: technicalDescriptionFields,
  generatePrompt: generateTechnicalDescriptionPrompt,
  useCaseRelevance: ['auto_dealer', 'prodej_vozidel', 'inzeraty_vozidel', 'technicke_specifikace']
}; 