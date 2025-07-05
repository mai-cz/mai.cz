import React from 'react';
import { TrendingUp, AlertTriangle, Target, Zap } from "lucide-react";

interface SWOTData {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

interface SWOTAnalysisCardProps {
  data: SWOTData;
  className?: string;
}

export const parseSWOTFromText = (text: string): SWOTData | null => {
  if (!text || text.trim().length === 0) return null;

  const data: SWOTData = {
    strengths: [],
    weaknesses: [],
    opportunities: [],
    threats: []
  };

  // Více robustní parsování - 5 různých vzorů
  const patterns = [
    // 1. Tradiční SWOT struktura
    {
      strengths: /strengths[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i,
      weaknesses: /weaknesses[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i,
      opportunities: /opportunities[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i,
      threats: /threats[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i
    },
    // 2. Česká terminologie
    {
      strengths: /silné[^\n]*[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i,
      weaknesses: /slabé[^\n]*[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i,
      opportunities: /příležitosti[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i,
      threats: /hrozby[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i
    },
    // 3. Jednoduché S/W/O/T
    {
      strengths: /^s[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/im,
      weaknesses: /^w[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/im,
      opportunities: /^o[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/im,
      threats: /^t[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/im
    },
    // 4. Řazené seznamy
    {
      strengths: /1\.\s*strengths[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i,
      weaknesses: /2\.\s*weaknesses[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i,
      opportunities: /3\.\s*opportunities[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i,
      threats: /4\.\s*threats[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i
    },
    // 5. Bez odrážek
    {
      strengths: /strengths[:\s]*([^\n]+)/i,
      weaknesses: /weaknesses[:\s]*([^\n]+)/i,
      opportunities: /opportunities[:\s]*([^\n]+)/i,
      threats: /threats[:\s]*([^\n]+)/i
    }
  ];

  // Pokus o parsování každým vzorem
  for (const pattern of patterns) {
    let foundCount = 0;
    
    for (const [key, regex] of Object.entries(pattern)) {
      const match = text.match(regex);
      if (match) {
        const items = match[1]
          .split(/\n/)
          .map(line => line.trim().replace(/^[\*\-•]\s*/, '').trim())
          .filter(line => line.length > 0);
        
        if (items.length > 0) {
          data[key as keyof SWOTData] = items;
          foundCount++;
        }
      }
    }
    
    // Pokud jsme našli alespoň 2 sekce, považujeme to za platný SWOT
    if (foundCount >= 2) {
      return data;
    }
  }

  return null;
};

export const removeSWOTFromText = (text: string): string => {
  if (!text) return text;
  
  let cleaned = text;
  
  // Odstraníme různé formáty SWOT analýzy
  const removalPatterns = [
    /strengths[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /weaknesses[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /opportunities[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /threats[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /silné[^\n]*[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /slabé[^\n]*[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /příležitosti[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /hrozby[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /swot\s*analýza/gi,
    /swot\s*analysis/gi
  ];

  removalPatterns.forEach(pattern => {
    cleaned = cleaned.replace(pattern, '');
  });

  // Vyčistíme prázdné řádky
  cleaned = cleaned.replace(/\n\s*\n\s*\n/g, '\n\n').trim();
  
  return cleaned;
};

export const SWOTAnalysisCard: React.FC<SWOTAnalysisCardProps> = ({ data, className = '' }) => {
  const sections = [
    {
      key: 'strengths',
      title: 'Silné stránky',
      items: data.strengths || [],
      icon: <TrendingUp className="h-4 w-4" />,
      color: 'text-green-600 dark:text-green-400'
    },
    {
      key: 'weaknesses',
      title: 'Slabé stránky',
      items: data.weaknesses || [],
      icon: <AlertTriangle className="h-4 w-4" />,
      color: 'text-red-600 dark:text-red-400'
    },
    {
      key: 'opportunities',
      title: 'Příležitosti',
      items: data.opportunities || [],
      icon: <Target className="h-4 w-4" />,
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      key: 'threats',
      title: 'Hrozby',
      items: data.threats || [],
      icon: <Zap className="h-4 w-4" />,
      color: 'text-orange-600 dark:text-orange-400'
    }
  ];

  const nonEmptySections = sections.filter(section => section.items.length > 0);

  if (nonEmptySections.length === 0) return null;

  return (
    <div className={`space-y-8 ${className}`}>
      {/* Simple Header */}
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
          SWOT Analýza
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          Strategická analýza silných a slabých stránek
        </p>
      </div>

      {/* Clean Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {nonEmptySections.map((section) => (
          <div key={section.key} className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <div className={`${section.color}`}>
                {section.icon}
              </div>
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                {section.title}
              </h4>
              <span className="ml-auto text-sm text-slate-500 dark:text-slate-400">
                {section.items.length}
              </span>
            </div>
            <ul className="space-y-2">
              {section.items.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                  <span className="mt-2 w-1 h-1 bg-slate-400 dark:bg-slate-500 rounded-full flex-shrink-0"></span>
                  <span 
                    className="text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{ 
                      __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="font-medium text-slate-900 dark:text-slate-200">$1</strong>') 
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}; 