import React from 'react';
import { AgentLoading } from './agent-loading';
import { cn } from '@/lib/utils';

interface DashboardLoadingProps {
  className?: string;
  message?: string;
}

export const DashboardLoading = ({ 
  className,
  message = "Načítám váš dashboard..."
}: DashboardLoadingProps) => {
  return (
    <div className={cn(
      "fixed inset-0 z-50 flex items-center justify-center",
      "bg-background",
      className
    )}>
      {/* Subtle background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Very subtle gradient overlay */}
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-muted/30 to-muted/50 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2 opacity-50"></div>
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