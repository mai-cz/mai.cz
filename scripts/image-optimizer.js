/**
 * Image Optimizer Library
 * Knihovna pro optimalizaci obrázků s pokročilými možnostmi nastavení
 * 
 * @version 1.0.0
 * @author Mai.cz Team
 */

import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';

/**
 * Výchozí konfigurace optimalizátoru
 */
export const DEFAULT_CONFIG = {
  maxSizeKB: 200,           // Maximální velikost v KB
  quality: 85,              // Výchozí kvalita (0-100)
  minQuality: 60,           // Minimální kvalita při agresivní optimalizaci
  qualityStep: 5,           // Krok snižování kvality
  supportedFormats: ['.png', '.jpg', '.jpeg', '.webp'],
  excludeDirs: ['.well-known', 'node_modules', '.git'],
  backupEnabled: true,      // Zda vytvářet zálohy
  backupSuffix: '.original', // Přípona pro zálohy
  progressive: true,        // Progresivní JPEG
  mozjpeg: true,           // Použít mozjpeg pro JPEG
  adaptiveFiltering: true,  // Adaptivní filtrování pro PNG
  effort: 6,               // Effort pro WebP (0-6)
  compressionLevel: 9,     // Compression level pro PNG (0-9)
  preserveMetadata: false, // Zachovat metadata (EXIF, apod.)
  convertToWebP: false,    // Konvertovat na WebP pro lepší kompresi
  logLevel: 'info'         // none, error, warn, info, debug
};

/**
 * Logger pro různé úrovně logování
 */
class Logger {
  constructor(level = 'info') {
    this.levels = { none: 0, error: 1, warn: 2, info: 3, debug: 4 };
    this.level = this.levels[level] || 3;
  }

  error(...args) { if (this.level >= 1) console.error('❌', ...args); }
  warn(...args) { if (this.level >= 2) console.warn('⚠️ ', ...args); }
  info(...args) { if (this.level >= 3) console.log('ℹ️ ', ...args); }
  debug(...args) { if (this.level >= 4) console.log('🐛', ...args); }
  success(...args) { if (this.level >= 3) console.log('✅', ...args); }
}

/**
 * Třída pro optimalizaci obrázků
 */
export class ImageOptimizer {
  constructor(config = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.logger = new Logger(this.config.logLevel);
    this.stats = {
      totalProcessed: 0,
      totalOptimized: 0,
      totalErrors: 0,
      totalOriginalSize: 0,
      totalNewSize: 0,
      totalSaved: 0
    };
  }

  /**
   * Získá velikost souboru v KB
   */
  async getFileSizeKB(filePath) {
    try {
      const stats = await fs.stat(filePath);
      return Math.round(stats.size / 1024);
    } catch (error) {
      throw new Error(`Nelze získat velikost souboru ${filePath}: ${error.message}`);
    }
  }

  /**
   * Vytvoří zálohu souboru
   */
  async createBackup(filePath) {
    if (!this.config.backupEnabled) return null;

    const backupPath = filePath + this.config.backupSuffix;
    try {
      await fs.copyFile(filePath, backupPath);
      this.logger.debug(`Záloha vytvořena: ${backupPath}`);
      return backupPath;
    } catch (error) {
      this.logger.warn(`Nelze vytvořit zálohu ${filePath}: ${error.message}`);
      return null;
    }
  }

  /**
   * Obnoví soubor ze zálohy
   */
  async restoreFromBackup(filePath) {
    const backupPath = filePath + this.config.backupSuffix;
    try {
      await fs.copyFile(backupPath, filePath);
      await fs.unlink(backupPath);
      this.logger.info(`Obnoven ze zálohy: ${path.basename(filePath)}`);
      return true;
    } catch (error) {
      this.logger.error(`Nelze obnovit ze zálohy ${backupPath}: ${error.message}`);
      return false;
    }
  }

  /**
   * Detekuje optimální formát pro konverzi
   */
  getOptimalFormat(filePath, originalSize) {
    const ext = path.extname(filePath).toLowerCase();
    
    if (this.config.convertToWebP && originalSize > this.config.maxSizeKB) {
      return { format: 'webp', extension: '.webp' };
    }
    
    return { format: ext.substring(1), extension: ext };
  }

  /**
   * Aplikuje optimalizaci podle formátu
   */
  applyOptimization(sharpInstance, format, quality) {
    const config = this.config;

    switch (format) {
      case 'png':
        return sharpInstance.png({
          quality,
          compressionLevel: config.compressionLevel,
          adaptiveFiltering: config.adaptiveFiltering,
          progressive: false // PNG nemá progressive
        });

      case 'jpg':
      case 'jpeg':
        return sharpInstance.jpeg({
          quality,
          progressive: config.progressive,
          mozjpeg: config.mozjpeg
        });

      case 'webp':
        return sharpInstance.webp({
          quality,
          effort: config.effort
        });

      default:
        throw new Error(`Nepodporovaný formát: ${format}`);
    }
  }

