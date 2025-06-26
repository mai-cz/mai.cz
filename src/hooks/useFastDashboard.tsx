import { useState, useEffect, useCallback, useMemo } from 'react';
import { useDataCache } from './useDataCache';
import { useAuthOnboarding } from './useAuthOnboarding';
import { useUserActivities } from './useUserActivities';
import { useUserData } from './useUserData';
import { useToast } from './use-toast';
import { useErrorHandler } from './useErrorHandler';

// **OPTIMALIZACE**: Fast dashboard hook kombinující všechny optimalizace
export const useFastDashboard = () => {
  const { toast } = useToast();
  const errorHandler = useErrorHandler();
  const { cacheHelpers } = useDataCache();
  
  // **OPTIMALIZACE**: Auth s prioritním načítáním
  const authHook = useAuthOnboarding();
  const { user, isInitialLoading: isAuthLoading } = authHook;

  // **RYCHLOST**: State pro progressive loading
  const [isQuickDataReady, setIsQuickDataReady] = useState(false);
  const [isFullDataReady, setIsFullDataReady] = useState(false);
  const [loadingPhase, setLoadingPhase] = useState<'auth' | 'quick' | 'full' | 'complete'>('auth');

  // **OPTIMALIZACE**: Activities hook s caching
  const activitiesHook = useUserActivities();
  const {
    userActivities,
    quickFunctionHistory,
    isLoadingActivities,
    isLoadingHistory,
    loadUserActivities,
    loadQuickFunctionHistory,
    logActivity
  } = activitiesHook;

  // **OPTIMALIZACE**: User data hook s caching
  const userDataHook = useUserData({ 
    user, 
    toast, 
    errorHandler, 
    logActivity 
  });

  // **RYCHLOST**: Cached loading functions
  const loadActivitiesWithCache = useCallback(async (userId: string) => {
    if (!userId) return;
    
    try {
      await cacheHelpers.userActivities(userId, async () => {
        await loadUserActivities(userId);
        return userActivities;
      });
    } catch (error) {
      console.error('Error loading cached activities:', error);
    }
  }, [cacheHelpers, loadUserActivities, userActivities]);

  const loadHistoryWithCache = useCallback(async (userId: string) => {
    if (!userId) return;
    
    try {
      await cacheHelpers.quickFunctionHistory(userId, async () => {
        await loadQuickFunctionHistory(userId);
        return quickFunctionHistory;
      });
    } catch (error) {
      console.error('Error loading cached history:', error);
    }
  }, [cacheHelpers, loadQuickFunctionHistory, quickFunctionHistory]);

  // **OPTIMALIZACE**: Progressive data loading strategy
  useEffect(() => {
    if (!user) {
      setLoadingPhase('auth');
      return;
    }

    const loadProgressively = async () => {
      try {
        setLoadingPhase('quick');
        
        // **FASE 1**: Rychlá data pro okamžité zobrazení UI (paralelně)
        const quickPromises = [
          loadActivitiesWithCache(user.id),
        ];
        
        // **RYCHLOST**: Čekej jen 500ms na quick data, pak pokračuj
        const quickTimeout = new Promise(resolve => setTimeout(resolve, 500));
        await Promise.race([
          Promise.all(quickPromises),
          quickTimeout
        ]);
        
        setIsQuickDataReady(true);
        setLoadingPhase('full');

        // **FASE 2**: Kompletní data (postupně s delayem)
        setTimeout(async () => {
          try {
            await loadHistoryWithCache(user.id);
            setIsFullDataReady(true);
            setLoadingPhase('complete');
          } catch (error) {
            console.error('Error loading full data:', error);
            // Ne-kritická chyba, UI může fungovat i bez těchto dat
            setIsFullDataReady(true);
            setLoadingPhase('complete');
          }
        }, 100);

      } catch (error) {
        console.error('Error in progressive loading:', error);
        // Fallback - označit jako ready i při chybě
        setIsQuickDataReady(true);
        setIsFullDataReady(true);
        setLoadingPhase('complete');
      }
    };

    loadProgressively();
  }, [user, loadActivitiesWithCache, loadHistoryWithCache]);

  // **OPTIMALIZACE**: Memoized computed values
  const dashboardState = useMemo(() => ({
    // **RYCHLOST**: Loading states
    isInitialLoading: isAuthLoading,
    isQuickDataReady,
    isFullDataReady,
    loadingPhase,
    
    // **OPTIMALIZACE**: Immediate UI ready state
    canShowUI: !!user && isQuickDataReady,
    
    // **RYCHLOST**: Progressive content flags
    showQuickStats: isQuickDataReady && (userActivities.length > 0 || !isLoadingActivities),
    showRecentActivity: isQuickDataReady,
    showFullHistory: isFullDataReady,
    showAdvancedFeatures: isFullDataReady,
    
    // **OPTIMALIZACE**: Computed stats
    totalActivities: userActivities.length + quickFunctionHistory.length,
    hasAnyData: userActivities.length > 0 || quickFunctionHistory.length > 0,
    isNewUser: (userActivities.length + quickFunctionHistory.length) < 3,
  }), [
    isAuthLoading,
    isQuickDataReady,
    isFullDataReady,
    loadingPhase,
    user,
    userActivities.length,
    quickFunctionHistory.length,
    isLoadingActivities
  ]);

  // **OPTIMALIZACE**: Optimized data loading functions
  const optimizedActions = useMemo(() => ({
    // **RYCHLOST**: Prioritní refresh pro kritická data
    refreshQuickData: async () => {
      if (!user) return;
      setIsQuickDataReady(false);
      await loadActivitiesWithCache(user.id);
      setIsQuickDataReady(true);
    },
    
    // **OPTIMALIZACE**: Background refresh pro nekritická data
    refreshFullData: async () => {
      if (!user) return;
      Promise.all([
        loadHistoryWithCache(user.id),
        // Ostatní data...
      ]).catch(console.error);
    },
    
    // **RYCHLOST**: Force reload všech dat
    forceRefresh: async () => {
      if (!user) return;
      setIsQuickDataReady(false);
      setIsFullDataReady(false);
      setLoadingPhase('quick');
      
      // Invalidace cache
      cacheHelpers.invalidateUserActivities(user.id);
      cacheHelpers.invalidateQuickFunctionHistory(user.id);
      
      // Reload
      await Promise.all([
        loadActivitiesWithCache(user.id),
        loadHistoryWithCache(user.id),
      ]);
      
      setIsQuickDataReady(true);
      setIsFullDataReady(true);
      setLoadingPhase('complete');
    }
  }), [user, loadActivitiesWithCache, loadHistoryWithCache, cacheHelpers]);

  return {
    // **OPTIMALIZACE**: All original hooks
    ...authHook,
    ...activitiesHook,
    ...userDataHook,
    
    // **RYCHLOST**: Enhanced loading states
    ...dashboardState,
    
    // **OPTIMALIZACE**: Optimized actions
    ...optimizedActions,
  };
}; 