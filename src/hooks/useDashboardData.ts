import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';

export interface UploadedFile {
  name: string;
  path: string;
  size: number;
  type: string;
  created_at: string;
  id: string;
}

export interface UserUrl {
  id: string;
  url: string;
  title?: string;
  description?: string;
  content?: string;
  status: string;
  created_at: string;
}

export interface UserText {
  id: string;
  title: string;
  content: string;
  created_at: string;
}

export interface UserActivity {
  id: string;
  type: string;
  description: string;
  created_at: string;
  metadata?: any;
}

export interface QuickFunctionHistory {
  id: string;
  function_type: string;
  prompt: string;
  result: string;
  created_at: string;
  metadata?: any;
}

interface DashboardDataState {
  uploadedFiles: UploadedFile[];
  userUrls: UserUrl[];
  userTexts: UserText[];
  userActivities: UserActivity[];
  quickFunctionHistory: QuickFunctionHistory[];
  isLoadingFiles: boolean;
  isLoadingUrls: boolean;
  isLoadingTexts: boolean;
  isLoadingActivities: boolean;
  isLoadingHistory: boolean;
}

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
const dataCache = new Map();

export const useDashboardData = (userId: string | null) => {
  const [state, setState] = useState<DashboardDataState>({
    uploadedFiles: [],
    userUrls: [],
    userTexts: [],
    userActivities: [],
    quickFunctionHistory: [],
    isLoadingFiles: false,
    isLoadingUrls: false,
    isLoadingTexts: false,
    isLoadingActivities: false,
    isLoadingHistory: false,
  });

  const getCachedData = useCallback((key: string) => {
    const cached = dataCache.get(key);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }
    return null;
  }, []);

  const setCachedData = useCallback((key: string, data: any) => {
    dataCache.set(key, {
      data,
      timestamp: Date.now()
    });
  }, []);

  const loadUserFiles = useCallback(async (userId: string) => {
    const cacheKey = `files_${userId}`;
    const cached = getCachedData(cacheKey);
    if (cached) {
      setState(prev => ({ ...prev, uploadedFiles: cached }));
      return;
    }

    setState(prev => ({ ...prev, isLoadingFiles: true }));
    try {
      const { data, error } = await supabase
        .from('user_uploads')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const files = data || [];
      setCachedData(cacheKey, files);
      setState(prev => ({ ...prev, uploadedFiles: files }));
    } catch (error) {
      console.error('Error loading files:', error);
    } finally {
      setState(prev => ({ ...prev, isLoadingFiles: false }));
    }
  }, [getCachedData, setCachedData]);

  const loadUserUrls = useCallback(async (userId: string) => {
    const cacheKey = `urls_${userId}`;
    const cached = getCachedData(cacheKey);
    if (cached) {
      setState(prev => ({ ...prev, userUrls: cached }));
      return;
    }

    setState(prev => ({ ...prev, isLoadingUrls: true }));
    try {
      const { data, error } = await supabase
        .from('user_urls')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const urls = data || [];
      setCachedData(cacheKey, urls);
      setState(prev => ({ ...prev, userUrls: urls }));
    } catch (error) {
      console.error('Error loading URLs:', error);
    } finally {
      setState(prev => ({ ...prev, isLoadingUrls: false }));
    }
  }, [getCachedData, setCachedData]);

  const loadUserTexts = useCallback(async (userId: string) => {
    const cacheKey = `texts_${userId}`;
    const cached = getCachedData(cacheKey);
    if (cached) {
      setState(prev => ({ ...prev, userTexts: cached }));
      return;
    }

    setState(prev => ({ ...prev, isLoadingTexts: true }));
    try {
      const { data, error } = await supabase
        .from('user_texts')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const texts = data || [];
      setCachedData(cacheKey, texts);
      setState(prev => ({ ...prev, userTexts: texts }));
    } catch (error) {
      console.error('Error loading texts:', error);
    } finally {
      setState(prev => ({ ...prev, isLoadingTexts: false }));
    }
  }, [getCachedData, setCachedData]);

  const loadUserActivities = useCallback(async (userId: string) => {
    const cacheKey = `activities_${userId}`;
    const cached = getCachedData(cacheKey);
    if (cached) {
      setState(prev => ({ ...prev, userActivities: cached }));
      return;
    }

    setState(prev => ({ ...prev, isLoadingActivities: true }));
    try {
      const { data, error } = await supabase
        .from('user_activities')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(20); // Limit to most recent activities

      if (error) throw error;

      const activities = data || [];
      setCachedData(cacheKey, activities);
      setState(prev => ({ ...prev, userActivities: activities }));
    } catch (error) {
      console.error('Error loading activities:', error);
    } finally {
      setState(prev => ({ ...prev, isLoadingActivities: false }));
    }
  }, [getCachedData, setCachedData]);

  const loadQuickFunctionHistory = useCallback(async (userId: string) => {
    const cacheKey = `history_${userId}`;
    const cached = getCachedData(cacheKey);
    if (cached) {
      setState(prev => ({ ...prev, quickFunctionHistory: cached }));
      return;
    }

    setState(prev => ({ ...prev, isLoadingHistory: true }));
    try {
      const { data, error } = await supabase
        .from('quick_function_history')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(20); // Limit to most recent history

      if (error) throw error;

      const history = data || [];
      setCachedData(cacheKey, history);
      setState(prev => ({ ...prev, quickFunctionHistory: history }));
    } catch (error) {
      console.error('Error loading quick function history:', error);
    } finally {
      setState(prev => ({ ...prev, isLoadingHistory: false }));
    }
  }, [getCachedData, setCachedData]);

  // Invalidate cache when needed
  const invalidateCache = useCallback((keys?: string[]) => {
    if (keys) {
      keys.forEach(key => dataCache.delete(key));
    } else {
      dataCache.clear();
    }
  }, []);

  return {
    ...state,
    loadUserFiles,
    loadUserUrls,
    loadUserTexts,
    loadUserActivities,
    loadQuickFunctionHistory,
    invalidateCache,
  };
}; 