import React from 'react';
import { Database, Plus } from 'lucide-react';
import { Button } from '../../../ui/button';
import { modalClasses, getStatusIconClass } from '@/lib/theme-colors';

interface DataIntegrationHeaderProps {
  selectedDataCount: number;
  showDataSelector: boolean;
  onToggleDataSelector: () => void;
}

/**
 * Data Integration section header component
 * Shows data selection toggle and count
 * Extracted from QuickFunctionSlidePanel.tsx for better modularity
 */
export const DataIntegrationHeader: React.FC<DataIntegrationHeaderProps> = ({
  selectedDataCount,
  showDataSelector,
  onToggleDataSelector
}) => {
  return (
    <div className="flex items-center justify-between mb-4">
      <h3 className={`${modalClasses.sectionTitle} flex items-center gap-2`}>
        <Database className={`h-4 w-4 ${getStatusIconClass('info')}`} />
        Vaše data (volitelné)
      </h3>
      <Button
        variant="outline"
        size="sm"
        onClick={onToggleDataSelector}
        className={`${modalClasses.buttonSecondary} flex items-center gap-2 h-8 px-3`}
      >
        <Plus className="h-3 w-3" />
        {selectedDataCount > 0 ? `Vybráno ${selectedDataCount}` : 'Vybrat'}
      </Button>
    </div>
  );
};