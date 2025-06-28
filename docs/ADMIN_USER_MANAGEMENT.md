# Správa uživatelů (Admin) - Aktualizovaná dokumentace

---

## 📊 Aktuální statistiky projektu (2024)

- **Počet řádků kódu (bez knihoven):** 76 793
- **Celkový počet souborů:** 400+
- **Počet TypeScript/JavaScript souborů:** 306
- **Počet React komponent (.tsx):** 180+
- **Počet Edge Functions:** 32
- **Počet Markdown dokumentů (.md):** 8
- **Počet JSON souborů:** 15+
- **Počet CSS souborů:** 1

---

# 🚀 Edge Functions - Kompletní přehled

## Kategorizace Edge Functions

### 🎯 Quick Functions (18 funkcí)
Rychlé AI nástroje pro různé úkoly:

1. **quick-function-email** - Generování emailových odpovědí
2. **quick-function-sms-message** - Tvorba SMS zpráv
3. **quick-function-linkedin-post** - LinkedIn příspěvky
4. **quick-function-facebook** - Facebook obsah
5. **quick-function-instagram** - Instagram posty
6. **quick-function-twitter** - Twitter/X tweety
7. **quick-function-tiktok** - TikTok obsah
8. **quick-function-youtube** - YouTube popisy
9. **quick-function-blog** - Blog články
10. **quick-function-newsletter** - Newsletter obsah
11. **quick-function-content-ideas** - Nápady na obsah
12. **quick-function-ads** - Reklamní texty
13. **quick-function-product** - Produktové popisy
14. **quick-function-logo-generator** - Generování log
15. **quick-function-presentation-maker** - Prezentace
16. **quick-function-language-translation** - Překlady
17. **quick-function-audio-transcription** - Audio transkripce
18. **quick-function-video-transcription** - Video transkripce

### 🛒 Marketplace & E-commerce (3 funkce)
1. **marketplace-agent** - Hlavní marketplace AI agent
2. **marketplace-ad-generator** - Generování inzerátů
3. **quick-function-ad-image-generator** - Generování obrázků pro reklamy

### 🤖 AI & Automation (3 funkce)
1. **chatbot-rag** - RAG chatbot s vektorovou databází
2. **automation-calculator** - Kalkulátor automatizačních rizik
3. **analyze-brand-image** - Analýza značky z obrázků

### 👤 User Management (3 funkce)
1. **admin-users** - Správa uživatelů
2. **verify-subscription** - Ověřování předplatného
3. **create-subscription-checkout** - Vytváření plateb

### 🔧 Utility Functions (5 funkcí)
1. **url-fetcher** - Stahování URL obsahu
2. **scrape-article** - Škrábání článků
3. **send-team-invitation** - Týmové pozvánky
4. **generate-brand-profile** - Generování brand profilů
5. **analyze-brand-image-new** - Nová verze brand analýzy

---

# 🎨 Vizualizace algoritmů klíčových Edge Functions

## 1. Quick Function Email - Algoritmus

```mermaid
graph TD
    A["🌐 Request"] --> B{"CORS Check"}
    B -->|OPTIONS| C["Return CORS Headers"]
    B -->|POST| D["Parse Request Data"]
    D --> E["Extract: original_email, response_tone, key_points"]
    E --> F["Validate Input"]
    F -->|Missing Email| G["Return 400 Error"]
    F -->|Valid| H["Map Response Tone"]
    H --> I["Build AI Prompt"]
    I --> J["📡 OpenRouter API Call"]
    J --> K["🤖 GPT-4o-mini Model"]
    K --> L["AI Email Response"]
    L --> M["Format & Clean Response"]
    M --> N["📧 Return Email Response"]
    
    style A fill:#e1f5fe
    style N fill:#c8e6c9
    style G fill:#ffcdd2
```

**Klíčové vlastnosti:**
- Model: GPT-4o-mini
- Podporuje 5 tónů: professional, friendly, formal, brief, detailed
- Automatické CORS handling
- Error handling s fallback odpověďmi

