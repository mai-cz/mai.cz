#!/usr/bin/env node

import { optimizeImage } from './image-optimizer.js';
import path from 'path';

const args = process.argv.slice(2);

if (args.length === 0) {
  console.log('📖 Použití: npm run optimize:single <cesta-k-obrázku> [max-velikost-KB]');
  console.log('📖 Příklad: npm run optimize:single public/image.png 150');
  process.exit(1);
}

const imagePath = args[0];
const maxSizeKB = args[1] ? parseInt(args[1]) : 200;

console.log(`🎯 Optimalizuji ${path.basename(imagePath)} na maximálně ${maxSizeKB}KB...`);

try {
  const result = await optimizeImage(imagePath, { maxSizeKB });
  
  if (result.optimized) {
    console.log(`✅ Úspěch! Ušetřeno ${result.saved}KB (${result.savedPercent}%)`);
  } else {
    console.log(`ℹ️  Obrázek již byl optimalizován (${result.originalSize}KB)`);
  }
} catch (error) {
  console.error(`❌ Chyba:`, error.message);
  process.exit(1);
} 