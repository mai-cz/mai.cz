import React from 'react';

export const AdminLoading: React.FC = () => {
  return (
    <div className="container py-10 px-4 sm:px-6 lg:px-8">
      {/* Header Skeleton */}
      <div className="mb-10 text-center">
        <div className="h-12 bg-gradient-to-r from-blue-200 to-purple-200 dark:from-blue-800 dark:to-purple-800 rounded-lg animate-pulse mb-4" />
        <div className="h-6 bg-muted rounded mx-auto w-64 animate-pulse" />
      </div>

      {/* Navigation Skeleton */}
      <div className="flex flex-wrap gap-2 mb-8">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-10 bg-muted rounded-lg animate-pulse w-24" />
        ))}
      </div>

      {/* System Health Overview Skeleton */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border-2 rounded-2xl p-6 mb-8">
        <div className="h-8 bg-muted rounded mb-6 w-48 animate-pulse" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="text-center">
              <div className="h-8 bg-muted rounded mb-2 animate-pulse" />
              <div className="h-4 bg-muted rounded mb-2 w-24 mx-auto animate-pulse" />
              <div className="w-3 h-3 bg-muted rounded-full mx-auto animate-pulse" />
            </div>
          ))}
        </div>
      </div>

      {/* Key Metrics Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-card border rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="h-8 bg-muted rounded mb-2 w-16 animate-pulse" />
                <div className="h-4 bg-muted rounded w-32 animate-pulse" />
              </div>
              <div className="h-6 bg-muted rounded w-12 animate-pulse" />
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions & Active Users Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="bg-card border rounded-2xl p-6">
            <div className="h-6 bg-muted rounded mb-4 w-48 animate-pulse" />
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, j) => (
                <div key={j} className="h-12 bg-muted rounded animate-pulse" />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Stats Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="bg-card border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-5 bg-muted rounded w-24 animate-pulse" />
              <div className="h-6 w-6 bg-muted rounded animate-pulse" />
            </div>
            <div className="h-8 bg-muted rounded w-16 animate-pulse" />
          </div>
        ))}
      </div>

      {/* Charts Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-card border rounded-2xl p-6">
            <div className="h-6 bg-muted rounded mb-4 w-48 animate-pulse" />
            <div className="h-64 bg-muted rounded animate-pulse" />
          </div>
        ))}
      </div>

      {/* Activity Summary Skeleton */}
      <div className="bg-card border rounded-2xl p-6 mb-8">
        <div className="h-6 bg-muted rounded mb-4 w-32 animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="text-center p-4 bg-muted/30 rounded-lg">
              <div className="h-10 bg-muted rounded mb-2 w-16 mx-auto animate-pulse" />
              <div className="h-4 bg-muted rounded w-32 mx-auto animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AdminLoadingSimple: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow flex items-center justify-center">
        <div className="text-center space-y-4">
          {/* Spinning loader */}
          <div className="relative">
            <div className="h-16 w-16 border-4 border-gray-200 rounded-full animate-spin border-t-blue-600 mx-auto"></div>
          </div>
          {/* Loading text */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">Načítám admin dashboard</h3>
            <p className="text-muted-foreground">Připravuji statistiky a data...</p>
          </div>
          {/* Progress dots */}
          <div className="flex space-x-1 justify-center">
            <div className="h-2 w-2 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="h-2 w-2 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="h-2 w-2 bg-blue-600 rounded-full animate-bounce"></div>
          </div>
        </div>
      </div>
    </div>
  );
}; 