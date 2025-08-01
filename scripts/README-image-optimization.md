# Image Optimization Library

Pokročilá knihovna pro optimalizaci obrázků na webu s inteligentní kompresí a zachováním kvality.

## 🚀 Rychlé použití

### Základní optimalizace celého webu
```bash
npm run optimize:images
```

### Programové použití
```javascript
import { optimizeImages, ImageOptimizer } from './scripts/image-optimizer.js';

// Optimalizace celého adresáře
const result = await optimizeImages('./public');

// Vlastní konfigurace
const result = await optimizeImages('./public', {
  maxSizeKB: 150,
  quality: 80,
  logLevel: 'debug'
});
```

## 📋 Funkce

- ✅ **Inteligentní komprese** - Postupné snižování kvality až do dosažení cílové velikosti
- ✅ **Zachování kvality** - Minimální ztráta kvality při maximální kompresi
- ✅ **Automatické zálohy** - Bezpečná optimalizace s možností obnovení
- ✅ **Pokročilé formáty** - Podpora PNG, JPEG, WebP
- ✅ **Batch zpracování** - Paralelní optimalizace pro rychlost
- ✅ **Detailní statistiky** - Kompletní report úspor a výkonu
- ✅ **Flexibilní konfigurace** - Plně přizpůsobitelné nastavení

## ⚙️ Konfigurace

```javascript
const config = {
  maxSizeKB: 200,           // Maximální velikost v KB
  quality: 85,              // Výchozí kvalita (0-100)
  minQuality: 60,           // Minimální kvalita při agresivní optimalizaci
  qualityStep: 5,           // Krok snižování kvality
  supportedFormats: ['.png', '.jpg', '.jpeg', '.webp'],
  excludeDirs: ['.well-known', 'backup', 'backup-all'],
  backupEnabled: true,      // Vytvářet zálohy
  backupSuffix: '.original', // Přípona pro zálohy
  progressive: true,        // Progresivní JPEG
  mozjpeg: true,           // Použít mozjpeg komprer
  adaptiveFiltering: true,  // Adaptivní filtrování PNG
  effort: 6,               // WebP effort (0-6)
  compressionLevel: 9,     // PNG compression level (0-9)
  preserveMetadata: false, // Zachovat EXIF metadata
  convertToWebP: false,    // Konvertovat na WebP
  logLevel: 'info',        // Úroveň logování
  batchSize: 3             // Počet souběžných optimalizací
};
```

## 🔧 API

### ImageOptimizer Class

```javascript
import { ImageOptimizer } from './scripts/image-optimizer.js';

const optimizer = new ImageOptimizer(config);

// Optimalizace jednoho obrázku
const result = await optimizer.optimizeImage('./path/to/image.png');

// Optimalizace adresáře
const report = await optimizer.optimizeDirectory('./public');

// Získání statistik
const stats = optimizer.getReport();

// Tisk detailního reportu
optimizer.printReport();

// Reset statistik
optimizer.resetStats();
```

### Rychlé funkce

```javascript
import { optimizeImages, optimizeImage } from './scripts/image-optimizer.js';

// Optimalizace adresáře s výchozím nastavením
await optimizeImages('./public');

// Optimalizace jednoho souboru
await optimizeImage('./public/image.png', { maxSizeKB: 150 });
```

## 📊 Output Report

```
📊 REPORT OPTIMALIZACE OBRÁZKŮ
============================================================
📸 Celkem zpracováno: 45
✅ Optimalizováno: 23
❌ Chyby: 0
📈 Úspěšnost: 100.0%
💾 Původní velikost: 12450KB
💾 Nová velikost: 4321KB
💰 Celkem ušetřeno: 8129KB (65.3%)
📊 Průměrné úspory: 353KB na obrázek
============================================================
```

## 🔄 Proces optimalizace

1. **Analýza souboru** - Kontrola velikosti a formátu
2. **Záloha** - Vytvoření bezpečnostní kopie
3. **Postupná komprese** - Snižování kvality po krocích
4. **Validace** - Kontrola dosažení cílové velikosti
5. **Finalizace** - Nahrazení původního souboru

## 🛡️ Bezpečnost

- **Automatické zálohy** před každou optimalizací
- **Rollback mechanismus** při chybách
- **Validace souborů** před zpracováním
- **Vyloučené adresáře** (`.well-known`, `backup`, atd.)

## 🎯 Optimalizační strategie

### PNG obrázky
- Adaptive filtering pro lepší kompresi
- Compression level 9 pro maximální úspory
- Odebrání zbytečných metadat

### JPEG obrázky
- Progressive encoding pro rychlejší načítání
- MozJPEG kodek pro lepší kvalitu
- Optimalizovaná Huffman tabulka

### WebP obrázky
- Effort 6 pro vyváženost rychlost/kvalita
- Pokročilé predikční algoritmy

## 📈 Příklady úspor

| Obrázek | Původní | Optimalizovaný | Úspora |
|---------|---------|----------------|--------|
| `platforma-rychle-funkce.png` | 856KB | 195KB | 77.2% |
| `platforma-agenti.png` | 604KB | 189KB | 68.7% |
| `business-plan.png` | 384KB | 198KB | 48.4% |
| `monstera-agent.png` | 260KB | 186KB | 28.5% |

## 🚨 Troubleshooting

### Chyba: "Sharp nemůže načíst obrázek"
```bash
# Přeinstalování Sharp knihovny
npm uninstall sharp
npm install sharp
```

### Obnovení ze zálohy
```javascript
// Zálohy jsou uloženy s příponou .original
// Ruční obnovení:
cp image.png.original image.png
```

### Debug režim
```javascript
const optimizer = new ImageOptimizer({ logLevel: 'debug' });
```

## 📦 Závislosti

- `sharp` - Vysokovýkonná knihovna pro zpracování obrázků
- `fs/promises` - Asynchronní file operace
- `path` - Manipulace s cestami

## 🔮 Budoucí vylepšení

- [ ] Progressive WebP podpora
- [ ] AVIF formát konverze
- [ ] AI-powered quality assessment
- [ ] Real-time optimalizace při uploadu
- [ ] CDN integrace
- [ ] Responsive image generation

## 📄 Licence

MIT License - Mai.cz Team 