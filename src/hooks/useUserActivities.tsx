import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { UserActivity, QuickFunctionHistory } from "@/types/dashboard";

export const useUserActivities = () => {
  const [userActivities, setUserActivities] = useState<UserActivity[]>([]);
  const [quickFunctionHistory, setQuickFunctionHistory] = useState<QuickFunctionHistory[]>([]);
  const [isLoadingActivities, setIsLoadingActivities] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);

  const loadUserActivities = async (userId: string): Promise<void> => {
    setIsLoadingActivities(true);
    try {
      const { data, error } = await supabase
        .from('user_activities')
        .select('id, activity_type, title, description, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) {
        console.error('Error loading user activities:', error);
        return;
      }

      setUserActivities(data || []);
    } catch (error) {
      console.error('Error loading user activities:', error);
    } finally {
      setIsLoadingActivities(false);
    }
  };

  const logActivity = async (activityType: string, title: string, description?: string, metadata?: any) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { error } = await supabase
        .from('user_activities')
        .insert({
          user_id: session.user.id,
          activity_type: activityType,
          title: title,
          description: description,
          metadata: metadata
        });

      if (error) {
        console.error('Error logging activity:', error);
      } else {
        // Refresh activities list
        loadUserActivities(session.user.id);
      }
    } catch (error) {
      console.error('Error logging activity:', error);
    }
  };

  const loadQuickFunctionHistory = async (userId: string): Promise<void> => {
    setIsLoadingHistory(true);
    try {
      const { data, error } = await supabase
        .from('quick_function_history')
        .select('id, function_type, function_title, input_data, generated_content, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) {
        console.error('Error loading quick function history:', error);
        return;
      }

      setQuickFunctionHistory(data || []);
    } catch (error) {
      console.error('Error loading quick function history:', error);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  return {
    // State
    userActivities,
    quickFunctionHistory,
    isLoadingActivities,
    isLoadingHistory,
    
    // Actions
    loadUserActivities,
    logActivity,
    loadQuickFunctionHistory,
  };
}; 