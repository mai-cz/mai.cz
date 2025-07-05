import React from 'react';
import { Users, Target, TrendingUp, DollarSign, Heart, Briefcase, Home } from "lucide-react";

interface MarketSegment {
  name: string;
  percentage: string;
  description: string;
  budget?: string;
}

interface CustomerPersona {
  name: string;
  description: string;
  budget?: string;
}

interface TargetMarketData {
  segments?: MarketSegment[];
  personas?: CustomerPersona[];
  painPoints?: string[];
  needs?: string[];
  buyingBehavior?: string[];
  marketSize?: string;
}

interface TargetMarketCardProps {
  data: TargetMarketData;
  className?: string;
}

export const parseTargetMarketFromText = (text: string): TargetMarketData | null => {
  if (!text || text.trim().length === 0) return null;

  const data: TargetMarketData = {};

  // Parsování segmentů trhu
  const segmentPattern = /target segments?[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i;
  const segmentMatch = text.match(segmentPattern);
  if (segmentMatch) {
    const segments = segmentMatch[1]
      .split(/\n/)
      .map(line => line.trim().replace(/^[\*\-•]\s*/, '').trim())
      .filter(line => line.length > 0)
      .map(line => {
        const percentageMatch = line.match(/\((\d+%)\)/);
        const percentage = percentageMatch ? percentageMatch[1] : '';
        const nameAndDesc = line.replace(/\(\d+%\)/, '').split(/:\s*|–\s*|-\s*/);
        
        return {
          name: nameAndDesc[0].trim(),
          percentage: percentage,
          description: nameAndDesc.slice(1).join(' ').trim() || 'Cílový segment',
          budget: undefined
        };
      });
    
    if (segments.length > 0) {
      data.segments = segments;
    }
  }

  // Parsování customer personas
  const personaPattern = /customer personas?[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i;
  const personaMatch = text.match(personaPattern);
  if (personaMatch) {
    const personas = personaMatch[1]
      .split(/\n/)
      .map(line => line.trim().replace(/^[\*\-•]\s*/, '').trim())
      .filter(line => line.length > 0)
      .map(line => {
        const parts = line.split(/:\s*|–\s*|-\s*/);
        return {
          name: parts[0].trim(),
          description: parts.slice(1).join(' ').trim() || 'Customer persona',
          budget: undefined
        };
      });
    
    if (personas.length > 0) {
      data.personas = personas;
    }
  }

  // Parsování pain points
  const painPattern = /pain points?[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i;
  const painMatch = text.match(painPattern);
  if (painMatch) {
    const painPoints = painMatch[1]
      .split(/\n/)
      .map(line => line.trim().replace(/^[\*\-•]\s*/, '').trim())
      .filter(line => line.length > 0);
    
    if (painPoints.length > 0) {
      data.painPoints = painPoints;
    }
  }

  // Parsování needs
  const needsPattern = /needs?[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i;
  const needsMatch = text.match(needsPattern);
  if (needsMatch) {
    const needs = needsMatch[1]
      .split(/\n/)
      .map(line => line.trim().replace(/^[\*\-•]\s*/, '').trim())
      .filter(line => line.length > 0);
    
    if (needs.length > 0) {
      data.needs = needs;
    }
  }

  // Parsování buying behavior
  const behaviorPattern = /buying behavior[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i;
  const behaviorMatch = text.match(behaviorPattern);
  if (behaviorMatch) {
    const buyingBehavior = behaviorMatch[1]
      .split(/\n/)
      .map(line => line.trim().replace(/^[\*\-•]\s*/, '').trim())
      .filter(line => line.length > 0);
    
    if (buyingBehavior.length > 0) {
      data.buyingBehavior = buyingBehavior;
    }
  }

  // Parsování market size
  const sizePattern = /market size[:\s]*([^\n]+)/i;
  const sizeMatch = text.match(sizePattern);
  if (sizeMatch) {
    data.marketSize = sizeMatch[1].trim();
  }

  // Pokud máme alespoň nějaká data, považujeme to za validní
  const hasData = Object.values(data).some(value => 
    value && (Array.isArray(value) ? value.length > 0 : value.trim().length > 0)
  );

  return hasData ? data : null;
};

export const removeTargetMarketFromText = (text: string): string => {
  if (!text) return text;
  
  let cleaned = text;
  
  // Odstraníme sekce target market analýzy
  const patterns = [
    /target segments?[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /customer personas?[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /pain points?[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /needs?[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /buying behavior[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /market size[:\s]*([^\n]+)/gi,
    /target market/gi,
    /analýza cílového trhu/gi
  ];

  patterns.forEach(pattern => {
    cleaned = cleaned.replace(pattern, '');
  });

  // Vyčistíme prázdné řádky
  cleaned = cleaned.replace(/\n\s*\n\s*\n/g, '\n\n').trim();
  
  return cleaned;
};

export const TargetMarketCard: React.FC<TargetMarketCardProps> = ({ data, className = '' }) => {
  // Kontrola, zda máme nějaká data
  const hasData = data.segments?.length || data.personas?.length || data.painPoints?.length || 
                  data.needs?.length || data.buyingBehavior?.length || data.marketSize;

  if (!hasData) return null;

  return (
    <div className={`space-y-8 ${className}`}>
      {/* Simple Header */}
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
          Analýza Cílového Trhu
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          Detailní segmentace a charakteristika cílových zákazníků
        </p>
      </div>

      {/* Market Size */}
      {data.marketSize && (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">Velikost Trhu</h4>
              <p className="text-slate-600 dark:text-slate-400 mt-1">{data.marketSize}</p>
            </div>
          </div>
        </div>
      )}

      {/* Target Segments */}
      {data.segments && data.segments.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Cílové Segmenty
            </h4>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              {data.segments.length}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.segments.map((segment, index) => (
              <div key={index} className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800">
                <div className="flex items-start justify-between mb-3">
                  <h5 className="font-semibold text-slate-900 dark:text-slate-100">
                    {segment.name}
                  </h5>
                  {segment.percentage && (
                    <span className="text-sm px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded">
                      {segment.percentage}
                    </span>
                  )}
                </div>
                <p 
                  className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ 
                    __html: segment.description.replace(/\*\*(.*?)\*\*/g, '<strong class="font-medium text-slate-900 dark:text-slate-200">$1</strong>') 
                  }}
                />
                {segment.budget && (
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium mt-3">
                    <DollarSign className="h-4 w-4" />
                    {segment.budget}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Customer Personas */}
      {data.personas && data.personas.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Users className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Customer Personas
            </h4>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              {data.personas.length}
            </span>
          </div>
          <div className="space-y-3">
            {data.personas.map((persona, index) => (
              <div key={index} className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800">
                <div className="flex items-start justify-between mb-3">
                  <h5 className="font-semibold text-slate-900 dark:text-slate-100">
                    {persona.name}
                  </h5>
                  {persona.budget && (
                    <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
                      <DollarSign className="h-4 w-4" />
                      {persona.budget}
                    </div>
                  )}
                </div>
                <p 
                  className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ 
                    __html: persona.description.replace(/\*\*(.*?)\*\*/g, '<strong class="font-medium text-slate-900 dark:text-slate-200">$1</strong>') 
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pain Points, Needs, and Buying Behavior */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {data.painPoints && data.painPoints.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Heart className="h-4 w-4 text-red-600 dark:text-red-400" />
              <h5 className="font-semibold text-slate-900 dark:text-slate-100">
                Pain Points
              </h5>
            </div>
            <ul className="space-y-2">
              {data.painPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                  <span className="mt-2 w-1 h-1 bg-slate-400 dark:bg-slate-500 rounded-full flex-shrink-0"></span>
                  <span 
                    className="text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{ 
                      __html: point.replace(/\*\*(.*?)\*\*/g, '<strong class="font-medium text-slate-900 dark:text-slate-200">$1</strong>') 
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.needs && data.needs.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Briefcase className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <h5 className="font-semibold text-slate-900 dark:text-slate-100">
                Potřeby
              </h5>
            </div>
            <ul className="space-y-2">
              {data.needs.map((need, index) => (
                <li key={index} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                  <span className="mt-2 w-1 h-1 bg-slate-400 dark:bg-slate-500 rounded-full flex-shrink-0"></span>
                  <span 
                    className="text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{ 
                      __html: need.replace(/\*\*(.*?)\*\*/g, '<strong class="font-medium text-slate-900 dark:text-slate-200">$1</strong>') 
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.buyingBehavior && data.buyingBehavior.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Home className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <h5 className="font-semibold text-slate-900 dark:text-slate-100">
                Nákupní Chování
              </h5>
            </div>
            <ul className="space-y-2">
              {data.buyingBehavior.map((behavior, index) => (
                <li key={index} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                  <span className="mt-2 w-1 h-1 bg-slate-400 dark:bg-slate-500 rounded-full flex-shrink-0"></span>
                  <span 
                    className="text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{ 
                      __html: behavior.replace(/\*\*(.*?)\*\*/g, '<strong class="font-medium text-slate-900 dark:text-slate-200">$1</strong>') 
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}; 