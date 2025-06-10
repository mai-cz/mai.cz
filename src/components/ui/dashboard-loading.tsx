import React from 'react';
import { AgentLoading } from './agent-loading';
import { cn } from '@/lib/utils';

interface DashboardLoadingProps {
  className?: string;
  message?: string;
  variant?: 'initial' | 'page';
}

export const DashboardLoading = ({ 
  className,
  message = "Načítám váš dashboard...",
  variant = 'initial'
}: DashboardLoadingProps) => {
  if (variant === 'page') {
    return (
      <div className={cn(
        "flex items-center justify-center py-12",
        className
      )}>
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-sm text-gray-600">{message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "fixed inset-0 z-50 flex items-center justify-center",
      "bg-white",
      className
    )}>
      {/* Subtle background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Very subtle gradient overlay */}
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-gray-50 to-gray-100 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2 opacity-50"></div>
      </div>
      
      {/* Main loading content */}
      <div className="relative z-10">
        <AgentLoading 
          size="lg" 
          message={message}
          className="animate-fade-in"
        />
      </div>
    </div>
  );
};

// Fast skeleton loader component for dashboard sections
export const DashboardSkeleton = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header skeleton */}
      <div className="text-center space-y-3">
        <div className="h-8 bg-gray-200 rounded w-64 mx-auto"></div>
        <div className="h-4 bg-gray-200 rounded w-48 mx-auto"></div>
      </div>
      
      {/* Cards skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {[1, 2].map((i) => (
          <div key={i} className="border rounded-lg p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
              <div className="flex-1 space-y-2">
                <div className="h-5 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Stats skeleton */}
      <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-gray-50 rounded-lg p-4 text-center space-y-2">
            <div className="h-8 bg-gray-200 rounded w-12 mx-auto"></div>
            <div className="h-3 bg-gray-200 rounded w-16 mx-auto"></div>
          </div>
        ))}
      </div>
    </div>
  );
}; 