## 2. Chatbot RAG - Algoritmus

```mermaid
graph TD
    A["🌐 Request"] --> B{"CORS Check"}
    B -->|POST| C["Parse: message, conversation_id, knowledge_base"]
    C --> D["🔍 Vector Search in Knowledge Base"]
    D --> E["📚 Load Conversation History"]
    E --> F["🧠 Build Context from Documents"]
    F --> G["📝 Create System Prompt"]
    G --> H["📡 OpenRouter API Call"]
    H --> I["🤖 Gemini 2.0 Flash Model"]
    I --> J["🎯 AI Response Generation"]
    J --> K["💾 Save to Conversation History"]
    K --> L["📋 Format with Sources"]
    L --> M["✅ Return RAG Response"]
    
    D --> D1["supabase.rpc('search_knowledge_base')"]
    D1 --> D2["Match Threshold: 0.7"]
    D2 --> D3["Top 5 Similar Documents"]
    
    style A fill:#e1f5fe
    style M fill:#c8e6c9
    style D fill:#fff3e0
    style I fill:#f3e5f5
```

**Klíčové vlastnosti:**
- Vektorové vyhledávání s embeddings
- Model: Google Gemini 2.0 Flash
- Konverzační historie (posledních 5 zpráv)
- Automatické citování zdrojů
- Match threshold: 0.7

## 3. Automation Calculator - Algoritmus

```mermaid
graph TD
    A["🌐 Request"] --> B["Parse: jobDescription"]
    B --> C["🤖 AI Analysis Request"]
    C --> D["📝 Detailed Prompt Construction"]
    D --> E["📡 OpenRouter API Call"]
    E --> F["🤖 Gemini 2.5 Flash Model"]
    F --> G["📊 JSON Response Extraction"]
    G --> H["🔧 Data Validation & Normalization"]
    H --> I["📈 Risk Score Calculation"]
    I --> J["✅ Return Analysis Results"]
    
    G --> G1["Extract: f_tech, h_human, p_physical"]
    G1 --> G2["Parse: work_type, tasks, summary"]
    
    H --> H1["Normalize values (0-1 range)"]
    H1 --> H2["Validate task arrays"]
    H2 --> H3["Clean & format data"]
    
    I --> I1["Base Score = f_tech × 60"]
    I1 --> I2["+ (1-h_human) × 25"]
    I2 --> I3["± Physical/Knowledge modifier"]
    I3 --> I4["Final: 5-95% range"]
    
    style A fill:#e1f5fe
    style J fill:#c8e6c9
    style F fill:#f3e5f5
    style I fill:#fff3e0
```

**Klíčové vlastnosti:**
- Model: Google Gemini 2.5 Flash Preview
- Složitý algoritmus pro výpočet rizika automatizace
- JSON extraction s fallback mechanismem
- Škála rizika: 5-95%

## 4. Marketplace Agent - Komplexní algoritmus

```mermaid
graph TD
    A["🌐 Request"] --> B{"Action Type"}
    B -->|Upload| C["📸 Image Upload Flow"]
    B -->|Analysis| D["🔍 Analysis Flow"]
    B -->|URL| E["🌐 URL Analysis Flow"]
    B -->|Generate| F["📝 Ad Generation Flow"]
    
    C --> C1["🗜️ Image Optimization"]
    C1 --> C2["☁️ Upload to Supabase Storage"]
    C2 --> C3["💾 Save to Database"]
    C3 --> C4["✅ Return Upload Result"]
    
    D --> D1["📚 Load Images from Database"]
    D1 --> D2["🤖 AI Vision Analysis"]
    D2 --> D3["🏷️ Extract Product Data"]
    D3 --> D4["💡 Platform Recommendations"]
    D4 --> D5["💾 Save Analysis Results"]
    D5 --> D6["✅ Return Analysis Data"]
    
    E --> E1["🌐 Fetch URL Content"]
    E1 --> E2["🔍 Parse Product Info"]
    E2 --> E3["🤖 AI Analysis"]
    E3 --> D4
    
    F --> F1["📊 Load Analysis Data"]
    F1 --> F2["🎯 Platform-Specific Generation"]
    F2 --> F3["🤖 AI Ad Content Creation"]
    F3 --> F4["✅ Return Generated Ads"]
    
    style A fill:#e1f5fe
    style C4 fill:#c8e6c9
    style D6 fill:#c8e6c9
    style F4 fill:#c8e6c9
```

