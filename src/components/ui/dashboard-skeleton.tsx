import React from 'react';
import { cn } from '@/lib/utils';

// **OPTIMALIZACE**: Memoized skeleton komponenty pro performance
interface SkeletonProps {
  className?: string;
  animate?: boolean;
}

const BaseSkeleton = React.memo(({ className, animate = true }: SkeletonProps) => (
  <div className={cn(
    "bg-muted rounded",
    animate && "animate-pulse",
    className
  )} />
));

BaseSkeleton.displayName = "BaseSkeleton";

// **RYCHLOST**: Pre-built skeleton komponenty pro dashboard
export const DashboardOverviewSkeleton = React.memo(() => (
  <div className="max-w-4xl mx-auto space-y-8 pt-8">
    {/* Greeting skeleton */}
    <div className="space-y-3">
      <BaseSkeleton className="h-8 w-64" />
      <BaseSkeleton className="h-4 w-96" />
    </div>

    {/* Stats skeleton */}
    <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="p-4 text-center bg-card rounded-xl border">
          <BaseSkeleton className="h-8 w-12 mx-auto mb-2" />
          <BaseSkeleton className="h-3 w-16 mx-auto" />
        </div>
      ))}
    </div>

    {/* Quick actions skeleton */}
    <div className="space-y-4">
      <BaseSkeleton className="h-6 w-32" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="bg-card rounded-xl border p-6">
            <div className="flex items-center gap-4">
              <BaseSkeleton className="w-12 h-12 rounded-xl" />
              <div className="flex-1 space-y-2">
                <BaseSkeleton className="h-5 w-32" />
                <BaseSkeleton className="h-3 w-48" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Recent activities skeleton */}
    <div className="space-y-4">
      <BaseSkeleton className="h-6 w-40" />
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center gap-3 p-3 bg-card rounded-lg border">
            <BaseSkeleton className="w-8 h-8 rounded-full" />
            <div className="flex-1 space-y-1">
              <BaseSkeleton className="h-4 w-48" />
              <BaseSkeleton className="h-3 w-24" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
));

DashboardOverviewSkeleton.displayName = "DashboardOverviewSkeleton";

export const MyDataPageSkeleton = React.memo(() => (
  <div className="space-y-6">
    <BaseSkeleton className="h-8 w-48" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="space-y-4">
          <BaseSkeleton className="h-6 w-32" />
          <div className="space-y-3">
            {[...Array(4)].map((_, j) => (
              <div key={j} className="p-3 bg-card rounded-lg border">
                <BaseSkeleton className="h-4 w-full mb-2" />
                <BaseSkeleton className="h-3 w-24" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
));

MyDataPageSkeleton.displayName = "MyDataPageSkeleton";

export const QuickFunctionsSkeleton = React.memo(() => (
  <div className="space-y-6">
    <div className="space-y-2">
      <BaseSkeleton className="h-8 w-64" />
      <BaseSkeleton className="h-4 w-96" />
    </div>
    
    {/* Categories skeleton */}
    <div className="flex gap-2 overflow-x-auto pb-2">
      {[...Array(5)].map((_, i) => (
        <BaseSkeleton key={i} className="h-8 w-24 flex-shrink-0 rounded-full" />
      ))}
    </div>

    {/* Functions grid skeleton */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-card rounded-lg border p-4">
          <div className="flex items-start gap-3 mb-3">
            <BaseSkeleton className="w-10 h-10 rounded-lg flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <BaseSkeleton className="h-5 w-full" />
              <BaseSkeleton className="h-3 w-3/4" />
            </div>
          </div>
          <BaseSkeleton className="h-3 w-full mb-1" />
          <BaseSkeleton className="h-3 w-2/3" />
        </div>
      ))}
    </div>
  </div>
));

QuickFunctionsSkeleton.displayName = "QuickFunctionsSkeleton";

// **OPTIMALIZACE**: Lightweight skeleton pro rychlé fallbacks
export const MinimalSkeleton = React.memo(({ lines = 3 }: { lines?: number }) => (
  <div className="space-y-3">
    {[...Array(lines)].map((_, i) => (
      <BaseSkeleton key={i} className="h-4 w-full" />
    ))}
  </div>
));

MinimalSkeleton.displayName = "MinimalSkeleton";

// **OPTIMALIZACE**: Export individual skeleton components
export { BaseSkeleton }; 