import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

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
      message, 
      conversation_id = null,
      knowledge_base = 'general',
      max_context_length = 3000,
      include_sources = true
    } = await req.json();

    if (!message) {
      return new Response(
        JSON.stringify({ error: 'Zpráva je povinná' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    // Supabase setup
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');

    if (!supabaseUrl || !supabaseKey || !OPENROUTER_API_KEY) {
      throw new Error('Chybí API klíče pro Supabase nebo OpenRouter');
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    console.log(`Processing message: ${message.substring(0, 100)}...`);

    // 1. Vektorové vyhledávání relevantního obsahu
    const { data: similarDocuments, error: searchError } = await supabase
      .rpc('search_knowledge_base', {
        query_embedding: await generateEmbedding(message),
        knowledge_base_filter: knowledge_base,
        match_threshold: 0.7,
        match_count: 5
      });

    if (searchError) {
      console.error('Knowledge base search error:', searchError);
    }

    // 2. Načtení konverzační historie
    let conversationHistory = '';
    if (conversation_id) {
      const { data: history, error: historyError } = await supabase
        .from('conversation_history')
        .select('message, response, created_at')
        .eq('conversation_id', conversation_id)
        .order('created_at', { ascending: true })
        .limit(5);

      if (!historyError && history) {
        conversationHistory = history.map(h => 
          `Uživatel: ${h.message}\nAsistent: ${h.response}`
        ).join('\n\n');
      }
    }

    // 3. Sestavení kontextu z nalezených dokumentů
    let context = '';
    let sources: any[] = [];
    
    if (similarDocuments && similarDocuments.length > 0) {
      let contextLength = 0;
      
      for (const doc of similarDocuments) {
        const docText = `${doc.title}\n${doc.content}`;
        if (contextLength + docText.length <= max_context_length) {
          context += `\n---\n${docText}`;
          contextLength += docText.length;
          
          if (include_sources) {
            sources.push({
              title: doc.title,
              url: doc.url || null,
              similarity: doc.similarity || null,
              type: doc.document_type || 'general'
            });
          }
        }
      }
    }

    // 4. Sestavení promptu pro AI
    const systemPrompt = `Jste AI asistent s přístupem k znalostní databázi. Odpovídejte na základě poskytnutého kontextu a předchozí konverzace.

POKYNY:
- Používejte především informace z poskytnutého kontextu
- Pokud neznáte odpověď na základě kontextu, řekněte to otevřeně
- Buďte přesní, struční a užiteční
- Odpovídejte v češtině
- Pokud jsou k dispozici zdroje, odkažte na ně na konci odpovědi

KONTEXT Z ZNALOSTNÍ DATABÁZE:
${context || 'Žádný relevantní kontext nebyl nalezen.'}

${conversationHistory ? `PŘEDCHOZÍ KONVERZACE:\n${conversationHistory}` : ''}`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz RAG Chatbot'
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
            content: message
          }
        ],
        max_tokens: 1500,
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content;

    if (!aiResponse) {
      throw new Error('Nepodařilo se vygenerovat odpověď');
    }

    // 5. Uložení konverzace do historie
    if (conversation_id) {
      await supabase
        .from('conversation_history')
        .insert({
          conversation_id: conversation_id,
          message: message,
          response: aiResponse,
          knowledge_base: knowledge_base,
          sources_used: sources.length
        });
    }

    // 6. Formátování odpovědi
    let formattedResponse = aiResponse;
    
    if (include_sources && sources.length > 0) {
      formattedResponse += '\n\n📚 **Zdroje informací:**\n';
      sources.forEach((source, index) => {
        formattedResponse += `${index + 1}. ${source.title}`;
        if (source.url) {
          formattedResponse += ` - [Zobrazit zdroj](${source.url})`;
        }
        if (source.similarity) {
          formattedResponse += ` (relevance: ${Math.round(source.similarity * 100)}%)`;
        }
        formattedResponse += '\n';
      });
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        response: aiResponse,
        formatted_response: formattedResponse,
        conversation_id: conversation_id,
        sources: sources,
        knowledge_base: knowledge_base,
        context_used: context.length > 0,
        type: 'rag_response'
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

// Pomocná funkce pro generování embeddingů
async function generateEmbedding(text: string): Promise<number[]> {
  const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
  
  const response = await fetch('https://openrouter.ai/api/v1/embeddings', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'text-embedding-ada-002',
      input: text,
    }),
  });

  if (!response.ok) {
    throw new Error('Embedding generation failed');
  }

  const data = await response.json();
  return data.data[0].embedding;
} 