**Klíčové vlastnosti:**
- Multi-modal AI (text + vision)
- 4 různé flow podle typu akce
- Image optimization (max 500KB)
- Databáze českých marketplace platforem
- Platform-specific doporučení

---

# 🔧 Technické detaily Edge Functions

## Společné vzory všech funkcí

### 1. CORS Handling
```typescript
if (req.method === 'OPTIONS') {
  return new Response('ok', { headers: corsHeaders });
}
```

### 2. Error Handling Pattern
```typescript
try {
  // Function logic
} catch (error) {
  console.error('Function error:', error);
  return new Response(
    JSON.stringify({ error: 'Internal server error' }),
    { status: 500, headers: corsHeaders }
  );
}
```

### 3. API Key Management
- OpenRouter API Key pro AI modely
- Supabase Service Role Key pro databázi
- Environment variables přes Deno.env

### 4. Model Selection Strategy
- **GPT-4o-mini**: Rychlé, jednoduché úkoly (email, SMS)
- **Gemini 2.0 Flash**: Složitější analýzy, RAG
- **Gemini 2.5 Flash Preview**: Nejnovější features
- **Claude 3.5 Sonnet**: Alternativa pro specifické úkoly

## Performance metriky

### Průměrné časy odezvy:
- **Quick Functions**: 2-5 sekund
- **Simple Analysis**: 5-10 sekund
- **Complex Analysis**: 10-30 sekund
- **Image Processing**: 15-45 sekund

### Resource utilization:
- **Memory**: 128-512MB per function
- **CPU**: Low to medium intensity
- **Network**: Optimalizováno pro AI API calls

---

# 👥 Správa uživatelů - Příručka pro administrátory

## Přehled

Správa uživatelů poskytuje administrátorům nástroje pro efektivní správu uživatelské základny platformy Mai.cz. Nově byly přidány funkcionality pro blokování uživatelů a zasílání zpráv.

## Nové funkcionality

### 1. Blokování uživatelů

#### Jak blokovat uživatele:
1. Přejděte do **Administrace > Správa uživatelů**
2. Najděte uživatele v seznamu
3. Klikněte na ikonu **⋮** (tři tečky) vedle jména uživatele
4. Vyberte **"Zablokovat uživatele"**
5. Potvrďte akci v dialogovém okně

#### Jak odblokovat uživatele:
1. U zablokovaného uživatele (označen červenou tečkou a značkou "Zablokován")
2. Klikněte na ikonu **⋮** (tři tečky)
3. Vyberte **"Odblokovat uživatele"**
4. Potvrďte akci v dialogovém okně

#### Co se stane při blokování:
- ✅ **Okamžitě implementováno**: Uživatel je označen jako zablokován v databázi
- ✅ **Vizuální indikace**: V seznamu je označen červenou tečkou a nápisem "Blokován"
- ✅ **Přístup do aplikace**: Uživatel je automaticky odhlášen a nebude se moci přihlásit

### 2. Zasílání zpráv uživatelům

#### Jak poslat zprávu uživateli:
1. V seznamu uživatelů klikněte na ikonu **⋮** (tři tečky)
2. Vyberte **"Poslat zprávu"**
3. Napište zprávu v textovém poli
4. Klikněte na **"Odeslat zprávu"**

#### Jak uživatel uvidí zprávu:
- Zpráva se zobrazí v dashboardu uživatele v sekci **"Zprávy od administrace"**
- Nepřečtené zprávy jsou označeny modrou tečkou a speciálním pozadím
- Uživatel dostane notifikaci o nové zprávě
- Uživatel může zprávu přečíst, označit jako přečtenou nebo smazat

