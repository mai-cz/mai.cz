# Dashboard Performance Optimizations

Tento dokument popisuje implementované optimalizace pro zrychlení načítání dashboardu.

## 🚀 Implementované optimalizace

### 1. Lazy Loading komponent
- **Co**: Všechny dashboard komponenty jsou nyní načítány asynchronně pomocí `React.lazy()`
- **Benefity**: Výrazně menší initial bundle, rychlejší prvotní načtení
- **Soubory**: `src/pages/DashboardPage.tsx`

```typescript
// Před optimalizací
import OverviewPage from "@/components/dashboard/OverviewPage";

// Po optimalizaci  
const OverviewPage = lazy(() => import("@/components/dashboard/OverviewPage"));
```

### 2. Suspense boundaries
- **Co**: Přidání Suspense s custom loading komponentou pro stránky
- **Benefity**: Lepší UX během načítání nových stránek
- **Implementace**: `PageLoading` komponenta s elegantním spinnerem

### 3. Component Preloading
- **Co**: Preloading komponent při hover na menu položky
- **Benefity**: Okamžité načtení stránky po kliknutí (pokud už byla preloaded)
- **Implementace**: `handleMenuHover` funkce

### 4. Data Caching
- **Co**: In-memory cache s TTL pro uživatelská data
- **Benefity**: Eliminace duplicitních API volání
- **Cache TTL**: 5 minut
- **Hook**: `useDashboardData.ts`

### 5. Lazy Data Loading
- **Co**: Data se načítají pouze pro aktuální stránku
- **Benefity**: Rychlejší initial load, menší network overhead
- **Implementace**: Conditional loading v `useEffect`

### 6. Debounced Loading
- **Co**: 100ms debounce pro data loading při změně stránky
- **Benefity**: Prevence redundantních API volání při rychlém přepínání

### 7. Parallel Operations
- **Co**: Paralelní načítání onboarding dat a user dat
- **Benefity**: Rychlejší inicializace dashboardu
- **Hook**: `useDashboardInit.ts`

### 8. Build Optimizations
- **Co**: Webpack code splitting a manual chunks ve Vite config
- **Benefity**: Optimalizované chunks pro rychlejší loading
- **Chunks**: 
  - `dashboard` - základní stránky
  - `dashboard-tools` - nástroje a agenti
  - `dashboard-misc` - komunita, návody atd.
  - `vendor` - React librarie
  - `ui` - UI komponenty

### 9. Loading States Enhancement
- **Co**: Vylepšené loading komponenty s skeleton loadery
- **Benefity**: Lepší perceived performance
- **Komponenty**: `DashboardLoading`, `DashboardSkeleton`

### 10. Query Optimization
- **Co**: LIMIT a optimalizované selecty pro databázové dotazy
- **Benefity**: Rychlejší databázové odpovědi
- **Limits**: 20 položek pro historii a aktivity

## 📊 Očekávané výsledky

### Initial Load Time
- **Před**: ~2-3 sekundy (všechny komponenty najednou)
- **Po**: ~800ms-1.2s (pouze potřebné komponenty)

### Page Navigation
- **Před**: ~500-800ms (načítání dat)
- **Po**: ~100-200ms (s cache a preloadingem)

### Bundle Size
- **Před**: ~800KB initial bundle
- **Po**: ~300KB initial bundle + lazy chunks

### Memory Usage
- **Optimalizace**: Cache s TTL, cleanup při unmount

## 🛠 Použití optimalizovaných hooků

### useDashboardData
```typescript
const {
  uploadedFiles,
  userUrls,
  userTexts,
  loadUserFiles,
  invalidateCache
} = useDashboardData(user?.id);
```

### useDashboardInit
```typescript
const {
  user,
  userOnboardingData,
  isInitialLoading,
  showOnboarding,
  handleOnboardingComplete
} = useDashboardInit();
```

## 🔄 Migrace z původního kódu

1. **Data loading** - přesunuto do specializovaných hooků
2. **Component imports** - změněno na lazy loading
3. **Loading states** - centralizované komponenty
4. **Cache management** - automatické s TTL

## 📈 Monitoring výkonu

Pro monitoring doporučujeme sledovat:
- **Core Web Vitals** (LCP, FID, CLS)
- **Bundle analyzer** pro velikost chunks
- **Network panel** pro API volání
- **Memory usage** v dev tools

## 🔧 Další možné optimalizace

1. **Service Worker** pro offline cache
2. **Virtual scrolling** pro dlouhé seznamy
3. **Image optimization** pro uploaded files
4. **IndexedDB** pro trvalý cache
5. **Web Workers** pro heavy operations 