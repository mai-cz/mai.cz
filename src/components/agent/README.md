# Modulární komponenty pro Agent Detail stránku

Tato složka obsahuje modulární komponenty pro stránku detailu agenta, které umožňují snadnou úpravu a přizpůsobení jednotlivých sekcí.

## Struktura komponent

### 1. `AgentHero.tsx`
**Hero sekce s hlavními informacemi o agentovi**
- Zobrazuje název, popis, kategorii agenta
- Klíčové metriky (úspora času, peněz, ROI) - pouze pokud existují data
- Hlavní CTA tlačítko
- Trust indikátory

**Props:**
```typescript
interface AgentHeroProps {
  agent: Tables<"agents">;
  onTryAgent: () => void;
  totalUsers?: number | null;
}
```

### 2. `AgentFeatures.tsx`
**Sekce s funkcemi a schopnostmi agenta**
- Co agent umí (features)
- Co potřebuje (inputs)
- Co vytvoří (outputs)
- Automatické fallbacky pokud data nejsou v databázi

**Props:**
```typescript
interface AgentFeaturesProps {
  agent: Tables<"agents">;
}
```

### 3. `AgentStats.tsx`
**Sekce s ověřenými výsledky nebo očekávanými benefity**
- Inteligentní přepínání mezi reálnými daty a fallback obsahem
- Zobrazuje "Ověřené výsledky" pro reálná data
- Zobrazuje "Očekávané benefity" pro fallback obsah

**Props:**
```typescript
interface AgentStatsProps {
  agentStats?: {
    totalUsers?: number | null;
    averageMoneySaved?: number | null;
    averageTimeSaved?: number | null;
    averageRating?: number | null;
  } | null;
}
```

### 4. `AgentTargetAudience.tsx`
**Sekce "Pro koho je určen"**
- Zobrazuje cílové skupiny z databáze
- Fallback na obecné skupiny pokud data nejsou
- CTA pro konzultaci a prohlížení dalších agentů

**Props:**
```typescript
interface AgentTargetAudienceProps {
  agent: Tables<"agents">;
}
```

### 5. `AgentCTA.tsx`
**Finální call-to-action sekce**
- Hlavní CTA tlačítka
- Trust indikátory
- Kontaktní informace

**Props:**
```typescript
interface AgentCTAProps {
  agent: Tables<"agents">;
  onTryAgent: () => void;
}
```

## Jak upravit konkrétní agenty

### Možnost 1: Úprava dat v databázi
Nejjednodušší způsob je upravit data přímo v databázi:
- `features` - funkce oddělené " • "
- `inputs` - vstupy oddělené " • "
- `outputs` - výstupy oddělené " • "
- `target_audience` - cílové skupiny oddělené " • "

### Možnost 2: Podmíněné renderování podle agenta
Můžete přidat podmínky do komponent podle `agent.slug` nebo `agent.id`:

```typescript
// Příklad v AgentFeatures.tsx
const getAgentFeatures = (agent: Tables<"agents">) => {
  // Speciální handling pro konkrétní agenty
  if (agent.slug === 'marketplace-prodejce') {
    return [
      "Automatické generování popisků produktů",
      "SEO optimalizace",
      "Bulk zpracování",
      // ... specifické funkce
    ];
  }
  
  // Standardní logika
  if (agent.features) {
    return agent.features.split(' • ').filter(feature => feature.trim().length > 0);
  }
  
  return defaultFeatures;
};
```

### Možnost 3: Vytvoření specializovaných komponent
Pro velmi specifické agenty můžete vytvořit specializované komponenty:

```typescript
// src/components/agent/specialized/MarketplaceAgentHero.tsx
import AgentHero from '../AgentHero';

const MarketplaceAgentHero = ({ agent, onTryAgent, totalUsers }) => {
  // Specializovaná logika pro marketplace agenty
  return (
    <AgentHero 
      agent={agent} 
      onTryAgent={onTryAgent} 
      totalUsers={totalUsers}
    />
  );
};
```

## Použití v AgentDetail.tsx

```typescript
import AgentHero from "@/components/agent/AgentHero";
import AgentFeatures from "@/components/agent/AgentFeatures";
import AgentStats from "@/components/agent/AgentStats";
import AgentTargetAudience from "@/components/agent/AgentTargetAudience";
import AgentCTA from "@/components/agent/AgentCTA";

// V komponente
<AgentHero agent={agent} onTryAgent={handleTryAgent} totalUsers={agentStats.totalUsers} />
<AgentFeatures agent={agent} />
<AgentStats agentStats={agentStats} />
<AgentTargetAudience agent={agent} />
<AgentCTA agent={agent} onTryAgent={handleTryAgent} />
```

## Výhody modulární architektury

1. **Snadná údržba** - každá sekce je v separátním souboru
2. **Znovupoužitelnost** - komponenty lze použít i jinde
3. **Testovatelnost** - každý komponent lze testovat samostatně
4. **Flexibilita** - snadné přidání/odebrání sekcí
5. **Čistý kód** - hlavní soubor je přehledný a krátký

## Přidání nové sekce

1. Vytvořte nový komponent v této složce
2. Definujte props interface
3. Implementujte komponent s fallback logikou
4. Importujte a použijte v `AgentDetail.tsx`
5. Aktualizujte tento README 