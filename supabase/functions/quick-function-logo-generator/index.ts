import "jsr:@supabase/functions-js/edge-runtime.d.ts";

Deno.serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  try {
    const { 
      company_name,
      business_type,
      style = 'modern',
      colors = 'any',
      include_text = true,
      preferred_elements = ''
    } = await req.json();

    if (!company_name || !business_type) {
      return new Response(
        JSON.stringify({ error: 'Název společnosti a typ podnikání jsou povinné' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    const REPLICATE_API_KEY = Deno.env.get('REPLICATE_API_KEY');
    if (!REPLICATE_API_KEY) {
      throw new Error('Replicate API klíč není nakonfigurován');
    }

    console.log(`Generating logo for: ${company_name} (${business_type})`);

    // Sestavení promptu pro generování loga
    const styleDescriptions = {
      'modern': 'clean, minimalist, contemporary design',
      'vintage': 'retro, classic, timeless aesthetic',
      'playful': 'fun, colorful, creative and friendly',
      'elegant': 'sophisticated, luxurious, premium quality',
      'tech': 'futuristic, digital, high-tech appearance',
      'organic': 'natural, organic, eco-friendly design',
      'bold': 'strong, impactful, attention-grabbing'
    };

    const selectedStyle = styleDescriptions[style as keyof typeof styleDescriptions] || 'professional and clean';

    const colorInstruction = colors === 'any' ? 
      'use appropriate colors for the business type' : 
      `primarily use ${colors} colors`;

    const textInstruction = include_text ? 
      `include the company name "${company_name}" in the logo design` : 
      'create a symbol/icon without text that can represent the brand';

    const elementsInstruction = preferred_elements ? 
      `incorporate elements related to: ${preferred_elements}` : 
      `incorporate elements that represent ${business_type} business`;

    const prompt = `Create a professional logo design for "${company_name}", a ${business_type} company. 
Style: ${selectedStyle}
Requirements: ${textInstruction}, ${colorInstruction}, ${elementsInstruction}
The logo should be clean, scalable, memorable and appropriate for ${business_type} industry.
High quality, vector-style design, suitable for business use.`;

    // Generování loga pomocí Replicate API
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${REPLICATE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        version: "ac732df83cea7fff18b8472768c88ad041fa750ff7682a21affe81863cbe77e4", // SDXL model
        input: {
          prompt: prompt,
          negative_prompt: "blurry, low quality, pixelated, distorted, ugly, amateur, poor design",
          width: 1024,
          height: 1024,
          num_inference_steps: 30,
          guidance_scale: 7.5,
          scheduler: "K_EULER"
        }
      }),
    });

    if (!response.ok) {
      throw new Error(`Replicate API error: ${response.status}`);
    }

    const prediction = await response.json();
    const predictionId = prediction.id;

    console.log(`Logo generation started with ID: ${predictionId}`);

    // Čekání na dokončení generování
    let result;
    let attempts = 0;
    const maxAttempts = 60; // 5 minut (5s interval)

    while (attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Počkat 5 sekund
      
      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${predictionId}`, {
        headers: {
          'Authorization': `Token ${REPLICATE_API_KEY}`,
        },
      });

      if (!statusResponse.ok) {
        throw new Error(`Status check failed: ${statusResponse.status}`);
      }

      result = await statusResponse.json();
      
      console.log(`Logo generation status: ${result.status}`);
      
      if (result.status === 'succeeded') {
        break;
      } else if (result.status === 'failed') {
        throw new Error(`Logo generation failed: ${result.error}`);
      }
      
      attempts++;
    }

    if (attempts >= maxAttempts) {
      throw new Error('Generování loga trvá příliš dlouho - timeout');
    }

    if (!result || result.status !== 'succeeded' || !result.output) {
      throw new Error('Generování loga nebylo dokončeno');
    }

    // Výsledek obsahuje URL vygenerovaného loga
    const logoUrl = Array.isArray(result.output) ? result.output[0] : result.output;

    // Formatování odpovědi
    let formattedResult = `🎨 LOGO PRO ${company_name.toUpperCase()}\n\n`;
    formattedResult += `🏢 Typ podnikání: ${business_type}\n`;
    formattedResult += `🎭 Styl: ${style}\n`;
    formattedResult += `🎨 Barvy: ${colors}\n`;
    formattedResult += `📝 Obsahuje text: ${include_text ? 'Ano' : 'Ne'}\n`;
    if (preferred_elements) {
      formattedResult += `⭐ Preferované prvky: ${preferred_elements}\n`;
    }
    formattedResult += `\n🖼️ VYGENEROVANÉ LOGO:\n${logoUrl}\n\n`;
    
    formattedResult += `💡 DOPORUČENÍ PRO POUŽITÍ LOGA:\n`;
    formattedResult += `• Stáhněte si logo ve vysokém rozlišení\n`;
    formattedResult += `• Vytvořte si varianty pro různé pozadí (světlé/tmavé)\n`;
    formattedResult += `• Připravte si jednobarevnou verzi pro speciální použití\n`;
    formattedResult += `• Definujte minimální velikost pro čitelnost\n`;
    formattedResult += `• Vytvořte brand guidelines pro konzistentní použití\n`;
    formattedResult += `• Ochraňte si logo ochrannou známkou\n\n`;
    
    formattedResult += `📋 TECHNICKÉ SPECIFIKACE:\n`;
    formattedResult += `• Rozlišení: 1024x1024 px\n`;
    formattedResult += `• Formát: PNG\n`;
    formattedResult += `• Vhodné pro: web, tisk, sociální sítě\n`;
    formattedResult += `• Doporučení: převést do vektorového formátu (SVG/AI) pro nejlepší kvalitu\n`;

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: formattedResult,
        logo_url: logoUrl,
        company_name: company_name,
        business_type: business_type,
        style: style,
        colors: colors,
        includes_text: include_text,
        preferred_elements: preferred_elements,
        generation_prompt: prompt,
        type: 'logo_design'
      }),
      { 
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        }
      }
    );

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Nastala neočekávaná chyba'
      }),
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        }
      }
    );
  }
}); 