  /**
   * Optimalizuje jeden obrázek
   */
  async optimizeImage(filePath, targetSizeKB = null) {
    const target = targetSizeKB || this.config.maxSizeKB;
    const originalSizeKB = await this.getFileSizeKB(filePath);
    
    this.stats.totalProcessed++;
    this.stats.totalOriginalSize += originalSizeKB;

    if (originalSizeKB <= target) {
      this.logger.success(`${path.basename(filePath)} - již optimalizován (${originalSizeKB}KB)`);
      this.stats.totalNewSize += originalSizeKB;
      return { 
        optimized: false, 
        originalSize: originalSizeKB, 
        newSize: originalSizeKB,
        filePath,
        reason: 'already_optimized'
      };
    }

    this.logger.info(`Optimalizuji ${path.basename(filePath)} (${originalSizeKB}KB → ${target}KB)`);

    // Vytvoření zálohy
    const backupPath = await this.createBackup(filePath);

    const originalFormat = path.extname(filePath).toLowerCase().substring(1);
    const { format: targetFormat, extension: targetExt } = this.getOptimalFormat(filePath, originalSizeKB);
    
    let quality = this.config.quality;
    let newSizeKB = originalSizeKB;
    let attempts = 0;
    const maxAttempts = Math.ceil((this.config.quality - this.config.minQuality) / this.config.qualityStep) + 1;

    while (quality >= this.config.minQuality && newSizeKB > target && attempts < maxAttempts) {
      attempts++;
      
      try {
        let sharpInstance = sharp(filePath);

        // Zachování metadata pouze pokud je požadováno
        if (!this.config.preserveMetadata) {
          sharpInstance = sharpInstance.withMetadata(false);
        }

        // Aplikace optimalizace
        sharpInstance = this.applyOptimization(sharpInstance, targetFormat, quality);

        // Určení cílového souboru
        const outputPath = targetFormat !== originalFormat 
          ? filePath.replace(path.extname(filePath), targetExt)
          : filePath;
        
        const tempPath = outputPath + '.temp';
        
        await sharpInstance.toFile(tempPath);
        newSizeKB = await this.getFileSizeKB(tempPath);

        this.logger.debug(`Pokus ${attempts}: kvalita ${quality}, velikost ${newSizeKB}KB`);

        if (newSizeKB <= target || quality <= this.config.minQuality) {
          // Úspěšná optimalizace
          if (targetFormat !== originalFormat) {
            // Smažeme původní soubor a přejmenujeme optimalizovaný
            await fs.unlink(filePath);
            await fs.rename(tempPath, outputPath);
            filePath = outputPath; // Aktualizujeme cestu
          } else {
            // Nahradíme původní soubor
            await fs.rename(tempPath, filePath);
          }
          break;
        } else {
          // Smažeme dočasný soubor a zkusíme nižší kvalitu
          await fs.unlink(tempPath);
          quality -= this.config.qualityStep;
        }
      } catch (error) {
        this.logger.error(`Chyba při optimalizaci ${filePath} (pokus ${attempts}):`, error.message);
        this.stats.totalErrors++;
        this.stats.totalNewSize += originalSizeKB;
        
        // Pokus o obnovení ze zálohy
        if (backupPath) {
          await this.restoreFromBackup(filePath);
        }
        
        return { 
          optimized: false, 
          originalSize: originalSizeKB, 
          newSize: originalSizeKB, 
          error: error.message,
          filePath
        };
      }
    }

    const savedKB = originalSizeKB - newSizeKB;
    const savedPercent = ((savedKB / originalSizeKB) * 100).toFixed(1);

    this.stats.totalOptimized++;
    this.stats.totalNewSize += newSizeKB;
    this.stats.totalSaved += savedKB;

    this.logger.success(
      `${path.basename(filePath)} optimalizován: ${originalSizeKB}KB → ${newSizeKB}KB ` +
      `(ušetřeno ${savedKB}KB, ${savedPercent}%, kvalita: ${quality})`
    );

    return {
      optimized: true,
      originalSize: originalSizeKB,
      newSize: newSizeKB,
      saved: savedKB,
      savedPercent: parseFloat(savedPercent),
      quality,
      attempts,
      formatChanged: targetFormat !== originalFormat,
      filePath
    };
  }

  /**
   * Najde všechny obrázky v adresáři
   */
  async findImages(dir, excludeDirs = null) {
    const excludeList = excludeDirs || this.config.excludeDirs;
    const images = [];
    
    async function scan(currentDir) {
      try {
        const items = await fs.readdir(currentDir, { withFileTypes: true });
        
        for (const item of items) {
          const fullPath = path.join(currentDir, item.name);
          
          if (item.isDirectory()) {
            if (!excludeList.includes(item.name) && !item.name.startsWith('.')) {
              await scan(fullPath);
            }
          } else if (item.isFile()) {
            const ext = path.extname(item.name).toLowerCase();
            if (this.config.supportedFormats.includes(ext)) {
              images.push(fullPath);
            }
          }
        }
      } catch (error) {
        this.logger.warn(`Nelze číst adresář ${currentDir}: ${error.message}`);
      }
    }
    
    await scan(dir);
    return images;
  }

