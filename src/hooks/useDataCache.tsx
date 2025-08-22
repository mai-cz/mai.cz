import { useState, useRef, useCallback } from 'react';

// **OPTIMALIZACE**: In-memory cache pro rychlejší načítání
interface CacheEntry {
  data: any;
  timestamp: number;
  ttl: number; // Time to live v milisekundách
}

interface DataCache {
  [key: string]: CacheEntry;
}

const CACHE_TTL = {
  USER_DATA: 5 * 60 * 1000,      // 5 minut
  ACTIVITIES: 2 * 60 * 1000,     // 2 minuty 
  HISTORY: 60 * 60 * 1000,       // 60 minut - prodlouženo pro globální cache historie AI grafik
  FILES: 10 * 60 * 1000,         // 10 minut
  URLS: 10 * 60 * 1000,          // 10 minut
  TEXTS: 10 * 60 * 1000,         // 10 minut
  ONBOARDING: 30 * 60 * 1000,    // 30 minut
};

export const useDataCache = () => {
  const cache = useRef<DataCache>({});
  const [cacheHits, setCacheHits] = useState(0);
  const [cacheMisses, setCacheMisses] = useState(0);

  // **OPTIMALIZACE**: Získej data z cache nebo načti nová
  const getCachedData = useCallback((key: string, fetchFn: () => Promise<any>, ttl: number = 5 * 60 * 1000) => {
    const now = Date.now();
    const cacheEntry = cache.current[key];

    // **RYCHLOST**: Zkontroluj cache hit
    if (cacheEntry && (now - cacheEntry.timestamp) < cacheEntry.ttl) {
      setCacheHits(prev => prev + 1);
      return Promise.resolve(cacheEntry.data);
    }

    // **RYCHLOST**: Cache miss - načti nová data
    setCacheMisses(prev => prev + 1);
    return fetchFn().then(data => {
      cache.current[key] = {
        data,
        timestamp: now,
        ttl
      };
      return data;
    }).catch(error => {
      // **OPTIMALIZACE**: Při chybě zkus vrátit stará cached data jako fallback
      if (cacheEntry?.data) {
        console.warn(`Fetch failed for ${key}, using stale cache data:`, error);
        return cacheEntry.data;
      }
      throw error;
    });
  }, []);

  // **OPTIMALIZACE**: Invalidace cache
  const invalidateCache = useCallback((key?: string) => {
    if (key) {
      delete cache.current[key];
    } else {
      cache.current = {};
    }
  }, []);

  // **OPTIMALIZACE**: Preload data do cache
  const preloadData = useCallback((key: string, fetchFn: () => Promise<any>, ttl: number = 5 * 60 * 1000) => {
    const now = Date.now();
    const cacheEntry = cache.current[key];

    // Jen pokud nejsou cached data nebo jsou starší než polovina TTL
    if (!cacheEntry || (now - cacheEntry.timestamp) > (cacheEntry.ttl / 2)) {
      fetchFn().then(data => {
        cache.current[key] = {
          data,
          timestamp: now,
          ttl
        };
      }).catch(error => {
        console.warn(`Preload failed for ${key}:`, error);
      });
    }
  }, []);

  // **OPTIMALIZACE**: Vyčisti staré cache entries
  const cleanupCache = useCallback(() => {
    const now = Date.now();
    const keysToDelete: string[] = [];

    for (const [key, entry] of Object.entries(cache.current)) {
      if ((now - entry.timestamp) > entry.ttl) {
        keysToDelete.push(key);
      }
    }

    keysToDelete.forEach(key => {
      delete cache.current[key];
    });

    return keysToDelete.length;
  }, []);

  // **OPTIMALIZACE**: Cache helpers pro běžné operace
  const cacheHelpers = {
    userActivities: (userId: string, fetchFn: () => Promise<any>) => 
      getCachedData(`activities_${userId}`, fetchFn, CACHE_TTL.ACTIVITIES),
    
    quickFunctionHistory: (userId: string, fetchFn: () => Promise<any>) => 
      getCachedData(`history_${userId}`, fetchFn, CACHE_TTL.HISTORY),
    
    // **NOVĚ**: Speciální cache pro AI grafik historii s 60min TTL
    grafikHistory: (userId: string, page: number, fetchFn: () => Promise<any>) => 
      getCachedData(`grafik_history_${userId}_page_${page}`, fetchFn, CACHE_TTL.HISTORY),
    
    userFiles: (userId: string, fetchFn: () => Promise<any>) => 
      getCachedData(`files_${userId}`, fetchFn, CACHE_TTL.FILES),
    
    userUrls: (userId: string, fetchFn: () => Promise<any>) => 
      getCachedData(`urls_${userId}`, fetchFn, CACHE_TTL.URLS),
    
    userTexts: (userId: string, fetchFn: () => Promise<any>) => 
      getCachedData(`texts_${userId}`, fetchFn, CACHE_TTL.TEXTS),
    
    userOnboarding: (userId: string, fetchFn: () => Promise<any>) => 
      getCachedData(`onboarding_${userId}`, fetchFn, CACHE_TTL.ONBOARDING),
    
    // **OPTIMALIZACE**: Invalidace helpers
    invalidateUserActivities: (userId: string) => invalidateCache(`activities_${userId}`),
    invalidateQuickFunctionHistory: (userId: string) => invalidateCache(`history_${userId}`),
    invalidateGrafikHistory: (userId: string) => {
      // Invalidace všech stránek grafik historie
      const keysToDelete = Object.keys(cache.current).filter(key => 
        key.startsWith(`grafik_history_${userId}_page_`)
      );
      keysToDelete.forEach(key => invalidateCache(key));
    },
    invalidateUserFiles: (userId: string) => invalidateCache(`files_${userId}`),
    invalidateUserUrls: (userId: string) => invalidateCache(`urls_${userId}`),
    invalidateUserTexts: (userId: string) => invalidateCache(`texts_${userId}`),
    invalidateUserOnboarding: (userId: string) => invalidateCache(`onboarding_${userId}`),
  };

  return {
    getCachedData,
    invalidateCache,
    preloadData,
    cleanupCache,
    cacheHelpers,
    
    // **OPTIMALIZACE**: Cache statistiky pro debugging
    cacheStats: {
      hits: cacheHits,
      misses: cacheMisses,
      hitRate: cacheHits + cacheMisses > 0 ? (cacheHits / (cacheHits + cacheMisses) * 100).toFixed(1) : '0',
      cacheSize: Object.keys(cache.current).length
    }
  };
}; 