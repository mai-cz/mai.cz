import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Globe, Upload, ImageIcon, Link2, Loader2, Sparkles, Trash2
} from 'lucide-react';

interface UploadedImage {
  file?: File;
  url?: string;
  filename: string;
  uploading?: boolean;
  uploaded?: boolean;
}

interface InputTabProps {
  isGenerating: boolean;
  uploadedImages: UploadedImage[];
  productUrl: string;
  onProductUrlChange: (url: string) => void;
  onImageAnalysis: () => void;
  onUrlAnalysis: () => void;
  onFileSelect: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onDrop: (event: React.DragEvent<HTMLDivElement>) => void;
  onDragOver: (event: React.DragEvent<HTMLDivElement>) => void;
  onRemoveImage: (index: number) => void;
  progressIndicator?: React.ReactNode;
}

const InputTab: React.FC<InputTabProps> = ({
  isGenerating,
  uploadedImages,
  productUrl,
  onProductUrlChange,
  onImageAnalysis,
  onUrlAnalysis,
  onFileSelect,
  onDrop,
  onDragOver,
  onRemoveImage,
  progressIndicator
}) => {
  return (
    <div className="space-y-6">
      {progressIndicator}
      
      {/* Image Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <ImageIcon className="w-5 h-5 mr-2" />
            Nahrání obrázků
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Drag & Drop Zone */}
          <div
            className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-border/80 transition-colors"
            onDrop={onDrop}
            onDragOver={onDragOver}
            onClick={() => document.getElementById('image-upload')?.click()}
          >
            <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground mb-2">Přetáhněte obrázky sem nebo klikněte pro výběr</p>
            <p className="text-sm text-muted-foreground/70">Podporované formáty: JPG, PNG, GIF • Max 30 fotek • Max velikost: 10MB</p>
          </div>
          
          <Input
            id="image-upload"
            type="file"
            multiple
            accept="image/*"
            onChange={onFileSelect}
            disabled={isGenerating}
            className="hidden"
          />
          
          {/* Image Thumbnails */}
          {uploadedImages.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {uploadedImages.map((image, index) => (
                <div key={index} className="relative group">
                  <div className="aspect-square border border-border rounded-lg overflow-hidden bg-muted/30">
                    {image.url ? (
                      <img
                        src={image.url}
                        alt={image.filename}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback for broken images
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-sm text-center p-2">{image.filename}</span>
                      </div>
                    )}
                    {image.uploading && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Loader2 className="w-6 h-6 text-white animate-spin" />
                      </div>
                    )}
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 p-0"
                    onClick={() => onRemoveImage(index)}
                    disabled={isGenerating}
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                  <p className="text-xs text-center mt-1 truncate">{image.filename}</p>
                </div>
              ))}
            </div>
          )}

          <Button 
            onClick={onImageAnalysis}
            disabled={isGenerating || uploadedImages.length === 0}
            className="w-full"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzuji obrázky...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Analyzovat obrázky
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* URL Analysis Section */}
      <Card className="opacity-60">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Globe className="w-5 h-5 mr-2" />
              Analýza URL
            </div>
            <span className="text-sm bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 px-2 py-1 rounded-md font-medium">
              V přípravě
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="product-url">URL produktu</Label>
            <Input
              id="product-url"
              placeholder="https://bazos.cz/inzerat/..."
              value={productUrl}
              onChange={(e) => onProductUrlChange(e.target.value)}
              disabled={true}
            />
          </div>
          <Button 
            onClick={onUrlAnalysis}
            disabled={true}
            className="w-full"
          >
            <Link2 className="w-4 h-4 mr-2" />
            Analyzovat URL
          </Button>
          <p className="text-sm text-muted-foreground text-center">
            Analýza URL bude brzy dostupná. Zatím používejte nahrání obrázků.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default InputTab; 