import React from 'react';
import { Building2, Target, Eye } from "lucide-react";

interface Competitor {
  name: string;
  description: string;
}

interface CompetitorSection {
  title: string;
  competitors: Competitor[];
}

interface CompetitorAnalysisData {
  directCompetitors: Competitor[];
  indirectCompetitors: Competitor[];
}

interface CompetitorAnalysisCardProps {
  data: CompetitorAnalysisData;
  className?: string;
}

export const parseCompetitorsFromText = (text: string): CompetitorAnalysisData | null => {
  if (!text || text.trim().length === 0) return null;

  const data: CompetitorAnalysisData = {
    directCompetitors: [],
    indirectCompetitors: []
  };

  // Parsování přímých konkurentů
  const directPatterns = [
    /přímí konkurenti[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i,
    /direct competitors[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i,
    /hlavní konkurenti[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i
  ];

  for (const pattern of directPatterns) {
    const match = text.match(pattern);
    if (match) {
      const competitors = match[1]
        .split(/\n/)
        .map(line => line.trim().replace(/^[\*\-•]\s*/, '').trim())
        .filter(line => line.length > 0)
        .map(line => {
          const parts = line.split(/:\s*|–\s*|-\s*/);
          return {
            name: parts[0].trim(),
            description: parts.slice(1).join(' ').trim() || 'Přímý konkurent'
          };
        });
      
      data.directCompetitors = competitors;
      break;
    }
  }

  // Parsování nepřímých konkurentů
  const indirectPatterns = [
    /nepřímí konkurenti[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i,
    /indirect competitors[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i,
    /vedlejší konkurenti[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i
  ];

  for (const pattern of indirectPatterns) {
    const match = text.match(pattern);
    if (match) {
      const competitors = match[1]
        .split(/\n/)
        .map(line => line.trim().replace(/^[\*\-•]\s*/, '').trim())
        .filter(line => line.length > 0)
        .map(line => {
          const parts = line.split(/:\s*|–\s*|-\s*/);
          return {
            name: parts[0].trim(),
            description: parts.slice(1).join(' ').trim() || 'Nepřímý konkurent'
          };
        });
      
      data.indirectCompetitors = competitors;
      break;
    }
  }

  // Pokud máme alespoň nějaké konkurenty, považujeme to za validní
  const hasCompetitors = data.directCompetitors.length > 0 || data.indirectCompetitors.length > 0;
  return hasCompetitors ? data : null;
};

export const removeCompetitorsFromText = (text: string): string => {
  if (!text) return text;
  
  let cleaned = text;
  
  // Odstraníme sekce s konkurenty
  const patterns = [
    /přímí konkurenti[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /direct competitors[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /hlavní konkurenti[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /nepřímí konkurenti[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /indirect competitors[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /vedlejší konkurenti[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi,
    /konkurenční analýza/gi,
    /competitor analysis/gi
  ];

  patterns.forEach(pattern => {
    cleaned = cleaned.replace(pattern, '');
  });

  // Vyčistíme prázdné řádky
  cleaned = cleaned.replace(/\n\s*\n\s*\n/g, '\n\n').trim();
  
  return cleaned;
};

export const CompetitorAnalysisCard: React.FC<CompetitorAnalysisCardProps> = ({ data, className = '' }) => {
  const sections: CompetitorSection[] = [
    {
      title: 'Přímí konkurenti',
      competitors: data.directCompetitors || []
    },
    {
      title: 'Nepřímí konkurenti',
      competitors: data.indirectCompetitors || []
    }
  ].filter(section => section.competitors.length > 0);

  if (sections.length === 0) return null;

  return (
    <div className={`space-y-8 ${className}`}>
      {/* Simple Header */}
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
          Konkurenční Analýza
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          Přehled přímých a nepřímých konkurentů na trhu
        </p>
      </div>

      {/* Clean Sections */}
      <div className="space-y-8">
        {sections.map((section, index) => (
          <div key={index} className="space-y-4">
            <div className="flex items-center gap-3">
              <div className={`${index === 0 ? 'text-red-600 dark:text-red-400' : 'text-orange-600 dark:text-orange-400'}`}>
                {index === 0 ? <Target className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </div>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {section.title}
              </h4>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {section.competitors.length}
              </span>
            </div>

            <div className="space-y-3">
              {section.competitors.map((competitor, compIndex) => (
                <div key={compIndex} className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-start gap-3">
                    <Building2 className="h-4 w-4 text-slate-500 dark:text-slate-400 mt-1" />
                    <div className="flex-1 min-w-0">
                      <h5 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                        {competitor.name}
                      </h5>
                      <p 
                        className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed"
                        dangerouslySetInnerHTML={{ 
                          __html: competitor.description.replace(/\*\*(.*?)\*\*/g, '<strong class="font-medium text-slate-900 dark:text-slate-200">$1</strong>') 
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}; 