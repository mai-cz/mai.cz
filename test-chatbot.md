# Test RAG Chatbota s LLM - Návod

## ✅ Co je implementováno

### 🤖 **Dynamický LLM Chatbot**
- **Model:** Gemma 2 9B přes OpenRouter API
- **RAG systém:** Vyhledávání v nahraných dokumentech
- **Edge Function:** Supabase serverless funkce
- **Fallback:** Lokální generování při chybě LLM

### 📚 **RAG (Retrieval-Augmented Generation)**
- Inteligentní vyhledávání v znalostní bázi
- Extrakce klíčových slov z dotazů
- Skórování relevance dokumentů
- Zobrazení zdrojů v odpovědích

### 💾 **Ukládání konverzací**
- Automatické ukládání pro přihlášené uživatele
- Struktura zpráv v JSONB formátu
- RLS (Row Level Security) pro bezpečnost

## 🧪 Test scénáře

### 1. **Test bez OpenRouter klíče (aktuální stav)**
```bash
# Otevřete chat widget na webu
# Zkuste otázky:
- "Jak funguje MAI platforma?"
- "Co jsou AI agenti?"
- "Jak nahrát soubory?"
- "Kolik to stojí?"
```

**Očekávané chování:**
- Edge Function selže na OpenRouter API
- Aktivuje se fallback na lokální RAG
- Zobrazí se dokumenty ze znalostní báze
- RAG badge a zdroje se zobrazí u odpovědí

### 2. **Test s OpenRouter klíčem** 
```bash
# 1. Nastavte OPENROUTER_API_KEY v Supabase
# 2. Otevřete chat widget
# 3. Zkuste stejné otázky
```

**Očekávané chování:**
- LLM (Gemma) vygeneruje inteligentní odpovědi
- RAG poskytne kontext z dokumentů
- Odpovědi budou kreativnější a obsahově bohatší
- Zobrazí se zdroje informací

### 3. **Test ukládání konverzací**
```bash
# 1. Přihlaste se jako uživatel
# 2. Vedejte konverzaci s chatbotem
# 3. Zkontrolujte databázi
```

```sql
SELECT * FROM chat_conversations 
WHERE user_id = 'USER_ID' 
ORDER BY created_at DESC;
```

## 📊 **Aktuální stav znalostní báze**

V databázi máme **4 dokumenty:**
1. **diplom mama.pdf** - Uživatelský soubor
2. **Návod na používání MAI platformy** - Testovací dokument
3. **FAQ - Časté otázky** - Testovací dokument
4. **Technická dokumentace API** - Testovací dokument

## 🔧 **Nastavení OpenRouter (potřebné pro plnou funkcionalitet)**

1. **Získání API klíče:**
   - Jděte na https://openrouter.ai
   - Zaregistrujte se a vytvořte API klíč

2. **Nastavení v Supabase:**
   ```
   Project: mai.cz (rfqtmyzhzfibmtxuzgpl)
   Settings → Environment Variables
   Name: OPENROUTER_API_KEY
   Value: your_api_key_here
   ```

3. **Test Edge Function:**
   ```bash
   curl -X POST 'https://rfqtmyzhzfibmtxuzgpl.supabase.co/functions/v1/chatbot-rag' \
     -H 'Authorization: Bearer ANON_KEY' \
     -H 'Content-Type: application/json' \
     -d '{"message": "Jak funguje MAI platforma?"}'
   ```

## 🎯 **Funkčnosti k otestování**

### ✅ **Hotové:**
- [x] RAG vyhledávání v nahraných dokumentech
- [x] LLM integrace s OpenRouter (Gemma 2 9B)
- [x] Supabase Edge Function
- [x] Fallback na lokální generování
- [x] UI komponenty s RAG indikátory
- [x] Zobrazení zdrojů informací
- [x] Ukládání konverzací
- [x] Copy to clipboard u zpráv

### 📝 **Pro budoucí vylepšení:**
- [ ] PDF text extraction pro lepší RAG
- [ ] Semantic search místo keyword matching
- [ ] Embedding vectors pro podobnost dokumentů
- [ ] Streaming responses pro real-time typing
- [ ] Conversation memory pro kontextové odpovědi

## 🚀 **Jak spustit test**

1. **Spusťte aplikaci:**
   ```bash
   npm run dev
   ```

2. **Otevřete chat widget** (pravý dolní roh)

3. **Vyzkoušejte otázky:**
   - Obecné dotazy o platformě
   - Specifické otázky k funkcím
   - Technické dotazy

4. **Sledujte:**
   - RAG badge u AI odpovědí
   - Seznam zdrojů pod odpověďmi
   - Fallback chování při chybách

Chatbot je nyní plně funkční s LLM + RAG architekturou! 🎉 