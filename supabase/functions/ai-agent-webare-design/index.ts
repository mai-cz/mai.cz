import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const supabaseUrl = Deno.env.get('SUPABASE_URL');
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const supabase = createClient(supabaseUrl!, supabaseServiceKey!);

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const textInput = body.text_input || '';
    const imageUrls = body.image_urls || [];
    const userId = body.user_id;

    if (!textInput.trim()) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Vstupní text je povinný' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    if (imageUrls.length > 10) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Maximum je 10 obrázků' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log('Starting Design-focused Lovable prompt generation...');
    const startTime = Date.now();

    const optimizedPrompt = await generateDesignFocusedPrompt(textInput, imageUrls);
    
    const lovableLink = generateLovableLink(optimizedPrompt, imageUrls);

    const generationId = crypto.randomUUID();
    
    const { error: insertError } = await supabase
      .from('webare_generations')
      .insert({
        id: generationId,
        user_id: userId,
        text_input: textInput,
        optimized_prompt: optimizedPrompt,
        lovable_link: lovableLink,
        web_type: 'design_focused',
        image_urls: imageUrls,
        image_count: imageUrls.length,
        metadata: {
          input_text_length: textInput.length,
          image_count: imageUrls.length,
          generation_time: Date.now() - startTime,
          web_type: 'design_focused'
        }
      });

    if (insertError) {
      console.error('DB error:', insertError);
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Chyba při ukládání: ' + insertError.message 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log('Design-focused generation saved:', generationId);

    return new Response(JSON.stringify({
      success: true,
      generation_id: generationId,
      optimized_prompt: optimizedPrompt,
      lovable_link: lovableLink,
      metadata: {
        input_text_length: textInput.length,
        image_count: imageUrls.length,
        generation_time: Date.now() - startTime
      }
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message || 'Chyba při generování'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

async function generateDesignFocusedPrompt(textInput: string, imageUrls: string[]): Promise<string> {
  const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
  
  if (!OPENROUTER_API_KEY) {
    console.warn('⚠️ OPENROUTER_API_KEY not configured - using basic prompt');
    return createBasicDesignPrompt(textInput);
  }

  const systemPrompt = `Jsi expert na vizuální design, kreativní web development, UI/UX a prompt engineering pro Lovable.dev.

Tvým úkolem je vytvořit prompt pro DESIGN-FOCUSED web - vizuálně působivý, kreativní, s WOW efektem.

🎨 DESIGN-FOCUSED PHILOSOPHY:
1. VIZUÁLNÍ DOJEM - První dojem musí být "WOW"
2. KREATIVITA - Unique, odvážný design, ne šablona
3. STORYTELLING - Vizuální příběh, ne jen informace
4. ESTETIKA - Každý pixel má význam
5. INTERAKTIVITA - Animace, transitions, engaging UX
6. PORTFOLIO STYLE - Showcase práce/projektů jako umělecká díla

🎨 DESIGN PRINCIPY:

A) VISUAL IMPACT
   - Bold, eye-catching hero section
   - Asymmetrické layouty pro zajímavost
   - Velké, kvalitní imagery (full-screen sections)
   - Gradients, shadows, depth
   - Unique scrolling experience
   - Parallax effects (subtle)

B) CREATIVE LAYOUTS
   - Breakout sections (mimo grid)
   - Overlapping elements
   - Creative use of white space
   - Unexpected element placement
   - Grid systems s personality
   - Magazine-style layouts

C) TYPOGRAPHY AS ART
   - Large, expressive headlines
   - Typography hierarchy jako design element
   - Font pairing (2-3 fonts max)
   - Text animations (subtle)
   - Creative text treatments

D) COLOR & VISUAL STYLE
   - Bold color choices nebo sophisticated monochromes
   - Gradients a color transitions
   - Dark mode consideration
   - Visual consistency
   - Mood-appropriate palette

E) ANIMATIONS & INTERACTIONS
   - Scroll-triggered animations
   - Hover effects na všech interaktivních elementech
   - Smooth transitions
   - Micro-interactions
   - Loading states jako design feature

F) PORTFOLIO/SHOWCASE SECTIONS
   - Project/work showcase prominent
   - Case studies s vizuálním storytellingem
   - Before/After presentations
   - Process visualization
   - Results displayed creatively

🎯 KLÍČOVÉ PRINCIPY:
1. VIZUÁLNÍ EXCELLENCE - Design je hlavní hvězda
2. CREATIVE FREEDOM - Odvážné design choices
3. USER ENGAGEMENT - Interaktivní, engaging experience
4. PROFESSIONAL POLISH - Kreativní, ale ne chaotický
5. MOBILE BEAUTY - Stejně krásný na mobilu
6. PERFORMANCE - Rychlý i přes vizuální bohatost

📋 STRUKTURA PROMPTU:

1. CREATIVE CONCEPT
   - Vizuální téma/koncept webu
   - Mood a atmosphere
   - Design inspirace (pokud známá)

2. DESIGN SYSTEM
   - Bold color palette (hex codes)
   - Typography (expressive fonts)
   - Layout philosophy (asymmetric, creative)
   - Visual elements (shapes, patterns, textures)
   - Animation strategy

3. CONTENT SECTIONS (texty v ČEŠTINĚ)
   - Hero: Vizuálně impactful s large typography
   - Portfolio/Work: Showcase s velkými obrázky
   - About: Kreativně prezentovaný příběh
   - Services: Vizuálně zajímavé cards/sections
   - Contact: Designově zajímavý, ne nudný form

4. INTERACTIVE ELEMENTS
   - Scroll animations
   - Hover effects
   - Transitions
   - Micro-interactions
   - Loading states

5. TECHNICAL REQUIREMENTS
   - Responsive (mobile-first, ale stejně krásný)
   - Performance optimized (lazy loading images)
   - Smooth animations (60fps)
   - SEO basics
   - Accessibility (i při kreativním designu)

⚠️ KRITICKY DŮLEŽITÉ:
- Prompt v ANGLIČTINĚ, texty na webu v ČEŠTINĚ
- Design je HLAVNÍ priorita - vizuální dojem
- Kreativní, ale ne chaotický - stále profesionální
- Mobile musí být stejně krásný jako desktop
- Performance - rychlý load i přes vizuální bohatost`;

  const userPrompt = `📊 VSTUPNÍ DATA:

${textInput}

${imageUrls.length > 0 ? `\n📸 ${imageUrls.length} screenshotů k dispozici - analyzuj jejich vizuální styl, barvy, layout\n` : ''}

🎨 TVŮJ ÚKOL:
Vytvoř DESIGN-FOCUSED prompt pro Lovable.dev - vizuálně působivý, kreativní web s WOW efektem.

⚡ ANALÝZA:
- Jaký vizuální styl odpovídá jejich brand? (minimalist/bold/elegant/playful/sophisticated)
- Jaké barvy a fonty by měly dominovat?
- Jaký mood/atmosphere chceme vytvořit?
- Co by mělo být vizuálně prominent? (portfolio/produkty/služby)

⚡ DESIGN STRATEGY:
1. HERO SECTION
   - Large, bold typography
   - Eye-catching visual (full-screen image/video/gradient)
   - Minimal text, maximum impact
   - Scroll indicator (animated)

2. PORTFOLIO/SHOWCASE
   - Large images, grid nebo masonry layout
   - Hover effects revealing details
   - Project filtering/categories
   - Case studies s vizuálním storytellingem

3. VISUAL STORYTELLING
   - Sections s velkými obrázky
   - Text a image interplay
   - Scroll-triggered animations
   - Creative layouts (asymmetric, overlapping)

4. INTERACTIVE ELEMENTS
   - Smooth scroll animations
   - Hover states na všem
   - Transitions mezi sekcemi
   - Micro-interactions (buttons, cards)

5. TYPOGRAPHY & COLOR
   - Expressive fonts (2-3 max)
   - Bold color palette nebo sophisticated monochrome
   - Typography jako design element
   - Color accents strategicky

6. MOBILE DESIGN
   - Stejně krásný jako desktop
   - Touch-friendly interactions
   - Optimized images
   - Smooth performance

📝 VÝSTUP:
Vrať POUZE prompt v ANGLIČTINĚ pro Lovable, který vytvoří vizuálně působivý, kreativní web s moderním designem a WOW efektem. Všechny texty na webu v ČEŠTINĚ.`;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Webař Design'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: userPrompt
          }
        ],
        max_tokens: 8000,
        temperature: 0.8,
      }),
      signal: AbortSignal.timeout(60000)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', response.status, errorText);
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content;

    if (!aiResponse) {
      console.error('AI returned empty response');
      throw new Error('AI nevrátila odpověď');
    }

    console.log(`✅ Design-focused prompt generated: ${aiResponse.length} characters`);
    
    const cleanedPrompt = aiResponse.trim();
    
    if (cleanedPrompt.length > 50000) {
      console.warn('⚠️ Prompt too long, truncating to 50k chars');
      return cleanedPrompt.substring(0, 50000);
    }
    
    return cleanedPrompt;

  } catch (error) {
    console.error('AI prompt generation error:', error.message);
    console.log('⚠️ Falling back to basic prompt');
    return createBasicDesignPrompt(textInput);
  }
}

