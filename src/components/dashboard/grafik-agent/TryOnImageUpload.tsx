import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Upload, X } from 'lucide-react';

interface TryOnImageUploadProps {
  id: string;
  label: string;
  preview: string | null;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
  placeholder?: string;
}

export const TryOnImageUpload: React.FC<TryOnImageUploadProps> = ({
  id,
  label,
  preview,
  onChange,
  onClear,
  placeholder = "Klikněte pro nahrání obrázku"
}) => {
  return (
    <div className="space-y-3">
      <Label htmlFor={id}>{label}</Label>
      <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-4 text-center">
        <input
          type="file"
          accept="image/*"
          onChange={onChange}
          className="hidden"
          id={id}
        />
        <label htmlFor={id} className="cursor-pointer">
          {preview ? (
            <div className="space-y-2 relative">
              <div className="relative inline-block">
                <img 
                  src={preview} 
                  alt={label} 
                  className="mx-auto max-w-full max-h-48 rounded-lg shadow-md"
                />
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onClear();
                  }}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Klikněte pro nahrazení obrázku
              </p>
            </div>
          ) : (
            <div className="py-8">
              <Upload className="mx-auto h-12 w-12 text-slate-400 dark:text-slate-500 mb-3" />
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                {placeholder}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                JPG, PNG nebo WebP do 10MB
              </p>
            </div>
          )}
        </label>
      </div>
    </div>
  );
};
