# Zabezpečení MAI.cz

## Přehled bezpečnostních opatření

### 1. Autentizace a autorizace

#### Email & Password
- **Minimální délka hesla**: 8 znaků
- **Požadavky na heslo**:
  - Alespoň jedno velké písmeno (A-Z)
  - Alespoň jedno malé písmeno (a-z)
  - Alespoň jedna číslice (0-9)
  - Kontrola proti seznamu slabých hesel
- **Email verification**: Povolena pro nové registrace
- **Rate limiting**: 
  - Přihlášení: max 5 pokusů za 5 minut
  - Registrace: max 3 pokusy za 5 minut

#### OAuth
- **Google OAuth**: Implementován bezpečný OAuth flow
- **Redirect URL**: Kontrolovaný redirect pouze na povolené domény

#### Session Management
- **JWT expiry**: 1 hodina
- **Refresh token rotation**: Povolen
- **Reautentizace**: Požadována pro změny hesla

### 2. Input validace a sanitizace

#### Email validace
- Kontrola formátu emailu
- Ochrana proti podezřelým vzorům
- Omezení délky emailu (max 254 znaků)

#### Input sanitizace
- Odstranění potenciálně nebezpečných znaků (`<>"'`)
- Trimování whitespace
- Omezení délky vstupu

### 3. Rate limiting

#### Klientská strana
- Sledování pokusů podle IP/email
- Automatické resetování po časovém okně
- Uživatelsky přívětivé zprávy o omezeních

### 4. XSS ochrana
- Sanitizace všech uživatelských vstupů
- Escape speciálních znaků v outputu
- Content Security Policy headers (doporučeno pro produkci)

### 5. Database Security

#### Row Level Security (RLS)
- Implementovány RLS politiky
- Testování RLS politik v testech
- Kontrola oprávnění na úrovni databáze

#### Supabase konfigurace
- Povolena double confirmation pro změny
- Bezpečné redirect URLs
- Zabezpečené API endpoints

### 6. Error handling
- Bezpečné error zprávy bez citlivých informací
- Logování chyb pro monitoring
- Uživatelsky přívětivé chybové hlášky

### 7. Bezpečnostní kontakt
- `security.txt` soubor v `.well-known/`
- Jasný proces pro hlášení zranitelností
- Kontaktní informace pro bezpečnostní týmy

## Doporučení pro produkci

### 1. HTTPS
- Vždy používejte HTTPS v produkci
- Implementujte HSTS headers

### 2. Content Security Policy
```javascript
// Doporučená CSP hlavička
"Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:;"
```

### 3. Server-side rate limiting
- Implementujte rate limiting na úrovni serveru/proxy
- Použijte Redis nebo podobné pro distribuované rate limiting

### 4. Monitoring
- Sledujte podezřelé aktivity
- Implementujte alerting pro bezpečnostní incidenty
- Logujte všechny autentizační pokusy

### 5. Regular security audits
- Pravidelně aktualizujte dependencies
- Proveďte penetrační testování
- Kontrolujte Supabase security settings

## Incident Response

V případě bezpečnostního incidentu:

1. **Okamžitě**: Kontaktujte security@mai.cz
2. **Dokumentujte**: Zaznamenejte všechny detaily incidentu
3. **Analyzujte**: Určete rozsah a dopad
4. **Komunikujte**: Informujte dotčené uživatele
5. **Napravte**: Implementujte opravy a vylepšení

### 8. Advanced Dashboard Security (December 2024)

#### File Upload Security
- **Comprehensive validation**: Whitelist povolených typů, file signature checks
- **Malware protection**: Základní detekce podezřelých souborů  
- **Path security**: Directory traversal protection, user isolation
- **Size limits**: 10MB na soubor, 100 souborů na uživatele
- **Rate limiting**: 10 uploads za 10 minut

#### Content Moderation & Community Security
- **Advanced spam detection**: Pattern recognition, keyword filtering
- **Content analysis**: AI-based quality scoring, inappropriate content detection
- **XSS prevention**: HTML/JS sanitization v user generated content
- **Community rate limits**: 10 příspěvků za hodinu
- **URL validation**: SSRF protection, blocked suspicious domains

#### URL Processing Security
- **SSRF protection**: Private IP blocking, port restrictions, protocol validation
- **Safe scraping**: Size limits (5MB), timeout protection (10s)
- **Content validation**: HTML-only processing, safe metadata parsing
- **Rate limiting**: 20 URL requests za hodinu

#### Payment Security Enhancements
- **Enhanced Stripe validation**: Origin checking, strict input validation
- **Transaction security**: Rate limiting (5 attempts/5min), webhook verification
- **Audit logging**: Complete transaction tracking with security metadata

#### Comprehensive Rate Limiting Matrix
```
Action                    | Limit           | Window
--------------------------|-----------------|--------
Login attempts           | 5 attempts      | 5 min
Registration             | 3 attempts      | 5 min  
File uploads             | 10 files        | 10 min
Community posts          | 10 posts        | 1 hour
URL processing           | 20 URLs         | 1 hour
Text saving              | 20 texts        | 1 hour
Stripe checkout          | 5 attempts      | 5 min
```

#### Security Monitoring & Logging
- **Enhanced activity logging**: Security checks v každé operaci
- **Suspicious behavior detection**: Pattern recognition pro bot detection
- **Real-time moderation scoring**: AI confidence ratings
- **Comprehensive audit trails**: File upload, content creation, payment events

## Enhanced Security Checklist

### ✅ Dashboard Security Implemented
- [x] **File Upload**: Comprehensive validation, malware detection, path security
- [x] **Community Moderation**: Spam detection, content analysis, XSS protection  
- [x] **URL Security**: SSRF protection, safe scraping, content validation
- [x] **Payment Security**: Enhanced Stripe validation, transaction monitoring
- [x] **Rate Limiting**: Comprehensive limits across all user actions
- [x] **Content Sanitization**: XSS prevention, input validation, output encoding
- [x] **Activity Monitoring**: Security event logging, suspicious behavior detection

### 🔍 Continuous Security Monitoring
- Real-time moderation scoring
- Automated threat detection
- Progressive penalty system
- Security event correlation

## Aktualizace

Tento dokument byl naposledy aktualizován: 2024-12-19

**Major Security Enhancement (Dashboard)**: Implementovány pokročilé bezpečnostní opatření pro file upload, content moderation, URL processing a payment security.

Pro nejnovější bezpečnostní aktualizace sledujte naše changelog nebo kontaktujte vývojový tým. 