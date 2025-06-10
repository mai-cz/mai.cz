# Unit Testování Mai.cz Aplikace

Tato dokumentace popisuje unit testování aplikace Mai.cz pomocí Vitest a React Testing Library.

## 📋 Přehled

Aplikace obsahuje komplexní systém unit testů pro nejdůležitější části:

- ✅ **Autentifikace** - přihlašování, registrace, OAuth
- ✅ **Uživatelské role** - admin/user oprávnění  
- ✅ **Supabase připojení** - databázové operace
- ✅ **CRUD operace** - vytváření, čtení, upravování, mazání
- ✅ **RLS Policies** - Row Level Security pravidla
- ✅ **Akademie** - funkčnost kurzů
- ✅ **Komunita** - příspěvky a diskuze

## 🛠️ Nastavení

### Instalace dependencies

```bash
npm install
```

Případně pro instalaci pouze test dependencies:

```bash
npm install --save-dev vitest @vitest/ui jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

### Konfigurace

Testy jsou nakonfigurovány v `vite.config.ts`:

```typescript
test: {
  globals: true,
  environment: 'jsdom',
  setupFiles: ['./src/test/setup.ts'],
}
```

## 🚀 Spuštění testů

### CLI příkazy

```bash
# Spustit všechny testy
npm test

# Spustit testy v watch módu
npm run test:watch

# Spustit testy jednou (CI)
npm run test:run

# Spustit s UI rozhraním
npm run test:ui

# Spustit s coverage reportem
npm run test:coverage
```

### Admin rozhraní

Testy lze spouštět také přes **Admin Dashboard**:

1. Přihlaste se jako admin
2. Jděte do **Admin** sekce
3. Klikněte na tab **Unit Testy**
4. Vyberte konkrétní test nebo spusťte všechny

![Test Management Interface](./docs/test-management-screenshot.png)

## 📁 Struktura testů

```
src/
├── test/
│   ├── setup.ts              # Základní nastavení testů
│   ├── utils/
│   │   └── testUtils.ts      # Pomocné funkce pro testy
│   └── hooks/
│       ├── useAuth.test.ts   # Testy autentifikace
│       ├── useUserRoles.test.ts # Testy rolí
│       └── supabase.test.ts  # Testy databáze
├── utils/
│   ├── testRunner.ts         # Test runner pro browser
│   └── testCRUD.ts          # Původní CRUD testy
└── components/admin/
    └── TestManagement.tsx    # UI pro správu testů
```

## 🧪 Typy testů

### 1. Autentifikace (`auth`)
**Kritický test** - 2s
- Přihlášení uživatele
- Session management  
- Auth state listener

### 2. Uživatelské role (`user-roles`)
**Kritický test** - 1.5s
- Načtení role uživatele
- Admin/user oprávnění
- Fallback na default role

### 3. Supabase připojení (`supabase-connection`)
**Kritický test** - 1s
- Test připojení k databázi
- Základní dotazy

### 4. Databázové operace (`database-operations`)
**Kritický test** - 3s
- CRUD operace s kurzy
- Načítání modulů a lekcí
- Error handling

### 5. RLS Policies (`rls-policies`)
**Kritický test** - 2s
- Row Level Security pravidla
- Oprávnění k různým tabulkám

### 6. Akademie (`academy-data`)
**Funkční test** - 2.5s
- Načítání kurzů
- Hierarchie kurz → modul → lekce

### 7. Komunita (`community-features`)
**Funkční test** - 2s
- Načítání příspěvků
- Komunitní funkce

## 📊 Interpretace výsledků

### Status indikátory

- ✅ **Prošel** - Test byl úspěšný
- ❌ **Selhal** - Test našel problém
- ⏭️ **Přeskočen** - Test nebyl spuštěn

### Metriky

- **Celkem testů** - Počet spuštěných testů
- **Úspěšných** - Počet prošlých testů
- **Neúspěšných** - Počet selhání
- **Úspěšnost** - Procento úspěšnosti

### Časování

- Každý test má změřenou dobu běhu
- Celkový čas test suite
- Odhad času před spuštěním

## 🔧 Vývoj nových testů

### 1. Vytvoření test souboru

```typescript
// src/test/features/myFeature.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';

describe('My Feature', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should work correctly', () => {
    expect(true).toBe(true);
  });
});
```

### 2. Přidání do test runneru

```typescript
// src/utils/testRunner.ts
export const availableTests = {
  // ... existing tests
  'my-feature': {
    name: 'Moje funkce',
    description: 'Testuje moji novou funkcionalitu',
    category: 'Funkčnost',
    critical: false,
    estimatedDuration: 1500
  }
};
```

### 3. Implementace test logiky

```typescript
private async runMyFeatureTests(suite: TestSuite, onProgress?: Function): Promise<void> {
  const test = await this.executeTest(
    'Test moje funkce',
    async () => {
      onProgress?.(50, 'Testování...');
      // Test logika zde
      return { success: true, message: 'OK' };
    }
  );
  addTestResult(suite, test);
}
```

## 🐛 Debugging testů

### Mock problémů

```typescript
// Časté problémy s mocky
vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    auth: {
      getUser: vi.fn().mockResolvedValue({
        data: { user: mockUser },
        error: null
      })
    }
  }
}));
```

### Console output

Testy zachycují console výstup pro analýzu:

```typescript
const logs: string[] = [];
const originalLog = console.log;
console.log = (...args) => {
  logs.push(args.join(' '));
  originalLog(...args);
};
```

### Error handling

```typescript
try {
  // Test code
  return { success: true };
} catch (error) {
  return {
    testName: 'Test name',
    status: 'failed',
    error: error.message,
    duration: Date.now() - startTime
  };
}
```

## 🔄 CI/CD integrace

### GitHub Actions

```yaml
# .github/workflows/test.yml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test:run
```

### Pre-commit hook

```bash
# .husky/pre-commit
#!/bin/sh
npm run test:run
```

## 📋 Checklist před nasazením

- [ ] Všechny kritické testy prošly ✅
- [ ] Úspěšnost testů > 90% ✅
- [ ] Žádné blokující chyby ❌
- [ ] Database operace fungují ✅
- [ ] Autentifikace funguje ✅
- [ ] RLS policies fungují ✅

## 🆘 Časté problémy

### "Cannot find module 'vitest'"

```bash
# Reinstalace dependencies
rm -rf node_modules package-lock.json
npm install
```

### Mock nefunguje

```typescript
// Ujistěte se, že mock je před importem komponenty
vi.mock('@/some/module', () => ({ ... }));
```

### Timeout chyby

```typescript
// Zvyšte timeout pro pomalé testy
it('slow test', async () => {
  // test code
}, { timeout: 10000 });
```

### Supabase chyby

Zkontrolujte:
- [ ] Připojení k internetu
- [ ] Supabase API klíče
- [ ] RLS políices v databázi
- [ ] Uživatelská oprávnění

## 📚 Další zdroje

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Supabase Testing Guide](https://supabase.com/docs/guides/getting-started/tutorials/with-react#testing)
- [Jest DOM Matchers](https://github.com/testing-library/jest-dom)

---

**Tip**: Pro rychlé testování před nasazením používejte "Rychlé akce" v admin rozhraní - spustí pouze kritické testy za ~5 sekund. 