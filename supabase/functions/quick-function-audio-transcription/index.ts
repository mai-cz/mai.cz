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
      audio_url, 
      include_summary = true,
      include_sentiment = false,
      speaker_labels = false,
      language_code = 'cs'
    } = await req.json();

    if (!audio_url) {
      return new Response(
        JSON.stringify({ error: 'URL audio souboru je povinné' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    const ASSEMBLYAI_API_KEY = Deno.env.get('ASSEMBLYAI_API_KEY');
    if (!ASSEMBLYAI_API_KEY) {
      throw new Error('AssemblyAI API klíč není nakonfigurován');
    }

    console.log(`Starting audio transcription for: ${audio_url}`);

    // Krok 1: Odeslat audio soubor k transkripci
    const transcriptRequest = await fetch('https://api.assemblyai.com/v2/transcript', {
      method: 'POST',
      headers: {
        'Authorization': ASSEMBLYAI_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        audio_url: audio_url,
        language_code: language_code,
        speaker_labels: speaker_labels,
        sentiment_analysis: include_sentiment,
        summarization: include_summary,
        summary_model: 'informative',
        summary_type: 'bullets',
        auto_chapters: true,
        punctuate: true,
        format_text: true,
      }),
    });

    if (!transcriptRequest.ok) {
      throw new Error(`AssemblyAI request failed: ${transcriptRequest.status}`);
    }

    const transcriptData = await transcriptRequest.json();
    const transcriptId = transcriptData.id;

    console.log(`Transcript submitted with ID: ${transcriptId}`);

    // Krok 2: Čekat na dokončení transkripce
    let transcriptResult;
    let attempts = 0;
    const maxAttempts = 60; // 5 minut (5s interval)

    while (attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Počkat 5 sekund
      
      const statusResponse = await fetch(`https://api.assemblyai.com/v2/transcript/${transcriptId}`, {
        headers: {
          'Authorization': ASSEMBLYAI_API_KEY,
        },
      });

      if (!statusResponse.ok) {
        throw new Error(`Status check failed: ${statusResponse.status}`);
      }

      transcriptResult = await statusResponse.json();
      
      console.log(`Transcription status: ${transcriptResult.status}`);
      
      if (transcriptResult.status === 'completed') {
        break;
      } else if (transcriptResult.status === 'error') {
        throw new Error(`Transcription failed: ${transcriptResult.error}`);
      }
      
      attempts++;
    }

    if (attempts >= maxAttempts) {
      throw new Error('Transkripce trvá příliš dlouho - timeout');
    }

    if (!transcriptResult || transcriptResult.status !== 'completed') {
      throw new Error('Transkripce nebyla dokončena');
    }

    // Formátování výsledku
    const transcript = transcriptResult.text;
    const duration = Math.round(transcriptResult.audio_duration / 1000); // převod na sekundy
    const confidence = Math.round(transcriptResult.confidence * 100);
    
    let result = `🎙️ TRANSKRIPCE AUDIO SOUBORU\n\n`;
    result += `⏱️ Délka: ${Math.floor(duration / 60)}:${(duration % 60).toString().padStart(2, '0')}\n`;
    result += `📊 Spolehlivost: ${confidence}%\n`;
    result += `🌐 Jazyk: ${language_code}\n\n`;

    // Hlavní transkripce
    result += `📝 TRANSKRIPCE:\n${transcript}\n\n`;

    // Přidat shrnutí pokud je k dispozici
    if (include_summary && transcriptResult.summary) {
      result += `📋 SHRNUTÍ:\n${transcriptResult.summary}\n\n`;
    }

    // Přidat kapitoly pokud jsou k dispozici
    if (transcriptResult.chapters && transcriptResult.chapters.length > 0) {
      result += `📚 KAPITOLY:\n`;
      transcriptResult.chapters.forEach((chapter: any, index: number) => {
        const startTime = Math.round(chapter.start / 1000);
        const endTime = Math.round(chapter.end / 1000);
        result += `${index + 1}. ${chapter.headline} (${Math.floor(startTime / 60)}:${(startTime % 60).toString().padStart(2, '0')} - ${Math.floor(endTime / 60)}:${(endTime % 60).toString().padStart(2, '0')})\n`;
        result += `   ${chapter.summary}\n\n`;
      });
    }

    // Přidat analýzu mluvčích pokud je zapnutá
    if (speaker_labels && transcriptResult.utterances) {
      result += `👥 MLUVČÍ:\n`;
      const speakers = new Set();
      transcriptResult.utterances.forEach((utterance: any) => {
        speakers.add(utterance.speaker);
      });
      result += `Počet mluvčích: ${speakers.size}\n\n`;
    }

    // Přidat analýzu sentimentu pokud je zapnutá
    if (include_sentiment && transcriptResult.sentiment_analysis_results) {
      const sentiments = transcriptResult.sentiment_analysis_results;
      const positive = sentiments.filter((s: any) => s.sentiment === 'POSITIVE').length;
      const negative = sentiments.filter((s: any) => s.sentiment === 'NEGATIVE').length;
      const neutral = sentiments.filter((s: any) => s.sentiment === 'NEUTRAL').length;
      
      result += `😊 ANALÝZA NÁLADY:\n`;
      result += `Pozitivní: ${positive}, Neutrální: ${neutral}, Negativní: ${negative}\n\n`;
    }

    result += `💡 Tip: Pro lepší přesnost používejte kvalitní audio soubory bez šumu.`;

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: result,
        transcript: transcript,
        duration_seconds: duration,
        confidence: confidence,
        language: language_code,
        summary: transcriptResult.summary || null,
        chapters: transcriptResult.chapters || [],
        speakers_count: speaker_labels && transcriptResult.utterances ? 
          new Set(transcriptResult.utterances.map((u: any) => u.speaker)).size : null,
        type: 'audio_transcription'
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