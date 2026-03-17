# AI Analytik Agent

## Přehled

AI Analytik je nový agent pro automatickou analýzu firem z webových stránek. Agent dokáže:
- Scraping webových stránek
- Extrakci strukturovaných dat o firmě
- Vytvoření screenshotů (desktop, mobil, tablet)
- AI analýzu pomocí Claude Sonnet 4
- Uložení výsledků do databáze

## Komponenty

### 1. Edge Function
**Umístění:** `supabase/functions/ai-agent-analytik/index.ts`

**Funkce:**
- Scraping HTML obsahu z poskytnutých URLs
- Vytváření screenshotů pomocí ScreenshotOne API
- AI analýza dat pomocí Claude Sonnet 4
- Uložení výsledků do databáze

**API Endpoint:**
```
POST /functions/v1/ai-agent-analytik
```

**Request Body:**
```json
{
  "urls": ["https://example.com", "https://example.com/o-nas"],
  "user_id": "uuid",
  "capture_screenshots": true,
  "screenshot_devices": ["desktop", "mobile"],
  "analysis_depth": "detailed"
}
```

**Response:**
```json
{
  "success": true,
  "analysis_id": "uuid",
  "business_analysis": {
    "business_name": "Název firmy",
    "industry": "Odvětví",
    "location": "Lokace",
    "services": ["služba 1", "služba 2"],
    "usp": ["USP 1", "USP 2"],
    "contact": {
      "phone": "123456789",
      "email": "info@firma.cz",
      "address": "Adresa",
      "website": "https://firma.cz",
      "social_media": {
        "facebook": "url",
        "instagram": "url"
      }
    },
    "process": ["krok 1", "krok 2"],
    "about": "Popis firmy",
    "team": ["člen 1", "člen 2"],
    "certifications": ["cert 1"],
    "working_hours": "Po-Pá 8-17"
  },
  "screenshots": [
    {
      "url": "https://example.com",
      "page_type": "landing",
      "device_type": "desktop",
      "storage_url": "https://storage.url/screenshot.png",
      "width": 1920,
      "height": 1080
    }
  ],
  "metadata": {
    "total_pages_analyzed": 2,
    "analysis_time": 15000,
    "confidence_score": 85,
    "screenshot_count": 4
  }
}
```

### 2. React Komponenta
**Umístění:** `src/components/dashboard/AnalytikAgent.tsx`

**Features:**
- Input formulář pro zadání URLs
- Nastavení hloubky analýzy (basic, detailed, comprehensive)
- Výběr zařízení pro screenshoty
- Zobrazení výsledků v přehledném UI
- Historie analýz
- Export do JSON
- Kopírování dat do schránky

### 3. TypeScript Typy
**Umístění:** `src/types/analytik-agent.ts`

**Hlavní typy:**
- `BusinessAnalysis` - struktura dat o firmě
- `Screenshot` - informace o screenshotu
- `AnalysisRequest` - request pro edge funkci
- `AnalysisOutput` - výstup analýzy
- `AnalysisHistoryRecord` - záznam v historii

### 4. Databázové Tabulky

#### `business_analyses`
Ukládá kompletní business analýzy.

**Sloupce:**
- `id` (UUID, PK)
- `user_id` (UUID, FK)
- `business_name` (TEXT)
- `industry` (TEXT)
- `location` (TEXT)
- `analysis_data` (JSONB) - kompletní strukturovaná data
- `source_urls` (TEXT[])
- `screenshot_count` (INTEGER)
- `analysis_metadata` (JSONB)
- `created_at`, `updated_at` (TIMESTAMPTZ)

#### `business_screenshots`
Ukládá screenshoty webových stránek.

**Sloupce:**
- `id` (UUID, PK)
- `analysis_id` (UUID, FK)
- `url` (TEXT)
- `page_type` (TEXT) - landing, about, services, contact, other
- `device_type` (TEXT) - desktop, mobile, tablet
- `storage_url` (TEXT)
- `width`, `height` (INTEGER)
- `created_at` (TIMESTAMPTZ)

## Použití

### 1. Přidání agenta do databáze
Agent byl automaticky přidán do tabulky `agents` s:
- **Slug:** `analytik`
- **Kategorie:** Analýza & Research
- **ROI:** 450%
- **Úspora času:** 15 hodin/měsíc
- **Úspora peněz:** 8000 Kč/měsíc

### 2. Přístup k agentovi
Uživatelé mohou přistupovat k agentovi přes:
```
/dashboard/agent/analytik
```

### 3. Kredity
- **Základní analýza:** 10 kreditů × 1.0 = 10 kreditů
- **Detailní analýza:** 10 kreditů × 1.5 = 15 kreditů
- **Komplexní analýza:** 10 kreditů × 2.0 = 20 kreditů
- **Screenshoty:** +2 kredity za každý screenshot (zařízení × URL)

**Příklad:** Detailní analýza 2 URLs s desktop + mobil screenshoty
= 15 + (2 × 2 × 2) = 15 + 8 = **23 kreditů**

## Konfigurace

### Environment Variables
Edge funkce vyžaduje:
- `ANTHROPIC_API_KEY` - pro AI analýzu
- `SCREENSHOTONE_API_KEY` - pro vytváření screenshotů (volitelné)
- `SUPABASE_URL` - automaticky dostupné
- `SUPABASE_SERVICE_ROLE_KEY` - automaticky dostupné

### ScreenshotOne API
Pro produkční použití doporučuji nastavit ScreenshotOne API klíč:
1. Registrace na https://screenshotone.com
2. Získání API klíče
3. Nastavení v Supabase Edge Function secrets

**Alternativy:**
- ApiFlash (https://apiflash.com)
- Puppeteer v Docker containeru
- Playwright API

## Integrace

Agent je integrován do:
1. ✅ `ConfigureAgentPage.tsx` - routing podle slug
2. ✅ Databáze `agents` - záznam agenta
3. ✅ Supabase Edge Functions - deployed
4. ✅ TypeScript typy - aktualizovány

## Další vylepšení

Možná budoucí rozšíření:
- [ ] Analýza konkurence (porovnání více firem)
- [ ] Export do PDF reportu
- [ ] Automatické sledování změn na webu
- [ ] Integrace s CRM systémy
- [ ] Analýza SEO metrik
- [ ] Sentiment analýza recenzí
- [ ] Monitoring sociálních sítí
- [ ] Automatické generování obchodních nabídek

## Testování

Pro otestování agenta:
1. Přihlaste se do aplikace
2. Přejděte na `/dashboard/agent/analytik`
3. Zadejte URL firmy (např. https://abmetalrecycling.cz)
4. Vyberte nastavení analýzy
5. Klikněte na "Spustit analýzu"

## Troubleshooting

### Screenshots se nevytvářejí
- Zkontrolujte, zda je nastaven `SCREENSHOTONE_API_KEY`
- Pokud není, screenshoty budou přeskočeny (analýza bude fungovat)

### AI analýza selhává
- Zkontrolujte `ANTHROPIC_API_KEY`
- Ověřte, že máte dostatek kreditů v Anthropic účtu

### Databázové chyby
- Ověřte, že tabulky byly vytvořeny: `business_analyses`, `business_screenshots`
- Zkontrolujte RLS policies
