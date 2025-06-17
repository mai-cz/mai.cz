import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/use-auth';

interface OnboardingProgress {
  hasUploadedData: boolean;
  hasUsedQuickFunctions: boolean;
  hasCreatedAgent: boolean;
  hasParticipatedInCommunity: boolean;
  completedSteps: number;
  totalSteps: number;
  percentageComplete: number;
}

export const useOnboardingProgress = () => {
  const [progress, setProgress] = useState<OnboardingProgress>({
    hasUploadedData: false,
    hasUsedQuickFunctions: false,
    hasCreatedAgent: false,
    hasParticipatedInCommunity: false,
    completedSteps: 0,
    totalSteps: 4,
    percentageComplete: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  const checkProgress = async () => {
    if (!user) {
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);

      // 1. Zkontrolujeme nahraná data (soubory, URL, texty)
      const [filesData, urlsData, textsData] = await Promise.all([
        supabase
          .from('user_files')
          .select('id', { count: 'exact', head: true })
          .eq('user_id', user.id),
        supabase
          .from('user_urls')
          .select('id', { count: 'exact', head: true })
          .eq('user_id', user.id),
        supabase
          .from('user_texts')
          .select('id', { count: 'exact', head: true })
          .eq('user_id', user.id)
      ]);

      const hasUploadedData = 
        (filesData.count || 0) > 0 || 
        (urlsData.count || 0) > 0 || 
        (textsData.count || 0) > 0;

      // 2. Zkontrolujeme použití rychlých funkcí
      const { count: quickFunctionsCount } = await supabase
        .from('quick_function_history')
        .select('id', { count: 'exact', head: true })
        .eq('user_id', user.id);

      const hasUsedQuickFunctions = (quickFunctionsCount || 0) > 0;

      // 3. Zkontrolujeme vytvoření/vyzkoušení agenta
      // Hledáme aktivity typu 'agent_create', 'agent_activate', nebo 'agent_test'
      const { count: agentActivitiesCount } = await supabase
        .from('user_activities')
        .select('id', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .in('activity_type', ['agent_create', 'agent_activate', 'agent_test', 'agent_configure']);

      const hasCreatedAgent = (agentActivitiesCount || 0) > 0;

      // 4. Zkontrolujeme účast v komunitě (příspěvky, komentáře, zprávy)
      const [postsData, messagesData] = await Promise.all([
        supabase
          .from('community_posts')
          .select('id', { count: 'exact', head: true })
          .eq('user_id', user.id),
        supabase
          .from('community_messages')
          .select('id', { count: 'exact', head: true })
          .eq('user_id', user.id)
      ]);

      const hasParticipatedInCommunity = 
        (postsData.count || 0) > 0 || 
        (messagesData.count || 0) > 0;

      // Spočítáme dokončené kroky
      const steps = [hasUploadedData, hasUsedQuickFunctions, hasCreatedAgent, hasParticipatedInCommunity];
      const completedSteps = steps.filter(Boolean).length;
      const totalSteps = 4;
      const percentageComplete = Math.round((completedSteps / totalSteps) * 100);

      setProgress({
        hasUploadedData,
        hasUsedQuickFunctions,
        hasCreatedAgent,
        hasParticipatedInCommunity,
        completedSteps,
        totalSteps,
        percentageComplete
      });

    } catch (error) {
      console.error('Error checking onboarding progress:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Funkce pro aktualizaci pokroku po konkrétní akci
  const markActionCompleted = async (actionType: 'data' | 'functions' | 'agent' | 'community') => {
    if (!user) return;

    try {
      // Přidáme aktivitu do user_activities pokud se jedná o agenta nebo komunitu
      if (actionType === 'agent') {
        await supabase
          .from('user_activities')
          .insert({
            user_id: user.id,
            activity_type: 'agent_test',
            title: 'Vyzkoušení AI agenta',
            description: 'Uživatel poprvé vyzkoušel funkčnost AI agenta'
          });
      } else if (actionType === 'community') {
        await supabase
          .from('user_activities')
          .insert({
            user_id: user.id,
            activity_type: 'community_participate',
            title: 'Účast v komunitě',
            description: 'Uživatel se poprvé zapojil do AI komunity'
          });
      }

      // Znovu zkontrolujeme pokrok
      await checkProgress();
    } catch (error) {
      console.error('Error marking action completed:', error);
    }
  };

  useEffect(() => {
    checkProgress();
  }, [user]);

  return {
    progress,
    isLoading,
    checkProgress,
    markActionCompleted
  };
}; 