import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Content-Type': 'application/json',
};

// Initialize Supabase client
const supabaseUrl = Deno.env.get('SUPABASE_URL');
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const supabase = createClient(supabaseUrl, supabaseServiceKey);

Deno.serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== 'GET' && req.method !== 'POST') {
    return new Response(JSON.stringify({ 
      success: false, 
      error: 'Only GET and POST methods are allowed' 
    }), {
      status: 405,
      headers: corsHeaders
    });
  }

  try {
    const FAL_API_KEY = Deno.env.get('FAL_API_KEY');
    if (!FAL_API_KEY) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'FAL.ai API klíč není nakonfigurován' 
      }), {
        status: 500,
        headers: corsHeaders
      });
    }

    if (req.method === 'GET') {
      // Get user's video jobs status
      const url = new URL(req.url);
      const userId = url.searchParams.get('user_id');

      if (!userId) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'user_id je povinný' 
        }), {
          status: 400,
          headers: corsHeaders
        });
      }

      // Fetch user's processing/completed video jobs
      const { data: jobs, error } = await supabase
        .from('video_generation_jobs')
        .select('*')
        .eq('user_id', userId)
        .in('status', ['processing', 'completed', 'failed'])
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) {
        console.error('❌ Database error:', error);
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'Chyba při načítání job statusu' 
        }), {
          status: 500,
          headers: corsHeaders
        });
      }

      return new Response(JSON.stringify({
        success: true,
        jobs: jobs || []
      }), {
        status: 200,
        headers: corsHeaders,
      });
    }

    if (req.method === 'POST') {
      // Check and update specific job status
      const { job_ids } = await req.json();

      if (!job_ids || !Array.isArray(job_ids)) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'job_ids array je povinný' 
        }), {
          status: 400,
          headers: corsHeaders
        });
      }

      const updatedJobs = [];

      for (const jobId of job_ids) {
        try {
          // Check if job is older than 10 minutes (timeout)
          const { data: jobData } = await supabase
            .from('video_generation_jobs')
            .select('created_at, status')
            .eq('job_id', jobId)
            .single();
          
          if (jobData) {
            const jobAge = new Date().getTime() - new Date(jobData.created_at).getTime();
            const tenMinutes = 10 * 60 * 1000; // 10 minut v milisekundách
            
            if (jobAge > tenMinutes && jobData.status === 'processing') {
              // Timeout - označit jako failed
              await supabase
                .from('video_generation_jobs')
                .update({
                  status: 'failed',
                  error_message: 'Timeout - video nebyl vygenerován do 10 minut',
                  updated_at: new Date().toISOString()
                })
                .eq('job_id', jobId);
              
              console.log(`⏰ Job ${jobId} timed out after 10 minutes`);
              updatedJobs.push({ job_id: jobId, status: 'failed' });
              continue;
            }
          }

          // Check job status on FAL.ai - podle dokumentace
          console.log(`🔍 Checking status for job ${jobId}`);
          const statusUrl = `https://queue.fal.run/requests/${jobId}/status`;
          console.log(`📡 Status URL: ${statusUrl}`);
          
          const response = await fetch(statusUrl, {
            method: 'GET',
            headers: {
              'Authorization': `Key ${FAL_API_KEY}`,
            },
          });

          console.log(`📊 FAL.ai response status: ${response.status}`);
          
          if (!response.ok) {
            const errorText = await response.text();
            console.error(`❌ FAL.ai status check failed for job ${jobId}:`, response.status, errorText);
            continue;
          }

          const statusResult = await response.json();
          console.log(`📋 FAL.ai status result for ${jobId}:`, JSON.stringify(statusResult, null, 2));
          
          // Update job in database based on status
          let updateData: any = {
            status: statusResult.status,
            updated_at: new Date().toISOString()
          };

          if (statusResult.status === 'COMPLETED' && statusResult.response_url) {
            // Fetch the result
            const resultResponse = await fetch(statusResult.response_url, {
              headers: {
                'Authorization': `Key ${FAL_API_KEY}`,
              },
            });

            if (resultResponse.ok) {
              const result = await resultResponse.json();
              
              let videoUrl = null;
              if (result.video) {
                videoUrl = result.video.url || result.video;
              } else if (result.url) {
                videoUrl = result.url;
              }

              if (videoUrl) {
                updateData.result_url = videoUrl;
                updateData.status = 'completed';
                
                // Při dokončení video job, přidáme ho do historie (grafik_generations)
                try {
                  // Nejprve získáme job data z databáze
                  const { data: jobData } = await supabase
                    .from('video_generation_jobs')
                    .select('*')
                    .eq('job_id', jobId)
                    .single();
                    
                  if (jobData) {
                    // Uložíme video do historie
                    await supabase
                      .from('grafik_generations')
                      .insert({
                        user_id: jobData.user_id,
                        prompt: jobData.prompt,
                        style: 'video', // Pro video vždy 'video'
                        output_type: 'video',
                        aspect_ratio: '16:9', // Default pro video
                        cta_elements: '',
                        branding_preference: null,
                        generated_urls: [videoUrl],
                        used_model: jobData.model_used,
                        total_generation_time: 0, // Není známo pro async
                        variant_count: 1,
                        visual_keywords: ['video', 'product', 'animation'],
                        is_clothing_tryon: false,
                        created_at: new Date().toISOString()
                      });
                    console.log(`✅ Video ${jobId} saved to history`);
                  }
                } catch (historyError) {
                  console.error(`❌ Error saving video to history:`, historyError);
                  // Nepřerušujeme flow, jen logujeme chybu
                }
              }
            }
          } else if (statusResult.status === 'FAILED') {
            updateData.status = 'failed';
            updateData.error_message = statusResult.error || 'Unknown error';
          }

          // Update database
          const { data: updatedJob, error: updateError } = await supabase
            .from('video_generation_jobs')
            .update(updateData)
            .eq('job_id', jobId)
            .select()
            .single();

          if (!updateError && updatedJob) {
            updatedJobs.push(updatedJob);
          }

        } catch (error) {
          console.error(`❌ Error checking job ${jobId}:`, error);
        }
      }

      return new Response(JSON.stringify({
        success: true,
        updated_jobs: updatedJobs
      }), {
        status: 200,
        headers: corsHeaders,
      });
    }

  } catch (error) {
    console.error('❌ Video status check error:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: 'Neočekávaná chyba při kontrole statusu' 
    }), {
      status: 500,
      headers: corsHeaders
    });
  }
});

