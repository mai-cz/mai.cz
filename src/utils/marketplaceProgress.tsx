import React from 'react';
import { Progress } from '@/components/ui/progress';

// Import types from the modules
import {
  ScrapingProgress,
  ImageUploadProgress,
  ImageAnalysisProgress
} from '@/modules/marketplace';

interface ProgressIndicatorProps {
  isGenerating: boolean;
  scrapingProgress: ScrapingProgress | null;
  uploadProgress: ImageUploadProgress[];
  analysisProgress: ImageAnalysisProgress | null;
}

export const renderProgressIndicator = ({
  isGenerating,
  scrapingProgress,
  uploadProgress,
  analysisProgress
}: ProgressIndicatorProps): React.ReactNode => {
  if (!isGenerating) return null;

  let progress = 0;
  let message = '';

  if (scrapingProgress) {
    progress = scrapingProgress.progress;
    message = scrapingProgress.message;
  } else if (uploadProgress.length > 0) {
    const avgProgress = uploadProgress.reduce((sum, p) => sum + p.progress, 0) / uploadProgress.length;
    progress = avgProgress;
    message = `Nahrávání obrázků... (${uploadProgress.filter(p => p.stage === 'completed').length}/${uploadProgress.length})`;
  } else if (analysisProgress) {
    progress = analysisProgress.progress;
    message = analysisProgress.message;
  }

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">{message}</span>
        <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
      </div>
      <Progress value={progress} className="w-full" />
    </div>
  );
}; 