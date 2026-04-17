# AI Webař Image Generator

Edge function pro automatické generování profesionálních obrázků pomocí fal.ai Flux Pro v1.1.

## Funkce

- Generuje obrázky na míru podle business contextu
- Podporuje různé typy obrázků: hero, feature, about, gallery
- Automaticky detekuje industry a style z promptu
- Ukládá vygenerované obrázky do Supabase Storage
- Paralelní generování pro rychlost

## API

### Request

```typescript
POST /ai-agent-webare-image-generator

{
  "business_context": string,      // Text o firmě
  "industry": string,               // 'tech', 'restaurant', 'legal', etc.
  "style": string,                  // 'modern', 'professional', 'creative', 'luxury'
  "required_images": {
    "hero": number,                 // Počet hero obrázků (obvykle 1)
    "features": number,             // Počet feature obrázků (3-6)
    "about": number,                // Počet about obrázků (0-1)
    "gallery": number               // Počet gallery obrázků (0-8)
  },
  "generation_id": string,          // ID z webare_generations
  "user_id": string
}
```

### Response

```typescript
{
  "success": true,
  "images": [
    {
      "url": string,                // Public URL z Supabase Storage
      "type": "hero" | "feature" | "about" | "gallery",
      "aspect_ratio": "16:9" | "1:1" | "4:3",
      "prompt_used": string
    }
  ],
  "total_generated": number,
  "total_requested": number
}
```

## Použití

Volá se automaticky z `ai-agent-webare-generate` když chybí obrázky:

```typescript
const imageGenResponse = await supabase.functions.invoke('ai-agent-webare-image-generator', {
  body: {
    business_context: prompt,
    industry: 'tech',
    style: 'modern',
    required_images: {
      hero: 1,
      features: 3,
      about: 1,
      gallery: 0
    },
    generation_id: generation_id,
    user_id: user_id
  }
});
```

## Technologie

- **fal.ai Flux Pro v1.1** - AI model pro generování obrázků
- **Supabase Storage** (`public-images` bucket) - ukládání obrázků
- **Deno** - runtime pro Edge Functions

## Cost

- ~$0.05 per image
- Typický web (5 obrázků) = ~$0.25

## Environment Variables

- `FAL_API_KEY` - API klíč pro fal.ai (už nakonfigurovaný)
- `SUPABASE_URL` - URL Supabase projektu
- `SUPABASE_SERVICE_ROLE_KEY` - Service role key
