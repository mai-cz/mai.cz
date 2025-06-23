import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { UserActivity, QuickFunctionHistory } from "@/types/dashboard";

// **OPTIMALIZACE**: Konstanty pro performance
const PERFORMANCE_LIMITS = {
  ACTIVITIES_INITIAL: 10,   // Sníženo z 20
  HISTORY_INITIAL: 10,      // Sníženo z 20
  ACTIVITIES_PAGE: 5,       // Pro lazy loading
  HISTORY_PAGE: 5           // Pro lazy loading
};

export const useUserActivities = () => {
  const [userActivities, setUserActivities] = useState<UserActivity[]>([]);
  const [quickFunctionHistory, setQuickFunctionHistory] = useState<QuickFunctionHistory[]>([]);
  const [isLoadingActivities, setIsLoadingActivities] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);

  // **OPTIMALIZACE**: Pagination states
  const [activitiesPage, setActivitiesPage] = useState(0);
  const [historyPage, setHistoryPage] = useState(0);
  const [hasMoreActivities, setHasMoreActivities] = useState(true);
  const [hasMoreHistory, setHasMoreHistory] = useState(true);

  // **OPTIMALIZACE**: Optimalizované načítání aktivit s menším limitem
  const loadUserActivities = async (userId: string, page: number = 0, append: boolean = false): Promise<void> => {
    // **RYCHLOST**: Neblokuj když už načítáme
    if (isLoadingActivities && !append) return;
    
    setIsLoadingActivities(true);
    try {
      const limit = page === 0 ? PERFORMANCE_LIMITS.ACTIVITIES_INITIAL : PERFORMANCE_LIMITS.ACTIVITIES_PAGE;
      const offset = page === 0 ? 0 : PERFORMANCE_LIMITS.ACTIVITIES_INITIAL + (page - 1) * PERFORMANCE_LIMITS.ACTIVITIES_PAGE;

      const { data, error } = await supabase
        .from('user_activities')
        .select('id, activity_type, title, description, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1);

      if (error) {
        console.error('Error loading user activities:', error);
        return;
      }

      if (append) {
        setUserActivities(prev => [...prev, ...(data || [])]);
      } else {
        setUserActivities(data || []);
      }

      // **OPTIMALIZACE**: Track pagination
      setHasMoreActivities((data || []).length === limit);
      if (append) {
        setActivitiesPage(page);
      }
    } catch (error) {
      console.error('Error loading user activities:', error);
      // **RYCHLOST**: Chyby nesmí blokovat UI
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
        // **OPTIMALIZACE**: Pouze refresh pokud je potřeba a neblokující
        if (userActivities.length > 0) {
          // **RYCHLOST**: Neblokuj, načti na pozadí
          loadUserActivities(session.user.id).catch(console.error);
        }
      }
    } catch (error) {
      console.error('Error logging activity:', error);
    }
  };

  // **OPTIMALIZACE**: Optimalizované načítání historie s menším limitem
  const loadQuickFunctionHistory = async (userId: string, page: number = 0, append: boolean = false): Promise<void> => {
    // **RYCHLOST**: Neblokuj když už načítáme
    if (isLoadingHistory && !append) return;
    
    setIsLoadingHistory(true);
    try {
      const limit = page === 0 ? PERFORMANCE_LIMITS.HISTORY_INITIAL : PERFORMANCE_LIMITS.HISTORY_PAGE;
      const offset = page === 0 ? 0 : PERFORMANCE_LIMITS.HISTORY_INITIAL + (page - 1) * PERFORMANCE_LIMITS.HISTORY_PAGE;

      const { data, error } = await supabase
        .from('quick_function_history')
        .select('id, function_type, function_title, input_data, generated_content, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1);

      if (error) {
        console.error('Error loading quick function history:', error);
        return;
      }

      if (append) {
        setQuickFunctionHistory(prev => [...prev, ...(data || [])]);
      } else {
        setQuickFunctionHistory(data || []);
      }

      // **OPTIMALIZACE**: Track pagination
      setHasMoreHistory((data || []).length === limit);
      if (append) {
        setHistoryPage(page);
      }
    } catch (error) {
      console.error('Error loading quick function history:', error);
      // **RYCHLOST**: Chyby nesmí blokovat UI
    } finally {
      setIsLoadingHistory(false);
    }
  };

  // **OPTIMALIZACE**: Lazy loading functions
  const loadMoreActivities = async (userId: string) => {
    if (!hasMoreActivities || isLoadingActivities) return;
    await loadUserActivities(userId, activitiesPage + 1, true);
  };

  const loadMoreHistory = async (userId: string) => {
    if (!hasMoreHistory || isLoadingHistory) return;
    await loadQuickFunctionHistory(userId, historyPage + 1, true);
  };

  return {
    // State
    userActivities,
    quickFunctionHistory,
    isLoadingActivities,
    isLoadingHistory,
    
    // **OPTIMALIZACE**: Pagination state
    hasMoreActivities,
    hasMoreHistory,
    
    // Actions
    loadUserActivities,
    logActivity,
    loadQuickFunctionHistory,
    
    // **OPTIMALIZACE**: Lazy loading actions
    loadMoreActivities,
    loadMoreHistory,
  };
}; 