  /**
   * Optimalizuje všechny obrázky v adresáři
   */
  async optimizeDirectory(directory, options = {}) {
    const startTime = Date.now();
    const config = { ...this.config, ...options };
    
    this.logger.info(`Spouštím optimalizaci adresáře: ${directory}`);
    this.logger.info(`Konfigurace: max ${config.maxSizeKB}KB, kvalita ${config.quality}-${config.minQuality}`);

    try {
      const images = await this.findImages(directory, config.excludeDirs);
      this.logger.info(`Nalezeno ${images.length} obrázků k zpracování`);

      if (images.length === 0) {
        this.logger.info('Žádné obrázky k optimalizaci');
        return this.getReport();
      }

      const results = [];

      // Zpracování po dávkách (paralelně)
      const batchSize = config.batchSize || 3;
      for (let i = 0; i < images.length; i += batchSize) {
        const batch = images.slice(i, i + batchSize);
        const batchPromises = batch.map(imagePath => 
          this.optimizeImage(imagePath, config.maxSizeKB)
        );
        
        const batchResults = await Promise.allSettled(batchPromises);
        results.push(...batchResults.map(result => 
          result.status === 'fulfilled' ? result.value : { error: result.reason }
        ));
      }

      const endTime = Date.now();
      const duration = ((endTime - startTime) / 1000).toFixed(1);

      this.logger.info(`\nOptimalizace dokončena za ${duration}s`);
      
      return {
        ...this.getReport(),
        results,
        duration: parseFloat(duration),
        directory
      };

    } catch (error) {
      this.logger.error('Kritická chyba při optimalizaci:', error.message);
      throw error;
    }
  }

  /**
   * Vrátí statistiky optimalizace
   */
  getReport() {
    const stats = this.stats;
    const totalSavedPercent = stats.totalOriginalSize > 0 
      ? ((stats.totalSaved / stats.totalOriginalSize) * 100).toFixed(1) 
      : 0;

    return {
      totalProcessed: stats.totalProcessed,
      totalOptimized: stats.totalOptimized,
      totalErrors: stats.totalErrors,
      successRate: stats.totalProcessed > 0 
        ? ((stats.totalOptimized / stats.totalProcessed) * 100).toFixed(1) 
        : 0,
      totalOriginalSize: stats.totalOriginalSize,
      totalNewSize: stats.totalNewSize,
      totalSaved: stats.totalSaved,
      totalSavedPercent: parseFloat(totalSavedPercent),
      averageSavings: stats.totalOptimized > 0 
        ? Math.round(stats.totalSaved / stats.totalOptimized) 
        : 0
    };
  }

  /**
   * Resetuje statistiky
   */
  resetStats() {
    this.stats = {
      totalProcessed: 0,
      totalOptimized: 0,
      totalErrors: 0,
      totalOriginalSize: 0,
      totalNewSize: 0,
      totalSaved: 0
    };
  }

  /**
   * Vytiskne detailní report
   */
  printReport() {
    const report = this.getReport();
    
    console.log('\n' + '='.repeat(60));
    console.log('📊 REPORT OPTIMALIZACE OBRÁZKŮ');
    console.log('='.repeat(60));
    console.log(`📸 Celkem zpracováno: ${report.totalProcessed}`);
    console.log(`✅ Optimalizováno: ${report.totalOptimized}`);
    console.log(`❌ Chyby: ${report.totalErrors}`);
    console.log(`📈 Úspěšnost: ${report.successRate}%`);
    console.log(`💾 Původní velikost: ${report.totalOriginalSize}KB`);
    console.log(`💾 Nová velikost: ${report.totalNewSize}KB`);
    console.log(`💰 Celkem ušetřeno: ${report.totalSaved}KB (${report.totalSavedPercent}%)`);
    console.log(`📊 Průměrné úspory: ${report.averageSavings}KB na obrázek`);
    console.log('='.repeat(60));
  }
}

/**
 * Rychlá funkce pro optimalizaci adresáře
 */
export async function optimizeImages(directory, config = {}) {
  const optimizer = new ImageOptimizer(config);
  const result = await optimizer.optimizeDirectory(directory);
  optimizer.printReport();
  return result;
}

/**
 * Rychlá funkce pro optimalizaci jednoho obrázku
 */
export async function optimizeImage(filePath, config = {}) {
  const optimizer = new ImageOptimizer(config);
  return await optimizer.optimizeImage(filePath, config.maxSizeKB);
} 