# Supabase Storage Struktura pro Brand Memory

## 🗂️ Nová organizace bucket-ů

### **brand-images** (nový)
```
brand-images/
├── {user_id}/
│   ├── {timestamp}_{original_filename}
│   ├── {timestamp}_{original_filename}
│   └── ...
├── {user_id_2}/
│   ├── {timestamp}_{original_filename}
│   └── ...
└── ...
```

### **brand-documents** (existující)
```
brand-documents/
├── {user_id}/
│   ├── {timestamp}_{original_filename}
│   └── ...
└── ...
```

## 🔧 Konfigurace bucket-ů

### brand-images
- **Veřejný přístup:** `false` (privátní)
- **Limit velikosti:** `10MB`
- **Povolené typy:** 
  - `image/jpeg`
  - `image/png` 
  - `image/gif`
  - `image/webp`
  - `image/svg+xml`

### RLS Policies
Automatic Row Level Security zajišťuje, že:
- Uživatelé vidí pouze své soubory
- Složky jsou organizované podle `user_id`
- Zabezpečený přístup přes signed URLs

## 📡 API Endpointy

### Nahrání obrázku
```typescript
const fileName = `${user.id}/${Date.now()}_${file.name}`;
const { data, error } = await supabase.storage
  .from('brand-images')
  .upload(fileName, file);
```

### Získání signed URL
```typescript
const { data, error } = await supabase.storage
  .from('brand-images') 
  .createSignedUrl(filePath, 3600); // 1 hodina
```

## 🤖 Edge Functions

### analyze-brand-image
- **Input:** `{ user_id, image_id, force_reanalysis }`
- **Security:** Ověřuje, že `image_id` začíná `{user_id}/`
- **Output:** AI analýza obrázku + update databáze

### generate-brand-profile  
- **Input:** `{ user_id, force_reanalysis }`
- **Process:** Konsoliduje všechny image analýzy do `images_analysis_results`
- **Output:** Kompletní brand profil

## 📊 Databázová struktura

### user_brand_contexts
```sql
uploaded_images JSONB[] -- Array objektů:
{
  "id": "brand-images/{user_id}/{timestamp}_{filename}",
  "name": "original_filename.jpg", 
  "file_path": "{user_id}/{timestamp}_{filename}",
  "file_size": 1234567,
  "file_type": "image/jpeg",
  "uploaded_at": "2025-06-25T14:00:00Z",
  "analyzed": true,
  "analysis_text": "AI analýza obrázku...",
  "analyzed_at": "2025-06-25T14:05:00Z"
}

images_analysis_results TEXT -- Konsolidovaná analýza všech obrázků
```

## 🔄 Workflow

1. **Upload** → Soubor se nahraje do `brand-images/{user_id}/`
2. **Auto-analýza** → Automaticky se zavolá `analyze-brand-image`
3. **Uložení** → Analýza se uloží do `uploaded_images[].analysis_text`
4. **Konsolidace** → Při `generate-brand-profile` se vytvoří `images_analysis_results`
5. **Display** → Frontend zobrazuje analýzu pomocí signed URLs

## 🛡️ Bezpečnost

- ✅ RLS policies - každý uživatel vidí jen své soubory
- ✅ Path validation - soubory musí být v `{user_id}/` složce
- ✅ Signed URLs - časově omezený přístup (1 hodina)
- ✅ MIME type validation - pouze povolené formáty obrázků
- ✅ Size limits - max 10MB na soubor

## 🚀 Výhody nové struktury

1. **Izolace uživatelů** - každý má vlastní složku
2. **Škálovatelnost** - jasná organizace při velkém počtu uživatelů  
3. **Debugging** - snadné nalezení souborů konkrétního uživatele
4. **Bezpečnost** - multiple layers zabezpečení
5. **Performance** - efektivní indexování a vyhledávání 