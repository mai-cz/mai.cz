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
      video_url, 
      language = 'cs',
      include_timestamps = true,
      include_summary = false,
      speaker_labels = false
    } = await req.json();

    if (!video_url) {
      return new Response(
        JSON.stringify({ error: 'URL videa je povinná' }),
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

    console.log('Starting video transcription for:', video_url);

    // Vytvoř transkripční job v AssemblyAI
    const transcriptResponse = await fetch('https://api.assemblyai.com/v2/transcript', {
      method: 'POST',
      headers: {
        'Authorization': ASSEMBLYAI_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        audio_url: video_url,
        language_code: language,
        punctuate: true,
        format_text: true,
        speaker_labels: speaker_labels,
        auto_chapters: include_summary,
        sentiment_analysis: false,
        entity_detection: false,
        iab_categories: false,
      }),
    });

    if (!transcriptResponse.ok) {
      throw new Error(`AssemblyAI API error: ${transcriptResponse.status}`);
    }

    const transcript = await transcriptResponse.json();
    console.log('Transcript job created:', transcript.id);

    // Polling pro dokončení transkripce
    let attempts = 0;
    const maxAttempts = 120; // 2 minuty timeout
    let finalTranscript = transcript;

    while (finalTranscript.status === 'queued' || finalTranscript.status === 'processing') {
      if (attempts >= maxAttempts) {
        throw new Error('Timeout při zpracování transkripce');
      }
      
      await new Promise(resolve => setTimeout(resolve, 1000)); // Čekej 1 sekundu
      
      const statusResponse = await fetch(`https://api.assemblyai.com/v2/transcript/${transcript.id}`, {
        headers: {
          'Authorization': ASSEMBLYAI_API_KEY,
        },
      });
      
      finalTranscript = await statusResponse.json();
      attempts++;
    }

    if (finalTranscript.status === 'error') {
      throw new Error(`Transkripce se nezdařila: ${finalTranscript.error}`);
    }

    if (!finalTranscript.text) {
      throw new Error('Transkripce nebyla vygenerována');
    }

    // Sestavení výsledku
    let result = `🎥 TRANSKRIPCE VIDEA\n\n`;
    result += `📹 Zdroj: ${video_url}\n`;
    result += `🌍 Jazyk: ${language.toUpperCase()}\n`;
    result += `⏱️ Doba zpracování: ${Math.round(attempts)} sekund\n\n`;
    
    result += `📝 PŘEPIS:\n`;
    result += `${finalTranscript.text}\n\n`;

    // Přidej časové značky pokud jsou požadovány
    if (include_timestamps && finalTranscript.words && finalTranscript.words.length > 0) {
      result += `⏰ ČASOVÉ ZNAČKY:\n`;
      
      // Seskup slova po 10-15 sekundových úsecích
      let currentTime = 0;
      let currentChunk = '';
      
      for (const word of finalTranscript.words) {
        const wordTime = Math.floor(word.start / 1000); // převod z ms na sekundy
        
        if (wordTime - currentTime >= 15 || currentChunk === '') {
          if (currentChunk) {
            const minutes = Math.floor(currentTime / 60);
            const seconds = currentTime % 60;
            result += `[${minutes}:${seconds.toString().padStart(2, '0')}] ${currentChunk.trim()}\n`;
          }
          currentTime = wordTime;
          currentChunk = word.text + ' ';
        } else {
          currentChunk += word.text + ' ';
        }
      }
      
      // Přidej poslední chunk
      if (currentChunk) {
        const minutes = Math.floor(currentTime / 60);
        const seconds = currentTime % 60;
        result += `[${minutes}:${seconds.toString().padStart(2, '0')}] ${currentChunk.trim()}\n`;
      }
      
      result += `\n`;
    }

    // Přidej shrnutí pokud je dostupné
    if (include_summary && finalTranscript.chapters && finalTranscript.chapters.length > 0) {
      result += `📋 SHRNUTÍ KAPITOL:\n`;
      for (const chapter of finalTranscript.chapters) {
        const startMin = Math.floor(chapter.start / 60000);
        const startSec = Math.floor((chapter.start % 60000) / 1000);
        result += `\n[${startMin}:${startSec.toString().padStart(2, '0')}] ${chapter.headline}\n`;
        result += `${chapter.summary}\n`;
      }
      result += `\n`;
    }

    // Přidej informace o mluvčích pokud jsou dostupné
    if (speaker_labels && finalTranscript.utterances && finalTranscript.utterances.length > 0) {
      result += `🗣️ ROZDĚLENÍ PO MLUVČÍCH:\n`;
      for (const utterance of finalTranscript.utterances) {
        const startMin = Math.floor(utterance.start / 60000);
        const startSec = Math.floor((utterance.start % 60000) / 1000);
        result += `\n[${startMin}:${startSec.toString().padStart(2, '0')}] Mluvčí ${utterance.speaker}:\n`;
        result += `${utterance.text}\n`;
      }
    }

    result += `\n💡 Tip: Transkripci můžete použít pro vytváření titulků, blog článků nebo jako základ pro další obsah.`;

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: result,
        raw_transcript: finalTranscript.text,
        confidence: finalTranscript.confidence,
        type: 'video_transcription'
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