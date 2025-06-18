import React from 'react';
import { Brain } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AgentLoadingProps {
  className?: string;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const AgentLoading = ({ 
  className,
  message = "Načítám váš dashboard...",
  size = 'md'
}: AgentLoadingProps) => {
  const sizeClasses = {
    sm: {
      container: 'w-20 h-20',
      brain: 'w-6 h-6',
      text: 'text-sm',
      dots: 'w-1.5 h-1.5'
    },
    md: {
      container: 'w-28 h-28',
      brain: 'w-8 h-8',
      text: 'text-base',
      dots: 'w-2 h-2'
    },
    lg: {
      container: 'w-36 h-36',
      brain: 'w-12 h-12',
      text: 'text-lg',
      dots: 'w-2.5 h-2.5'
    }
  };

  const currentSize = sizeClasses[size];

  return (
    <div className={cn("flex flex-col items-center justify-center space-y-8", className)}>
      {/* Professional agent illustration */}
      <div className="relative">
        {/* Main container with subtle gradient */}
        <div className={cn(
          "relative rounded-full bg-gradient-to-br from-muted/50 to-muted border border-border flex items-center justify-center shadow-sm",
          "transition-all duration-1000 ease-in-out",
          currentSize.container
        )}>
          {/* Rotating border ring */}
          <div className={cn(
            "absolute inset-0 rounded-full",
            "bg-gradient-to-r from-agent-purple/20 via-agent-blue/20 to-agent-purple/20",
            "animate-spin opacity-60",
            currentSize.container
          )} style={{ animationDuration: '3s' }}>
            <div className="absolute inset-1 rounded-full bg-background"></div>
          </div>

          {/* Central brain icon */}
          <div className="relative z-10">
            <Brain 
              className={cn(
                "text-muted-foreground transition-colors duration-1000",
                currentSize.brain
              )} 
              strokeWidth={1.5}
            />
          </div>

          {/* Subtle pulse indicator */}
          <div className={cn(
            "absolute inset-0 rounded-full border-2 border-agent-blue/10 animate-ping",
            currentSize.container
          )} style={{ animationDuration: '2s' }}></div>
        </div>

        {/* Orbiting dots */}
        <div className={cn(
          "absolute inset-0 rounded-full animate-spin",
          currentSize.container
        )} style={{ animationDuration: '8s' }}>
          <div className="absolute top-0 left-1/2 w-1 h-1 bg-agent-purple/40 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className={cn(
          "absolute inset-0 rounded-full animate-spin",
          currentSize.container
        )} style={{ animationDuration: '12s', animationDirection: 'reverse' }}>
          <div className="absolute top-1/3 right-0 w-1 h-1 bg-agent-blue/40 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
        </div>
      </div>

      {/* Loading message */}
      <div className="text-center space-y-3">
        <p className={cn(
          "font-medium text-foreground",
          currentSize.text
        )}>
          {message}
        </p>
        
        {/* Minimalist loading dots */}
        <div className="flex justify-center space-x-1.5">
          <div className={cn(
            "bg-muted-foreground rounded-full animate-pulse",
            currentSize.dots
          )} style={{ animationDelay: '0s', animationDuration: '1.4s' }}></div>
          <div className={cn(
            "bg-muted-foreground rounded-full animate-pulse",
            currentSize.dots
          )} style={{ animationDelay: '0.2s', animationDuration: '1.4s' }}></div>
          <div className={cn(
            "bg-muted-foreground rounded-full animate-pulse",
            currentSize.dots
          )} style={{ animationDelay: '0.4s', animationDuration: '1.4s' }}></div>
        </div>
      </div>
    </div>
  );
}; 