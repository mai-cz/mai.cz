# Správa uživatelů (Admin)

---

## 📊 Statistiky projektu

- **Počet řádků kódu (bez knihoven):** 68 656
- **Celkový počet souborů:** 308
- **Počet TypeScript souborů (.ts):** 57
- **Počet React komponent (.tsx):** 218
- **Počet Markdown dokumentů (.md):** 6
- **Počet JSON souborů:** 2
- **Počet CSS souborů:** 1

---

# Správa uživatelů - Příručka pro administrátory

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

### 🎉 **PLNĚ FUNKČNÍ SYSTÉM**
Všechny funkcionality jsou implementované a otestované!

## Použití

### Pro administrátory:
1. **Monitoring uživatelů**: Sledujte aktivitu a identifikujte problematické uživatele
2. **Komunikace**: Posílejte důležité zprávy nebo upozornění uživatelům
3. **Moderace**: Blokujte uživatele při porušení podmínek použití

### Doporučené postupy:
- Před blokováním uživatele nejprve pošlete varování zprávu
- Dokumentujte důvody blokování (do systému nebo externě)
- Pravidelně kontrolujte zprávy a odpovídejte na dotazy uživatelů
- Používejte blokování uvážlivě - pouze při závažných porušeních

## Další kroky

1. **Implementace databázové migrace** pro plnou funkcionalität blokování
2. **Rozšíření notifikačního systému** pro lepší komunikaci
3. **Přidání kategorií zpráv** (info, varování, důležité)
4. **Hromadné akce** pro správu více uživatelů najednou
5. **Audit log** pro sledování admin akcí

## Podpora

V případě problémů nebo otázek kontaktujte vývojový tým nebo vytvořte issue v projektu. 