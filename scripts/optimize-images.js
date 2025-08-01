#!/usr/bin/env node

import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Konfigurace
const CONFIG = {
  maxSizeKB: 200, // Maximum velikost v KB
  quality: 85,    // Výchozí kvalita (0-100)
  minQuality: 60, // Minimální kvalita při agresivní optimalizaci
  publicDir: path.join(__dirname, '..', 'public'),
  supportedFormats: ['.png', '.jpg', '.jpeg', '.webp'],
  excludeDirs: ['.well-known', 'backup', 'backup-all', 'backup-new'],
  backupDir: 'backup-optimized'
};

/**
 * Získá velikost souboru v KB
 */
async function getFileSizeKB(filePath) {
  const stats = await fs.stat(filePath);
  return Math.round(stats.size / 1024);
}

/**
 * Vytvoří zálohu původního souboru
 */
async function createBackup(filePath, backupDir) {
  const fileName = path.basename(filePath);
  const backupPath = path.join(backupDir, fileName);
  await fs.copyFile(filePath, backupPath);
  return backupPath;
}

/**
 * Optimalizuje jeden obrázek
 */
async function optimizeImage(filePath, targetSizeKB = CONFIG.maxSizeKB) {
  const originalSizeKB = await getFileSizeKB(filePath);
  
  if (originalSizeKB <= targetSizeKB) {
    console.log(`✅ ${path.basename(filePath)} - již optimalizován (${originalSizeKB}KB)`);
    return { optimized: false, originalSize: originalSizeKB, newSize: originalSizeKB };
  }

  console.log(`🔄 Optimalizuji ${path.basename(filePath)} (${originalSizeKB}KB)`);

  // Vytvoření záložní složky
  const backupDir = path.join(CONFIG.publicDir, CONFIG.backupDir);
  await fs.mkdir(backupDir, { recursive: true });

  // Záloha původního souboru
  await createBackup(filePath, backupDir);

  const ext = path.extname(filePath).toLowerCase();
  let quality = CONFIG.quality;
  let newSizeKB = originalSizeKB;

  // Postupné snižování kvality až do dosažení cílové velikosti
  while (quality >= CONFIG.minQuality && newSizeKB > targetSizeKB) {
    try {
      let sharpInstance = sharp(filePath);

      // Aplikace komprese podle formátu
      if (ext === '.png') {
        sharpInstance = sharpInstance.png({
          quality,
          compressionLevel: 9,
          adaptiveFiltering: true
        });
      } else if (ext === '.jpg' || ext === '.jpeg') {
        sharpInstance = sharpInstance.jpeg({
          quality,
          progressive: true,
          mozjpeg: true
        });
      } else if (ext === '.webp') {
        sharpInstance = sharpInstance.webp({
          quality,
          effort: 6
        });
      }

      // Uložení optimalizovaného souboru
      const tempPath = filePath + '.temp';
      await sharpInstance.toFile(tempPath);
      
      newSizeKB = await getFileSizeKB(tempPath);

      if (newSizeKB <= targetSizeKB || quality <= CONFIG.minQuality) {
        // Nahradíme původní soubor optimalizovaným
        await fs.rename(tempPath, filePath);
        break;
      } else {
        // Smažeme dočasný soubor a zkusíme nižší kvalitu
        await fs.unlink(tempPath);
        quality -= 5;
      }
    } catch (error) {
      console.error(`❌ Chyba při optimalizaci ${filePath}:`, error.message);
      return { optimized: false, originalSize: originalSizeKB, newSize: originalSizeKB, error: error.message };
    }
  }

  const savedKB = originalSizeKB - newSizeKB;
  const savedPercent = ((savedKB / originalSizeKB) * 100).toFixed(1);

  console.log(`✅ ${path.basename(filePath)} optimalizován: ${originalSizeKB}KB → ${newSizeKB}KB (ušetřeno ${savedKB}KB, ${savedPercent}%)`);

  return {
    optimized: true,
    originalSize: originalSizeKB,
    newSize: newSizeKB,
    saved: savedKB,
    savedPercent: parseFloat(savedPercent),
    quality
  };
}