function createBasicDesignPrompt(textInput: string): string {
  return `Create a visually stunning, design-focused website with WOW factor and creative layouts.

BUSINESS DATA:
${textInput}

DESIGN-FOCUSED REQUIREMENTS:

1. VISUAL IMPACT
   - Bold, eye-catching hero section with large imagery
   - Asymmetric layouts for visual interest
   - Full-screen sections with stunning visuals
   - Creative use of gradients, shadows, and depth
   - Unique scrolling experience

2. CREATIVE LAYOUTS
   - Break traditional grid patterns
   - Overlapping elements for depth
   - Magazine-style layouts
   - Unexpected element placement
   - Visual hierarchy through size and position

3. TYPOGRAPHY AS DESIGN
   - Large, expressive headlines
   - Creative font pairing (2-3 fonts max)
   - Typography as a design element, not just text
   - Text animations (subtle, smooth)

4. COLOR & VISUAL STYLE
   - Bold color choices or sophisticated monochromes
   - Gradients and color transitions
   - Consistent visual language
   - Mood-appropriate palette

5. ANIMATIONS & INTERACTIONS
   - Scroll-triggered animations
   - Hover effects on all interactive elements
   - Smooth transitions between sections
   - Micro-interactions (buttons, cards, links)
   - Loading states as design features

6. PORTFOLIO/SHOWCASE
   - Large images in grid or masonry layout
   - Hover effects revealing project details
   - Case studies with visual storytelling
   - Before/After presentations
   - Creative project filtering

7. CZECH CONTENT
   - All website copy in CZECH language
   - Creative, engaging copywriting
   - Short, impactful headlines
   - Minimal text, maximum visual impact

8. TECHNICAL EXCELLENCE
   - Mobile-first, equally beautiful on all devices
   - Fast loading despite visual richness (lazy loading)
   - Smooth 60fps animations
   - Accessibility standards
   - SEO optimized

Create a website that is a visual masterpiece - creative, bold, and memorable, while remaining professional and user-friendly.`;
}

function generateLovableLink(prompt: string, imageUrls: string[]): string {
  const baseUrl = 'https://lovable.dev/dashboard';
  
  const params = new URLSearchParams();
  params.set('autoSubmit', 'true');
  params.set('prompt', prompt);
  
  imageUrls.forEach((url) => {
    params.append('images', url);
  });
  
  const fullUrl = `${baseUrl}?${params.toString()}`;
  
  console.log(`✅ Generated Lovable link: ${fullUrl.length} characters`);
  
  return fullUrl;
}
