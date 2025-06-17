# Modulární Rychlé Funkce

Tato struktura poskytuje modulární a škálovatelný systém pro rychlé funkce platformy.

## Struktura adresářů

```
quick-functions/
├── types.ts                    # TypeScript definice
├── index.ts                    # Hlavní export soubor
├── README.md                   # Dokumentace
├── QuickFunctionsPageRefactored.tsx  # Refaktorovaná hlavní stránka
│
├── config/
│   └── categories.ts           # Konfigurace kategorií
│
├── components/
│   └── FormFieldRenderer.tsx   # Dynamické vykreslování formulářů
│
├── registry/
│   └── index.ts               # Centrální registr funkcí
│
└── functions/
    ├── communication/          # Komunikační funkce
    │   ├── index.ts
    │   ├── email.tsx
    │   └── sms.tsx
    │
    ├── social/                 # Sociální sítě
    │   ├── index.ts
    │   └── linkedin.tsx
    │
    ├── business/               # Business nástroje
    │   ├── index.ts
    │   └── product-description.tsx
    │
    └── ai-tools/               # AI nástroje
        ├── index.ts
        └── video-transcription.tsx
```

## Jak přidat novou funkci

### 1. Vytvořte soubor funkce

```typescript
// functions/category/new-function.tsx
import React from "react";
import { Icon } from "lucide-react";
import { QuickFunction, FormField } from "../../types";

const formFields: FormField[] = [
  {
    id: 'field_name',
    type: 'text', // 'text' | 'textarea' | 'select' | 'switch' | 'file' | 'url' | 'number'
    label: 'Název pole',
    placeholder: 'Placeholder text...',
    required: true,
    description: 'Popis pole'
  }
];

const generatePrompt = (data: any): string => {
  // Logika pro generování promptu
  return `Váš prompt na základě dat: ${JSON.stringify(data)}`;
};

export const newFunction: QuickFunction = {
  id: 'new-function',
  title: 'Název funkce',
  description: 'Popis funkce',
  icon: React.createElement(Icon, { className: "h-4 w-4" }),
  category: 'category-name',
  tier: 'top', // 'top' | 'high' | 'medium'
  badge: '🆕 Nové',
  useCaseRelevance: ['use-case-1', 'use-case-2'],
  formFields,
  generatePrompt
};
```

### 2. Exportujte funkci

```typescript
// functions/category/index.ts
export { newFunction } from './new-function';
```

### 3. Registrujte funkci

```typescript
// registry/index.ts
import { newFunction } from "../functions/category";

export const quickFunctionRegistry: QuickFunction[] = [
  // ... existující funkce
  newFunction,
];
```

## Klíčové vlastnosti

### Modularita
- Každá funkce je samostatný soubor
- Jasná separace podle kategorií
- Snadné přidávání nových funkcí

### Škálovatelnost
- Centrální registr pro správu všech funkcí
- Dynamické vykreslování formulářů
- Flexibilní systém kategorií

### Typová bezpečnost
- Kompletní TypeScript podpora
- Striktní typy pro formulářová pole
- Validace na úrovni kompilace

### Výkon
- Lazy loading komponent
- Optimalizované re-rendery
- Efektivní filtrování a vyhledávání

## Použití

```typescript
import { 
  QuickFunctionsPageRefactored,
  quickFunctionRegistry,
  getFunctionById
} from '@/components/quick-functions';

// Použití refaktorované stránky
<QuickFunctionsPageRefactored 
  openSlidePanel={openSlidePanel}
  userOnboardingData={userData}
/>

// Práce s registry
const emailFunc = getFunctionById('email');
const allFunctions = quickFunctionRegistry;
```

## Personalizace

Systém podporuje personalizaci funkcí na základě uživatelských dat:

```typescript
const personalizedFunctions = getPersonalizedFunctions(userUseCases);
```

## Validace formulářů

Automatická validace na základě definice polí:

```typescript
const isValid = function.formFields
  .filter(field => field.required)
  .every(field => formData[field.id]);
```

## Budoucí rozšíření

- [ ] Implementovat všechny existující funkce
- [ ] Přidat podporu pro pokročilé formulářové elementy
- [ ] Implementovat offline mode
- [ ] Přidat analytics pro sledování použití funkcí
- [ ] Vytvořit plugin systém pro třetí strany 