import React from 'react';
import { Label } from '@/components/ui/label';
import { Check } from 'lucide-react';
import { PredefinedModel, PREDEFINED_MODELS } from '@/types/try-on';

interface TryOnModelSelectorProps {
  selectedPredefinedModel: string | null;
  onPredefinedModelSelect: (model: PredefinedModel) => void;
}

export const TryOnModelSelector: React.FC<TryOnModelSelectorProps> = ({
  selectedPredefinedModel,
  onPredefinedModelSelect,
}) => {
  return (
    <div className="space-y-3">
      <Label>Vyberte model nebo nahrajte vlastní</Label>
      <div className="text-sm text-slate-600 dark:text-slate-400">
        Klikněte na model níže nebo nahrajte vlastní fotografii osoby
      </div>
      <div className="grid grid-cols-6 gap-2">
        {PREDEFINED_MODELS.map((model) => (
          <div
            key={model.id}
            className={`relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all hover:scale-105 ${
              selectedPredefinedModel === model.id
                ? 'border-blue-500 ring-2 ring-blue-200 dark:ring-blue-800'
                : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500'
            }`}
            onClick={() => onPredefinedModelSelect(model)}
          >
            <img
              src={model.src}
              alt={model.name}
              className="w-full h-32 object-cover object-top"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all" />
            {selectedPredefinedModel === model.id && (
              <div className="absolute top-1 right-1 bg-blue-500 text-white rounded-full p-1">
                <Check className="h-3 w-3" />
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white text-xs font-medium p-1 leading-tight text-center">
                {model.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
