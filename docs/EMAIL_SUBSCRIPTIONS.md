# Email Subscriptions System

## Přehled

Nový unified email subscription systém nahrazuje rozdrobené tabulky pro newsletter subscriptions a umožňuje pokročilou správu kategorií odběratelů.

## Komponenty

### 1. Unified Email Subscriptions Tabulka

**Tabulka**: `unified_email_subscriptions`

```sql
CREATE TABLE unified_email_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  subscription_types TEXT[] NOT NULL DEFAULT '{}',
  source TEXT DEFAULT 'website',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Typy subscriptions**:
- `general` - Obecný newsletter (footer)
- `academy` - AI Akademie
- `business` - Business newsletter
- `education` - Vzdělávací obsah
- `marketing` - Marketing content

### 2. Email Subscription Hook

**Soubor**: `src/hooks/useEmailSubscription.tsx`

Hook pro jednoduché použití subscription formulářů s podporou kategorií a fallback na starý systém.

```typescript
const { subscribe, isLoading } = useEmailSubscription({
  onSuccess: () => console.log('Success'),
  onError: (error) => console.error(error)
});

await subscribe(email, 'academy', 'academy-page');
```

### 3. Admin Interface

**Komponenta**: `src/components/admin/EmailSubscriptionsManagement.tsx`

Kompletní admin interface s:
- Unified view všech subscriptions
- Filtrace podle typu a stavu
- Export do CSV
- Hromadné odesílání emailů
- Statistiky

### 4. Edge Functions

#### Email Subscription
**Funkce**: `supabase/functions/email-subscription/index.ts`

Přidává emaily do unified tabulky s podporou:
- Deduplikace podle emailu
- Kombinování subscription typů
- Fallback na starý systém
- Validation

#### Bulk Email Send
**Funkce**: `supabase/functions/bulk-email-send/index.ts`

Hromadné odesílání emailů s podporou:
- Filtrace podle subscription typů
- Deduplikace příjemců
- Logging odeslání
- Fallback na starý systém

## Migrace

### Aktualizované komponenty

1. **Footer.tsx** - používá `useEmailSubscription` s typem `general`
2. **AcademySection.tsx** - používá typ `academy`
3. **AkademieContent.tsx** - používá typ `academy`
4. **TutorialyContent.tsx** - používá typ `education`

### Zpětná kompatibilita

Systém automaticky:
- Načítá data ze starých tabulek (`newsletter_subscriptions`, `academy_newsletter`)
- Migruje nové subscriptions do starých tabulek
- Kombinuje data v admin interface

### Migration Script

```sql
-- Vložit existující data do unified tabulky
INSERT INTO unified_email_subscriptions (email, subscription_types, source, created_at)
SELECT 
  email, 
  ARRAY['general'], 
  'migration',
  created_at
FROM newsletter_subscriptions
ON CONFLICT (email) DO UPDATE SET
  subscription_types = array_cat(unified_email_subscriptions.subscription_types, ARRAY['general']),
  updated_at = NOW();

INSERT INTO unified_email_subscriptions (email, subscription_types, source, created_at)
SELECT 
  email, 
  ARRAY['academy'], 
  'migration',
  created_at
FROM academy_newsletter
ON CONFLICT (email) DO UPDATE SET
  subscription_types = array_cat(unified_email_subscriptions.subscription_types, ARRAY['academy']),
  updated_at = NOW();
```

## Použití

### Základní subscription

```typescript
import { useEmailSubscription } from '@/hooks/useEmailSubscription';

const { subscribe, isLoading } = useEmailSubscription({
  onSuccess: () => setEmail(""),
  onError: (error) => setError(error)
});

// V handleSubmit
await subscribe(email, 'general', 'footer');
```

### Admin dashboard

1. Přejděte do Admin panelu
2. Klikněte na "Email Subscriptions"
3. Zde můžete:
   - Zobrazit všechny odběratele
   - Filtrovat podle typu
   - Exportovat data
   - Odeslat hromadné emaily

### Bulk email

```typescript
const { data, error } = await supabase.functions.invoke('bulk-email-send', {
  body: {
    subject: "Newsletter",
    content: "Obsah emailu...",
    subscription_types: ['general', 'academy'] // volitelné
  }
});
```

## Best Practices

1. **Vždy specifikujte source** při volání subscribe
2. **Používejte správné typy** pro různé účely
3. **Testujte filtrace** před odesláním bulk emailů
4. **Monitorujte metriky** v admin interface

## Troubleshooting

### Duplicitní emaily
Systém automaticky deduplikuje podle emailu a kombinuje subscription typy.

### Chybějící subscriptions
Zkontrolujte:
1. Je funkce `email-subscription` nasazená?
2. Má fallback na starý systém přístup k DB?
3. Jsou data správně migrována?

### Bulk email selhání
1. Zkontrolujte subscription typy
2. Ověřte formát emailů
3. Zkontrolujte logy edge funkce 