/**
 * Najde všechny obrázky v adresáři
 */
async function findImages(dir, excludeDirs = []) {
  const images = [];
  
  async function scan(currentDir) {
    const items = await fs.readdir(currentDir, { withFileTypes: true });
    
    for (const item of items) {
      const fullPath = path.join(currentDir, item.name);
      
      if (item.isDirectory()) {
        // Přeskočíme vyloučené adresáře
        if (!excludeDirs.includes(item.name)) {
          await scan(fullPath);
        }
      } else if (item.isFile()) {
        const ext = path.extname(item.name).toLowerCase();
        if (CONFIG.supportedFormats.includes(ext)) {
          images.push(fullPath);
        }
      }
    }
  }
  
  await scan(dir);
  return images;
}

/**
 * Hlavní funkce optimalizace
 */
async function optimizeAllImages() {
  console.log('🚀 Spouštím optimalizaci obrázků...\n');
  console.log(`📁 Adresář: ${CONFIG.publicDir}`);
  console.log(`📏 Maximální velikost: ${CONFIG.maxSizeKB}KB`);
  console.log(`🎯 Formáty: ${CONFIG.supportedFormats.join(', ')}`);
  console.log(`🚫 Vyloučené složky: ${CONFIG.excludeDirs.join(', ')}\n`);

  try {
    // Najdeme všechny obrázky
    const images = await findImages(CONFIG.publicDir, CONFIG.excludeDirs);
    console.log(`📸 Nalezeno ${images.length} obrázků\n`);

    if (images.length === 0) {
      console.log('✨ Žádné obrázky k optimalizaci');
      return;
    }

    // Statistiky
    let totalOriginalSize = 0;
    let totalNewSize = 0;
    let optimizedCount = 0;
    let errorCount = 0;
    const results = [];

    // Optimalizace každého obrázku
    for (const imagePath of images) {
      const result = await optimizeImage(imagePath);
      results.push({ path: imagePath, ...result });
      
      totalOriginalSize += result.originalSize;
      totalNewSize += result.newSize;
      
      if (result.optimized) {
        optimizedCount++;
      }
      
      if (result.error) {
        errorCount++;
      }
    }

    // Finální statistiky
    const totalSaved = totalOriginalSize - totalNewSize;
    const totalSavedPercent = totalOriginalSize > 0 ? ((totalSaved / totalOriginalSize) * 100).toFixed(1) : 0;

    console.log('\n' + '='.repeat(50));
    console.log('📊 SHRNUTÍ OPTIMALIZACE');
    console.log('='.repeat(50));
    console.log(`📸 Celkem obrázků: ${images.length}`);
    console.log(`✅ Optimalizováno: ${optimizedCount}`);
    console.log(`⚠️  Chyby: ${errorCount}`);
    console.log(`💾 Původní velikost: ${totalOriginalSize}KB`);
    console.log(`💾 Nová velikost: ${totalNewSize}KB`);
    console.log(`💰 Ušetřeno: ${totalSaved}KB (${totalSavedPercent}%)`);
    
    if (optimizedCount > 0) {
      console.log(`\n🔙 Zálohy původních souborů: ${path.join(CONFIG.publicDir, CONFIG.backupDir)}`);
    }

    console.log('\n✨ Optimalizace dokončena!');

  } catch (error) {
    console.error('❌ Kritická chyba:', error.message);
    process.exit(1);
  }
}

// Spuštění pouze pokud je script volán přímo
if (import.meta.url === `file://${process.argv[1]}`) {
  optimizeAllImages();
}

// Export pro použití jako modul
export { optimizeImage, optimizeAllImages, findImages, CONFIG }; 