# User-Friendly Error Handling

Tento systém poskytuje přívětivé zobrazování chyb pro běžné uživatele a zachovává detailní informace pro administrátory.

## ✨ Hlavní funkce

- **Role-based error messages** - různé zprávy pro uživatele vs adminy
- **User-friendly wording** - srozumitelné češtiny místo technických errorů
- **No full-page errors** - kompaktní toast notifikace místo rušivých errorů
- **Intelligent error mapping** - automatické rozpoznání běžných API chyb
- **Debug support** - zachované technické detaily pro administrátory

## 🔧 Implementace

### 1. Základní použití - useErrorHandler hook

```typescript
import { useErrorHandler } from '@/hooks/useErrorHandler';

const MyComponent = () => {
  const errorHandler = useErrorHandler({
    context: 'my_component', // pro logování
    customTitle: 'Chyba v komponentě' // vlastní title
  });

  const handleApiCall = async () => {
    try {
      const result = await api.someOperation();
      errorHandler.showSuccess('Úspěch!', 'Operace byla dokončena');
    } catch (error) {
      // Automaticky zobrazí user-friendly zprávu
      errorHandler.handleError(error);
    }
  };

  // Wrapper pro async operace
  const safeApiCall = errorHandler.wrapAsync(async () => {
    return await api.someOperation();
  });

  return (
    <Button onClick={safeApiCall}>
      Bezpečné API volání
    </Button>
  );
};
```

### 2. Error Boundary

```typescript
import { ErrorBoundary, withErrorBoundary } from '@/components/ErrorBoundary';
import { useUserRoles } from '@/hooks/useUserRoles';

// Ruční obalení
const App = () => {
  const { userRole } = useUserRoles();
  
  return (
    <ErrorBoundary userRole={userRole}>
      <MyComponent />
    </ErrorBoundary>
  );
};

// HOC pattern
const SafeComponent = withErrorBoundary(MyComponent, userRole);
```

### 3. Přímé zpracování chyb

```typescript
import { processError, logError } from '@/utils/errorHandling';

// Ruční zpracování
const handleError = (error: any) => {
  const processedError = processError(error, userRole, 'context');
  
  toast({
    title: processedError.title,
    description: processedError.description,
    variant: processedError.variant
  });
};
```

## 📋 Podporované typy chyb

### API Chyby (Supabase)
- `PGRST301` → "Nemáte oprávnění k této akci"
- `PGRST116` → "Požadovaná data nebyla nalezena" 
- `23505` → "Tato data již existují"
- `23503` → "Nejdříve musíte smazat související data"

### HTTP Chyby
- `400` → "Neplatný požadavek. Zkontrolujte zadané údaje."
- `401` → "Nejste přihlášeni. Přihlaste se prosím znovu."
- `403` → "Nemáte oprávnění k této akci"
- `404` → "Požadovaná stránka nebo data nebyla nalezena"
- `429` → "Příliš mnoho požadavků. Zkuste to prosím za chvíli."
- `500` → "Nastala chyba na serveru. Zkuste to prosím později."

### Network Chyby
- `NetworkError` → "Problém s připojením k internetu. Zkuste to prosím později."
- `AbortError` → "Operace byla zrušena. Zkuste to prosím znovu."

## 🎯 Rozdíly mezi uživateli a administrátory

### Běžný uživatel vidí:
```
Title: "Nastala chyba"
Description: "Nastala chyba při ukládání dat. Zkuste to prosím později."
```

### Administrátor vidí:
```
Title: "Missing or malformed Authorization header (PGRST202)"
Description: "Missing or malformed Authorization header (PGRST202)"
Technical Details: "Context: save_user_data\n\n{
  "code": "PGRST202", 
  "message": "JWT invalid",
  "details": "...",
  "hint": "..."
}"
```

## 🚀 Migrace existujícího kódu

### Před:
```typescript
try {
  await api.call();
} catch (error) {
  console.error('Error:', error);
  toast({
    title: "Chyba",
    description: error.message || "Něco se pokazilo",
    variant: "destructive"
  });
}
```

### Po:
```typescript
try {
  await api.call();
} catch (error) {
  errorHandler.handleError(error, { 
    context: 'api_call' 
  });
}
```

## 📊 Logování

### Pro uživatele (console.warn):
```
⚠️ Error in save_user_data: Nastala chyba při ukládání dat. Zkuste to prosím později.
```

### Pro administrátory (console.group):
```
🚨 Error in save_user_data [2024-01-15T10:30:45.123Z]
  Full error object: { code: "PGRST202", message: "...", ... }
  Error details: { code: "PGRST202", message: "...", details: "...", hint: "..." }
```

## 🎨 UX Guidelines

### ✅ Správně:
- Krátké, srozumitelné zprávy
- Konstruktivní rady ("Zkuste to znovu")
- Empatické formulace
- Jasné akční kroky

### ❌ Nesprávně:
- Technické error kódy
- Anglické zprávy
- Velké error overlay
- Vágní formulace ("Something went wrong")

## 🔧 Konfigurace

V `src/utils/errorHandling.ts` můžete:

1. **Přidat nové error mappings:**
```typescript
const ERROR_MESSAGES: Record<string, ErrorMessageConfig> = {
  'MY_CUSTOM_ERROR': {
    userMessage: 'Přívětivá zpráva pro uživatele',
    adminMessage: 'Technická zpráva pro admina',
    showTechnicalDetails: true
  }
};
```

2. **Upravit fallback zprávy:**
```typescript
const FALLBACK_MESSAGES: ErrorMessageConfig = {
  userMessage: 'Vaše vlastní fallback zpráva',
  adminMessage: 'Admin fallback',
  showTechnicalDetails: true
};
```

## 🧪 Testování

```typescript
// Test error handling
const { handleError } = useErrorHandler();

// Simulace různých chyb
handleError(new Error('Test error')); // Obecná chyba
handleError({ code: 'PGRST301', message: 'Permission denied' }); // API chyba
handleError('Simple string error'); // String error
```

Tento systém zajišťuje, že uživatelé nikdy neuvidí děsivé technické errory, ale přitom administrátoři mají všechny informace potřebné pro debugging. 