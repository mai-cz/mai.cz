# Automatické verzování platformy

## Nastavení

### 1. Aktivace git hook

Pro automatické verzování při každém commitu spusť:

```bash
# Nastav git hooks directory
git config core.hooksPath .githooks

# Udělej hook spustitelný
chmod +x .githooks/pre-commit
```

### 2. Manuální aktualizace verze

Pokud chceš aktualizovat verzi manuálně:

```bash
npm run update-version
```

## Jak to funguje

1. **Při každém commitu** se automaticky:
   - Zvýší patch verze (např. 1.0.0 → 1.0.1)
   - Aktualizuje `package.json`
   - Přidá změny do commitu

2. **Verze se zobrazuje** v user submenu nad tlačítkem "Odhlásit se"

3. **Formát verze**: `v1.0.0` s jemným, subtilním designem

## Struktura verzování

- **Major** (1.x.x) - Velké změny, breaking changes
- **Minor** (x.1.x) - Nové funkce, kompatibilní změny  
- **Patch** (x.x.1) - Bugfixy, malé úpravy (automatické)

## Troubleshooting

Pokud hook nefunguje:
```bash
# Zkontroluj nastavení
git config core.hooksPath

# Znovu nastav hook
chmod +x .githooks/pre-commit
``` 