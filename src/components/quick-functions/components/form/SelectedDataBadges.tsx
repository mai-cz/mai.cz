import React from 'react';
import { Badge } from '../../../ui/badge';
import { File, LinkIcon, Type, X } from 'lucide-react';
import { modalClasses } from '@/lib/theme-colors';

interface SelectedDataBadgesProps {
  selectedData: string[];
  onRemoveData: (index: number) => void;
}

/**
 * Selected data badges component showing selected files, URLs and texts
 * Extracted from QuickFunctionSlidePanel.tsx for better modularity
 */
export const SelectedDataBadges: React.FC<SelectedDataBadgesProps> = ({
  selectedData,
  onRemoveData
}) => {
  if (selectedData.length === 0) {
    return null;
  }

  return (
    <div className="mb-4">
      <p className={`text-xs ${modalClasses.contentMuted} mb-2 font-medium`}>
        Vybraná data:
      </p>
      <div className="flex flex-wrap gap-2">
        {selectedData.map((item, index) => {
          const [dataType, id] = item.split(':');
          return (
            <Badge 
              key={index} 
              variant="secondary" 
              className={`flex items-center gap-1 ${modalClasses.statusInfo} hover:opacity-80 transition-colors`}
            >
              {dataType === 'file' && <File className="h-3 w-3" />}
              {dataType === 'url' && <LinkIcon className="h-3 w-3" />}
              {dataType === 'text' && <Type className="h-3 w-3" />}
              <span className="text-xs">{dataType}</span>
              <button
                onClick={() => onRemoveData(index)}
                className="ml-1 hover:text-destructive transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          );
        })}
      </div>
    </div>
  );
};