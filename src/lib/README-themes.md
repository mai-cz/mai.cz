# Centrální správa color schemes

## Problém
Když upravujeme dark mode, nesmíme omylem změnit light mode styly. Dříve byly všechny styly promíchané v jednom místě, což vedlo k náhodným změnám obou režimů.

## Řešení
Vytvořili jsme centrální systém `hero-themes.ts` který jasně odděluje light a dark mode styly.

## Struktura

### `heroColorSchemes`
Obsahuje oddělené definice pro:
- `light` - pouze light mode styly (bez dark: prefixů)
- `dark` - pouze dark mode styly (s dark: prefixy)

### Helper funkce
- `combineThemeClasses(lightClass, darkClass)` - spojuje light a dark třídy
- `getHeroGradientClass()` - vrací kompletní gradient třídu
- `getAccentLayerClass(layer)` - vrací accent layer třídu

## Použití

```tsx
import { heroColorSchemes, combineThemeClasses } from "@/lib/hero-themes";

// Správně - oddělené schémata
<div className={combineThemeClasses(
  heroColorSchemes.light.mainGradient,
  heroColorSchemes.dark.mainGradient
)}></div>

// Špatně - promíchané styly
<div className="bg-white dark:bg-gray-900"></div>
```

## Pravidla

1. **NIKDY** neupravuj light mode při úpravě dark mode
2. **VŽDY** používej centrální config místo inline stylů
3. **VŽDY** testuj oba režimy po změně
4. Light mode styly = bez dark: prefixu
5. Dark mode styly = s dark: prefixem

## Výhody

- ✅ Jasné oddělení light/dark mode
- ✅ Centrální správa všech barev
- ✅ Prevence náhodných změn
- ✅ Snadná údržba
- ✅ Type safety
- ✅ Konzistentnost napříč aplikací 