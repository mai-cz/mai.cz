import { useEffect, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { useDataCache } from '@/hooks/useDataCache';

export const useVideoJobPolling = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const { cacheHelpers } = useDataCache();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isPollingRef = useRef(false);

  const checkVideoJobs = async () => {
    if (!user?.id || isPollingRef.current) return;
    
    try {
      isPollingRef.current = true;
      console.log('🔍 [VideoPolling] Checking video jobs for user:', user.id);
      
      // Získej processing video jobs pro aktuálního uživatele
      const { data: jobs, error } = await supabase
        .from('video_generation_jobs')
        .select('job_id, created_at, prompt')
        .eq('user_id', user.id)
        .eq('status', 'processing')
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('❌ Error fetching video jobs:', error);
        return;
      }
      
      console.log('📋 [VideoPolling] Found video jobs:', jobs);
      
      if (!jobs || jobs.length === 0) {
        console.log('ℹ️ [VideoPolling] No processing video jobs found');
        return; // Žádné processing jobs
      }
      
      // Zavolej video-status-check edge funkci s job IDs
      const jobIds = jobs.map(job => job.job_id);
      console.log('📞 [VideoPolling] Calling video-status-check with job IDs:', jobIds);
      const response = await supabase.functions.invoke('video-status-check', {
        body: { job_ids: jobIds }
      });
      console.log('📥 [VideoPolling] video-status-check response:', response);
      
      if (response.error) {
        console.error('❌ Error checking video status:', response.error);
        return;
      }
      
      // Zkontroluj, jestli se nějaký job dokončil
      const updatedJobs = response.data?.updated_jobs || [];
      const completedJobs = updatedJobs.filter((job: any) => job.status === 'completed');
      
      if (completedJobs.length > 0) {
        // Invaliduj cache historie, aby se nové video zobrazilo
        cacheHelpers.invalidateGrafikHistory(user.id);
        
        // Zobraz toast o dokončených videích
        completedJobs.forEach((job: any) => {
          const originalJob = jobs.find(j => j.job_id === job.job_id);
          toast({
            title: "🎬 Video je připraveno!",
            description: `Video "${originalJob?.prompt?.substring(0, 50)}..." bylo vygenerováno a je dostupné v historii.`,
            duration: 8000,
          });
        });
        
        console.log(`✅ ${completedJobs.length} video(s) completed and saved to history`);
      }
      
    } catch (error) {
      console.error('❌ Error in video job polling:', error);
    } finally {
      isPollingRef.current = false;
    }
  };

  useEffect(() => {
    if (!user?.id) return;
    
    // Spusť polling každých 10 sekund (podle požadavků)
    const startPolling = () => {
      // Zavolej hned při startu
      checkVideoJobs();
      
      // Pak každých 10 sekund
      intervalRef.current = setInterval(checkVideoJobs, 10000);
    };
    
    startPolling();
    
    // Cleanup
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [user?.id]);

  // Cleanup při unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    checkVideoJobs: () => checkVideoJobs()
  };
};
