import React from 'react';
import { 
  Building2, 
  Target, 
  Heart, 
  Lightbulb,
  Award,
  Compass,
  Users,
  Globe,
  TrendingUp,
  Shield,
  Star
} from "lucide-react";

interface BrandFoundationData {
  coreBusinessValue?: string;
  uniqueSellingProposition?: string;
  mission?: string;
  vision?: string;
  brandValues?: string[];
  brandPromise?: string;
  competitiveDifferentiation?: string;
  targetAudience?: string;
  businessModel?: string;
}

interface BrandFoundationCardProps {
  data: BrandFoundationData;
}

export const parseBrandFoundationFromText = (text: string): BrandFoundationData | null => {
  if (!text || text.trim().length === 0) return null;

  const data: BrandFoundationData = {};

  // Core Business Value
  const coreBusinessMatch = text.match(/Core Business Value[:\s]*([^•\n]+)/i);
  if (coreBusinessMatch) {
    data.coreBusinessValue = coreBusinessMatch[1].trim().replace(/^\*+\s*/, '');
  }

  // USP (Unique Selling Proposition) 
  const uspMatch = text.match(/USP[^:]*:[:\s]*([^•\n]+)/i);
  if (uspMatch) {
    data.uniqueSellingProposition = uspMatch[1].trim().replace(/^\*+\s*/, '');
  }

  // Mission
  const missionMatch = text.match(/Mission[:\s]*([^•\n]+)/i);
  if (missionMatch) {
    data.mission = missionMatch[1].trim().replace(/^\*+\s*/, '');
  }

  // Vision
  const visionMatch = text.match(/Vision[:\s]*([^•\n]+)/i);
  if (visionMatch) {
    data.vision = visionMatch[1].trim().replace(/^\*+\s*/, '');
  }

  // Brand Values
  const valuesSection = text.match(/Brand Values?[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/i);
  if (valuesSection) {
    const valuesList = valuesSection[1]
      .split(/\n/)
      .map(line => line.trim().replace(/^[\*\-•]\s*/, '').trim())
      .filter(line => line.length > 0);
    data.brandValues = valuesList;
  }

  // Brand Promise
  const promiseMatch = text.match(/Brand Promise[:\s]*([^•\n]+)/i);
  if (promiseMatch) {
    data.brandPromise = promiseMatch[1].trim().replace(/^\*+\s*/, '');
  }

  // Competitive Differentiation
  const differentiationMatch = text.match(/Competitive Differentiation[:\s]*([^•\n]+)/i);
  if (differentiationMatch) {
    data.competitiveDifferentiation = differentiationMatch[1].trim().replace(/^\*+\s*/, '');
  }

  // Target Audience
  const audienceMatch = text.match(/Target Audience[:\s]*([^•\n]+)/i);
  if (audienceMatch) {
    data.targetAudience = audienceMatch[1].trim().replace(/^\*+\s*/, '');
  }

  // Business Model
  const modelMatch = text.match(/Business Model[:\s]*([^•\n]+)/i);
  if (modelMatch) {
    data.businessModel = modelMatch[1].trim().replace(/^\*+\s*/, '');
  }

  // Pokud máme alespoň 3 vlastnosti, považujeme to za validní Brand Foundation
  const validProperties = Object.values(data).filter(val => 
    val && (typeof val === 'string' ? val.trim().length > 0 : val.length > 0)
  ).length;

  return validProperties >= 3 ? data : null;
};

export const removeBrandFoundationFromText = (text: string): string => {
  if (!text) return text;
  
  let cleaned = text;
  
  // Odstraníme sekce Brand Foundation
  cleaned = cleaned.replace(/Core Business Value[:\s]*[^•\n]+/gi, '');
  cleaned = cleaned.replace(/USP[^:]*:[:\s]*[^•\n]+/gi, '');
  cleaned = cleaned.replace(/Mission[:\s]*[^•\n]+/gi, '');
  cleaned = cleaned.replace(/Vision[:\s]*[^•\n]+/gi, '');
  cleaned = cleaned.replace(/Brand Values?[:\s]*\n*((?:[\s]*[\*\-•][\s]*[^\n]+\n*)+)/gi, '');
  cleaned = cleaned.replace(/Brand Promise[:\s]*[^•\n]+/gi, '');
  cleaned = cleaned.replace(/Competitive Differentiation[:\s]*[^•\n]+/gi, '');
  cleaned = cleaned.replace(/Target Audience[:\s]*[^•\n]+/gi, '');
  cleaned = cleaned.replace(/Business Model[:\s]*[^•\n]+/gi, '');
  
  // Vyčistíme prázdné řádky
  cleaned = cleaned.replace(/\n\s*\n\s*\n/g, '\n\n').trim();
  
  return cleaned;
};

export const BrandFoundationCard: React.FC<BrandFoundationCardProps> = ({ data }) => {
  const foundationElements = [
    {
      key: 'coreBusinessValue',
      label: 'Hlavní Hodnota',
      value: data.coreBusinessValue,
      icon: <Heart className="h-4 w-4" />,
      color: 'text-red-600 dark:text-red-400'
    },
    {
      key: 'uniqueSellingProposition',
      label: 'Unikátní Pozice',
      value: data.uniqueSellingProposition,
      icon: <Award className="h-4 w-4" />,
      color: 'text-amber-600 dark:text-amber-400'
    },
    {
      key: 'competitiveDifferentiation',
      label: 'Konkurenční Výhoda',
      value: data.competitiveDifferentiation,
      icon: <TrendingUp className="h-4 w-4" />,
      color: 'text-green-600 dark:text-green-400'
    },
    {
      key: 'mission',
      label: 'Mise',
      value: data.mission,
      icon: <Target className="h-4 w-4" />,
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      key: 'vision',
      label: 'Vize',
      value: data.vision,
      icon: <Lightbulb className="h-4 w-4" />,
      color: 'text-purple-600 dark:text-purple-400'
    },
    {
      key: 'brandPromise',
      label: 'Slib Značky',
      value: data.brandPromise,
      icon: <Shield className="h-4 w-4" />,
      color: 'text-indigo-600 dark:text-indigo-400'
    },
    {
      key: 'targetAudience',
      label: 'Cílová Skupina',
      value: data.targetAudience,
      icon: <Users className="h-4 w-4" />,
      color: 'text-pink-600 dark:text-pink-400'
    },
    {
      key: 'businessModel',
      label: 'Business Model',
      value: data.businessModel,
      icon: <Building2 className="h-4 w-4" />,
      color: 'text-slate-600 dark:text-slate-400'
    }
  ].filter(element => element.value && element.value.trim().length > 0);

  if (foundationElements.length === 0) return null;

  return (
    <div className="space-y-8">
      {/* Simple Header */}
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
          Základ Značky
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          Klíčové elementy identity a pozicionování
        </p>
      </div>

      {/* Clean Element List */}
      <div className="space-y-6">
        {foundationElements.map((element) => (
          <div key={element.key} className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <div className="flex items-start gap-4">
              <div className={`${element.color} mt-1`}>
                {element.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  {element.label}
                </h4>
                <div 
                  className="text-slate-600 dark:text-slate-400 leading-relaxed"
                  dangerouslySetInnerHTML={{ 
                    __html: element.value.replace(/\*\*(.*?)\*\*/g, '<strong class="font-medium text-slate-900 dark:text-slate-200">$1</strong>') 
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Simple Brand Values */}
      {data.brandValues && data.brandValues.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 text-center">
            Hodnoty Značky
          </h4>
          <div className="flex flex-wrap gap-2 justify-center">
            {data.brandValues.map((value, index) => (
              <span 
                key={index}
                className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium"
              >
                {value}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}; 