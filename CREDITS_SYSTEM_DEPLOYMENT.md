# 🪙 Nasazení kreditového systému - Mai.cz

## 📋 Přehled systému

Univerzální kreditový systém pro mai.cz platformu umožňuje:
- **Měsíční kredity**: Podle předplatného (50-10000 kreditů)
- **Pay-per-use model**: 3-12 kreditů za AI funkci
- **Měsíční reset**: Kredity se obnovují každý měsíc
- **Admin správa**: Manuální přidávání kreditů

## 🔧 Kroky nasazení

### 1. Databázová struktura

Spustit SQL script v Supabase:

```sql
-- Spustit obsah souboru create_user_credits_table.sql
```

### 2. Edge funkce

Nasadit manage-credits funkci do Supabase:

```bash
# V adresáři supabase/functions/manage-credits/
supabase functions deploy manage-credits
```

Nebo vytvořit novou funkci v Supabase UI s obsahem ze souboru:
`supabase/functions/manage-credits/index.ts`

### 3. Environment variables

V Supabase Function potřebné env variables:
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

### 4. Frontend nasazení

Všechny frontend komponenty jsou již připravené:
- ✅ `useCredits` hook
- ✅ `CreditsBalance` komponenta
- ✅ `InsufficientCreditsModal`
- ✅ `CreditsManagement` admin panel
- ✅ Integrace do `QuickFunctionSlidePanel`
- ✅ Navbar s kreditami
- ✅ Dashboard SubscriptionPage

## 🎯 Jak systém funguje

### Nový uživatel
1. Při prvním načtení `useCredits` hook
2. Automaticky se vytvoří záznam s kredity podle plánu (50 pro free)
3. Zobrazí se zůstatek v navbar

### Použití AI funkce
1. Před spuštěním: kontrola `hasCredits(requiredAmount)` + měsíční limit
2. Při nedostatku: zobrazí se `InsufficientCreditsModal`
3. Po úspěchu: automatické odečtení pomocí `deductCredits()`

### Měsíční systém
- **Free plán**: 50 kreditů měsíčně
- **Starter plán**: 500 kreditů měsíčně
- **Pro plán**: 2000 kreditů měsíčně
- **Business plán**: 10000 kreditů měsíčně
- Kredity se resetují každý měsíc na 1. den

### Admin správa
- **Dashboard** → **Kredits** tab
- Statistiky celkového systému
- Manuální přidávání kreditů uživatelům
- Přehled všech kreditových zůstatků

## 💰 Cenový model

### Měsíční limity podle plánů
| Plán | Kredity/měsíc | Cena |
|------|---------------|------|
| **Free** | 50 | 0 Kč |
| **Starter** | 500 | 490 Kč |
| **Pro** | 2000 | 1490 Kč |
| **Business** | 10000 | 4990 Kč |

### Ceny funkcí
| Typ funkce | Kredity | Hodnota |
|------------|---------|---------|
| Email odpověď | 3 | 0.3 Kč |
| LinkedIn post | 4 | 0.4 Kč |
| AI odhad cen | 8 | 0.8 Kč |
| AI Chatbot | 12 | 1.2 Kč |
| **Výchozí** | 5 | 0.5 Kč |

## 🔒 Bezpečnost

- **RLS politiky** na user_credits tabulku
- **Admin role check** pro přidávání kreditů
- **Autentifikace** požadována pro všechny operace
- **Atomické transakce** pro konzistenci

## 🚀 Testování

### Místní testování
1. Spustit `npm run dev`
2. Přihlásit se jako uživatel
3. Otevřít rychlou funkci
4. Zkontrolovat zobrazení ceny v kreditech
5. Zkusit spuštění funkce

### Fallback režim
Pokud edge funkce není dostupná, systém automaticky použije:
- **Přímé DB operace** místo edge funkce
- **Console warnings** pro debugging
- **Fallback úspěch** s lokální aktualizací stavu

## 📊 Monitoring

### Log události
- Vytvoření počátečních kreditů: `console.log`
- Edge funkce nedostupné: `console.warn`
- Chyby v operacích: `console.error`

### Admin panel
- Celkový počet uživatelů
- Uživatelé s aktivními kredity
- Celkové kredity v systému
- Historie transakcí (v budoucnu)

## 🔄 Upgrade path

Pro rozšíření systému:
1. **Kreditové balíčky**: Přidat platby za kredity
2. **Transaction history**: Tabulka `credit_transactions`
3. **Více AI modelů**: Dynamické ceny podle spotřeby
4. **Referral bonusy**: Kredity za pozvání uživatelů

## 🆘 Troubleshooting

### Uživatel nevidí kredity
1. Zkontrolovat `user_credits` tabulku v DB
2. Zkontrolovat RLS politiky
3. Zkontrolovat auth token v Network tab

### Edge funkce nefunguje
1. Zkontrolovat deployment v Supabase
2. Zkontrolovat environment variables
3. Systém automaticky použije fallback

### Admin nemůže přidat kredity
1. Zkontrolovat `user_roles` tabulku
2. Ověřit `role = 'admin'`
3. Zkontrolovat auth token

---

✅ **Systém je připraven k nasazení!** 