## Technická implementace

### Databázová struktura

**Nové sloupce v tabulce `user_roles`:**
```sql
ALTER TABLE user_roles ADD COLUMN is_blocked BOOLEAN DEFAULT FALSE;
```

**Nová tabulka pro zprávy:**
```sql
CREATE TABLE admin_user_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sender_admin_id UUID NOT NULL REFERENCES auth.users(id),
  recipient_user_id UUID NOT NULL REFERENCES auth.users(id),
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
```

### Bezpečnostní pravidla

- **RLS (Row Level Security)** je povoleno na všech tabulkách
- Pouze administrátoři mohou blokovat/odblokovat uživatele
- Pouze administrátoři mohou zasílat zprávy uživatelům
- Uživatelé mohou číst pouze své vlastní zprávy

## Současný stav implementace

### ✅ Dokončeno:
- [x] Rozšíření UserManagement komponenty o nové funkce
- [x] Přidání dialogů pro blokování a zasílání zpráv
- [x] Vytvoření UserMessagesWidget pro dashboard uživatelů
- [x] Integrace do OverviewPage
- [x] Vizuální indikace blokovaných uživatelů
- [x] Real-time notifikace pro nové zprávy
- [x] **Databázová migrace** (sloupec `is_blocked` a tabulka `admin_user_messages`)
- [x] **Kontrola blokování při přihlášení** v `useAuth` hooku
- [x] **Automatické odhlášení zablokovaných uživatelů**
- [x] **RLS bezpečnostní politiky** pro správu přístupu
- [x] **Testování funkcionalit** - ověřeno v produkční databázi
- [x] **32 Edge Functions** implementováno a nasazeno
- [x] **Kompletní AI integrace** s OpenRouter
- [x] **Marketplace agent** s pokročilou analýzou

### 🎉 **PLNĚ FUNKČNÍ SYSTÉM**
Všechny funkcionality jsou implementované a otestované!

## Použití

### Pro administrátory:
1. **Monitoring uživatelů**: Sledujte aktivitu a identifikujte problematické uživatele
2. **Komunikace**: Posílejte důležité zprávy nebo upozornění uživatelům
3. **Moderace**: Blokujte uživatele při porušení podmínek použití
4. **Edge Functions**: Monitorujte výkon a logy jednotlivých funkcí

### Doporučené postupy:
- Před blokováním uživatele nejprve pošlete varování zprávu
- Dokumentujte důvody blokování (do systému nebo externě)
- Pravidelně kontrolujte zprávy a odpovídejte na dotazy uživatelů
- Používejte blokování uvážlivě - pouze při závažných porušeních
- Monitorujte performance Edge Functions v Supabase dashboard

## Edge Functions Monitoring

### Klíčové metriky k sledování:
1. **Response time** - rychlost odezvy funkcí
2. **Error rate** - procento chybových odpovědí
3. **Usage patterns** - nejvíce používané funkce
4. **API quota** - spotřeba OpenRouter API
5. **Storage usage** - velikost nahraných obrázků

### Troubleshooting běžných problémů:
1. **Timeout errors**: Zvýšit timeout limity
2. **API rate limits**: Implementovat rate limiting
3. **Memory issues**: Optimalizovat image processing
4. **JSON parsing errors**: Zlepšit error handling

## Další kroky

1. **Rozšíření notifikačního systému** pro lepší komunikaci
2. **Přidání kategorií zpráv** (info, varování, důležité)
3. **Hromadné akce** pro správu více uživatelů najednou
4. **Audit log** pro sledování admin akcí
5. **A/B testing** pro nové Edge Functions
6. **Performance optimalizace** pro rychlejší odezvy
7. **Caching layer** pro často používané funkce

## Podpora

V případě problémů nebo otázek kontaktujte vývojový tým nebo vytvořte issue v projektu. 