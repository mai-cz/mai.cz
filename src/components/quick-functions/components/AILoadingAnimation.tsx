import React from 'react';
import { 
  Brain, Car, MessageSquare, Edit3, Eye, Sparkles, Zap, Check
} from 'lucide-react';
import { modalClasses, getStatusIconClass } from '@/lib/theme-colors';
import { AILoadingAnimationProps, LoadingStep, AUTO_MOTO_FUNCTION_TYPES } from '../types/panel-types';

/**
 * Professional loading animation component with auto/moto specific animation
 * Extracted from QuickFunctionSlidePanel.tsx for better organization
 */
export const AILoadingAnimation: React.FC<AILoadingAnimationProps> = ({ type, currentStep }) => {
  // Check if this is auto/moto category function
  const isAutoMoto = AUTO_MOTO_FUNCTION_TYPES.includes(type as any);

  const steps: LoadingStep[] = isAutoMoto ? [
    { icon: Brain, text: "Analyzuji vozidlo a požadavek...", color: "text-blue-500" },
    { icon: Car, text: "Aplikuji automotive AI...", color: "text-purple-500" },
    { icon: MessageSquare, text: "Generuji obsah...", color: "text-green-500" },
    { icon: Edit3, text: "Optimalizuji pro trh...", color: "text-orange-500" },
    { icon: Eye, text: "Kontroluji a finalizuji...", color: "text-cyan-500" }
  ] : [
    { icon: Brain, text: "Analyzuji váš požadavek...", color: "text-blue-500" },
    { icon: Sparkles, text: "Aplikuji AI algoritmy...", color: "text-purple-500" },
    { icon: MessageSquare, text: "Generuji obsah...", color: "text-green-500" },
    { icon: Edit3, text: "Optimalizuji výsledek...", color: "text-orange-500" },
    { icon: Eye, text: "Finalizuji a kontroluji...", color: "text-cyan-500" }
  ];

  return (
    <div className={modalClasses.loadingContainer}>
      {/* Main loading animation */}
      <div className="relative">
        {isAutoMoto ? (
          // Special zen car/motorcycle animation for auto/moto category
          <div className="relative w-20 h-20">
            {/* Outer zen circle */}
            <div className="w-20 h-20 border-2 border-slate-200 dark:border-slate-700 rounded-full opacity-30"></div>
            {/* Animated circle */}
            <div className="absolute top-0 left-0 w-20 h-20 border-2 border-blue-400 dark:border-blue-500 rounded-full animate-spin border-t-transparent"></div>
            {/* Inner car icon with zen animation */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Car className="w-6 h-6 text-blue-500 dark:text-blue-400 animate-pulse" />
            </div>
            {/* Zen dots around */}
            <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-slate-400 dark:bg-slate-500 rounded-full animate-ping delay-75"></div>
            <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-slate-400 dark:bg-slate-500 rounded-full animate-ping delay-150"></div>
            <div className="absolute left-1 top-1/2 transform -translate-y-1/2 w-1 h-1 bg-slate-400 dark:bg-slate-500 rounded-full animate-ping delay-300"></div>
            <div className="absolute right-1 top-1/2 transform -translate-y-1/2 w-1 h-1 bg-slate-400 dark:bg-slate-500 rounded-full animate-ping delay-500"></div>
          </div>
        ) : (
          // Default animation for other categories
          <div className="relative">
            <div className="w-20 h-20 border-4 border-border rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-primary rounded-full animate-spin border-t-transparent"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Zap className={`w-6 h-6 ${modalClasses.loadingSpinner} animate-pulse`} />
            </div>
          </div>
        )}
      </div>

      {/* Progress steps */}
      <div className="space-y-3 w-full max-w-sm">
        {steps.map((step, index) => {
          const IconComponent = step.icon;
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          
          return (
            <div 
              key={index}
              className={`flex items-center space-x-3 p-2 rounded-lg transition-all duration-500 ${
                isActive 
                  ? `${modalClasses.statusInfo} scale-105` 
                  : isCompleted 
                    ? `${modalClasses.statusSuccess} opacity-60`
                    : `${modalClasses.section} opacity-40`
              }`}
            >
              <div className={`p-1.5 rounded-full ${
                isActive 
                  ? 'bg-blue-100 dark:bg-blue-900/30' 
                  : isCompleted 
                    ? 'bg-green-100 dark:bg-green-900/30' 
                    : 'bg-muted'
              }`}>
                <IconComponent className={`w-3 h-3 ${
                  isActive 
                    ? getStatusIconClass('info') 
                    : isCompleted 
                      ? getStatusIconClass('success') 
                      : modalClasses.contentMuted
                } ${isActive ? 'animate-pulse' : ''}`} />
              </div>
              <span className={`text-xs font-medium ${
                isActive 
                  ? modalClasses.contentText 
                  : isCompleted 
                    ? 'text-green-700 dark:text-green-300' 
                    : modalClasses.contentMuted
              }`}>
                {step.text}
              </span>
              {isCompleted && (
                <Check className="w-3 h-3 text-green-600 dark:text-green-400 ml-auto" />
              )}
            </div>
          );
        })}
      </div>

      {/* Type-specific message */}
      <div className="text-center space-y-2">
        <p className={`text-sm font-semibold ${modalClasses.contentText}`}>
          {type === 'email' && 'Připravuji profesionální emailovou odpověď'}
          {type === 'linkedin-post' && 'Vytvářím poutavý LinkedIn příspěvek'}
          {type === 'sms-message' && 'Sestavuji stručnou SMS zprávu'}
          {type === 'newsletter' && 'Designuji kreatativní newsletter'}
          {type === 'ad-image-generator' && 'Generuji reklamní obrázek pomocí AI'}
          {isAutoMoto && type === 'pricing-estimation' && 'Analyzuji cenu a stav vozidla pomocí AI'}
          {isAutoMoto && type === 'vehicle-listing' && 'Vytvářím atraktivní inzerát vozidla'}
          {isAutoMoto && type === 'technical-description' && 'Připravuji odborný technický popis'}
          {isAutoMoto && !['pricing-estimation', 'vehicle-listing', 'technical-description'].includes(type) && 'Generuji automotive obsah pomocí AI'}
          {!isAutoMoto && !['email', 'linkedin-post', 'sms-message', 'newsletter', 'ad-image-generator'].includes(type) && 'Generuji váš obsah pomocí AI'}
        </p>
        <p className={`text-xs ${modalClasses.contentMuted}`}>
          {isAutoMoto ? 'Specializované AI modely pro automotive sektor' : 'Využíváme nejmodernější AI modely pro optimální výsledky'}
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-sm">
        <div className={modalClasses.loadingProgressBg}>
          <div 
            className={modalClasses.loadingProgress}
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
        <p className={`text-xs ${modalClasses.contentMuted} mt-1 text-center`}>
          {Math.round(((currentStep + 1) / steps.length) * 100)}% dokončeno
        </p>
      </div>
    </div>
  );
};