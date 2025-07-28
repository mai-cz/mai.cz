#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

// ES module equivalent of __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Funkce pro zvýšení patch verze
function incrementPatchVersion(version) {
  const parts = version.split('.');
  const major = parseInt(parts[0]);
  const minor = parseInt(parts[1]);
  const patch = parseInt(parts[2]) + 1;
  
  return `${major}.${minor}.${patch}`;
}

// Načti package.json
const packagePath = path.join(__dirname, '../package.json');
const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

// Zvyš verzi
const newVersion = incrementPatchVersion(packageJson.version);
packageJson.version = newVersion;

// Ulož package.json
fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n');

console.log(`Version updated to ${newVersion}`);

// Přidej změnu do git stage (pouze package.json)
try {
  execSync('git add package.json');
  console.log('package.json added to git stage');
} catch (error) {
  console.log('Note: Could not add package.json to git stage (this is normal if not in a git repo)');
} 