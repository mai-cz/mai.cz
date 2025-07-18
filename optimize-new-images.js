import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Nové obrázky k optimalizaci (větší než 300KB)
const NEW_IMAGES = [
    'brand-messaging.png',
    'stk-emise.png'
];

const PUBLIC_DIR = 'public';
const BACKUP_DIR = path.join(PUBLIC_DIR, 'backup-new');

// Vytvoření zálohy
function createBackup() {
    console.log('📦 Vytvářím zálohu nových obrázků...');
    
    if (!fs.existsSync(BACKUP_DIR)) {
        fs.mkdirSync(BACKUP_DIR, { recursive: true });
    }
    
    NEW_IMAGES.forEach(img => {
        const sourcePath = path.join(PUBLIC_DIR, img);
        const backupPath = path.join(BACKUP_DIR, img);
        
        if (fs.existsSync(sourcePath)) {
            fs.copyFileSync(sourcePath, backupPath);
            console.log(`✅ Záloha: ${img}`);
        }
    });
}

// Získání velikosti souboru v KB
function getFileSizeKB(filePath) {
    const stats = fs.statSync(filePath);
    return Math.round(stats.size / 1024);
}

// Optimalizace jednoho obrázku
async function optimizeImage(imageName) {
    const sourcePath = path.join(PUBLIC_DIR, imageName);
    const tempPath = path.join(PUBLIC_DIR, `temp_${imageName}`);
    
    if (!fs.existsSync(sourcePath)) {
        console.log(`❌ Soubor nenalezen: ${imageName}`);
        return;
    }
    
    const originalSize = getFileSizeKB(sourcePath);
    console.log(`🔄 Optimalizuji: ${imageName}`);
    console.log(`   Původní velikost: ${originalSize}KB`);
    
    try {
        // Detekce formátu a aplikace optimalizace
        const metadata = await sharp(sourcePath).metadata();
        
        let sharpInstance = sharp(sourcePath);
        
        // Pro velké obrázky použijeme resize
        if (originalSize > 500) {
            sharpInstance = sharpInstance.resize({
                width: 800,
                height: 600,
                fit: 'inside',
                withoutEnlargement: true
            });
        }
        
        if (metadata.format === 'png') {
            await sharpInstance
                .png({ 
                    quality: 80,
                    progressive: true,
                    compressionLevel: 9,
                    adaptiveFiltering: true
                })
                .toFile(tempPath);
        } else {
            await sharpInstance
                .jpeg({ 
                    quality: 80, 
                    progressive: true,
                    mozjpeg: true
                })
                .toFile(tempPath);
        }
        
        let newSize = getFileSizeKB(tempPath);
        console.log(`   Nová velikost: ${newSize}KB`);
        
        // Pokud je stále příliš velký (nad 200KB), zkusíme agresivnější kompresi
        if (newSize > 200) {
            console.log(`   ⚠️  Obrázek je stále velký, zkouším agresivnější kompresi...`);
            
            sharpInstance = sharp(sourcePath);
            
            if (originalSize > 400) {
                sharpInstance = sharpInstance.resize({
                    width: 600,
                    height: 450,
                    fit: 'inside',
                    withoutEnlargement: true
                });
            }
            
            if (metadata.format === 'png') {
                await sharpInstance
                    .png({ 
                        quality: 70,
                        progressive: true,
                        compressionLevel: 9,
                        adaptiveFiltering: true
                    })
                    .toFile(tempPath);
            } else {
                await sharpInstance
                    .jpeg({ 
                        quality: 70, 
                        progressive: true,
                        mozjpeg: true
                    })
                    .toFile(tempPath);
            }
            
            newSize = getFileSizeKB(tempPath);
            console.log(`   Finální velikost: ${newSize}KB`);
        }
        
        console.log(`   Celková úspora: ${originalSize - newSize}KB (${originalSize}KB → ${newSize}KB)`);
        
        // Nahrazení původního souboru optimalizovaným
        fs.unlinkSync(sourcePath);
        fs.renameSync(tempPath, sourcePath);
        console.log(`   ✅ Obrázek optimalizován`);
        console.log('');
        
    } catch (error) {
        console.error(`❌ Chyba při optimalizaci ${imageName}:`, error.message);
        // Vyčištění dočasných souborů
        if (fs.existsSync(tempPath)) {
            fs.unlinkSync(tempPath);
        }
    }
}

// Hlavní funkce
async function main() {
    console.log('🎨 Optimalizuji nové obrázky...\n');
    
    // Vytvoření zálohy
    createBackup();
    console.log('');
    
    // Optimalizace všech nových obrázků
    for (const image of NEW_IMAGES) {
        await optimizeImage(image);
    }
    
    console.log('✅ Optimalizace nových obrázků dokončena!');
    console.log('📁 Zálohy jsou uloženy v: public/backup-new/');
    
    // Výpis výsledků
    console.log('\n📊 Výsledky optimalizace:');
    console.log('==========================');
    
    let totalOriginal = 0;
    let totalNew = 0;
    
    NEW_IMAGES.forEach(img => {
        const originalPath = path.join(BACKUP_DIR, img);
        const newPath = path.join(PUBLIC_DIR, img);
        
        if (fs.existsSync(originalPath) && fs.existsSync(newPath)) {
            const originalSize = getFileSizeKB(originalPath);
            const newSize = getFileSizeKB(newPath);
            const savings = originalSize - newSize;
            const percentage = Math.round((savings / originalSize) * 100);
            
            totalOriginal += originalSize;
            totalNew += newSize;
            
            console.log(`${img}: ${originalSize}KB → ${newSize}KB (úspora ${savings}KB, ${percentage}%)`);
        }
    });
    
    const totalSavings = totalOriginal - totalNew;
    const totalPercentage = Math.round((totalSavings / totalOriginal) * 100);
    
    console.log('\n🎯 Celkové shrnutí:');
    console.log('===================');
    console.log(`Původní velikost: ${totalOriginal}KB`);
    console.log(`Nová velikost: ${totalNew}KB`);
    console.log(`Celková úspora: ${totalSavings}KB (${totalPercentage}%)`);
}

// Spuštění skriptu
main().catch(console.error); 