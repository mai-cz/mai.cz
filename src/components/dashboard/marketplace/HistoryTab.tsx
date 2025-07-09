import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, History, Trash2, Eye, Loader2, ImageIcon } from 'lucide-react';
import { extractProductName, extractProductDescription, extractProductImage, extractProductPrice } from '@/utils/marketplaceDataUtils';

interface HistoryTabProps {
  analysisHistory: any[];
  historyLoading: boolean;
  onLoadHistoryItem: (item: any) => void;
  onDeleteFromHistory: (id: string) => void;
  onClearHistory: () => void;
}

const HistoryTab: React.FC<HistoryTabProps> = ({
  analysisHistory,
  historyLoading,
  onLoadHistoryItem,
  onDeleteFromHistory,
  onClearHistory
}) => {
  if (historyLoading) {
    return (
      <div className="text-center py-16">
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-muted/30 rounded-full blur-lg"></div>
          </div>
          <Loader2 className="w-8 h-8 animate-spin mx-auto relative z-10 text-muted-foreground" />
        </div>
        <p className="text-muted-foreground">
          Načítání historie...
        </p>
      </div>
    );
  }

  if (analysisHistory.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-muted/30 rounded-full blur-lg"></div>
          </div>
          <History className="w-16 h-16 mx-auto relative z-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-3 text-foreground">
          Žádná historie analýz
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Vaše analýzy se zde budou zobrazovat po jejich dokončení
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">
          Historie analýz ({analysisHistory.length})
        </h3>
        {analysisHistory.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClearHistory}
            className="text-destructive hover:bg-destructive/10 border-border"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Vymazat vše
          </Button>
        )}
      </div>
      
      {analysisHistory.map((item) => {
        const productImage = extractProductImage(item);
        const productPrice = extractProductPrice(item);
        
        return (
          <Card key={item.id} className="bg-card border-border shadow-sm hover:shadow-md transition-shadow overflow-hidden">
            <CardContent className="p-0">
              <div className="grid grid-cols-[80px_1fr_auto] gap-0">
                {/* Image Preview - Left Square */}
                <div className="w-20 h-full bg-muted/10 border-r border-border relative overflow-hidden">
                  {productImage ? (
                    <img
                      src={productImage}
                      alt="Preview"
                      className="absolute inset-0 w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback to icon if image fails
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.parentElement!.innerHTML = '<div class="absolute inset-0 flex items-center justify-center bg-muted/10"><div class="text-muted-foreground"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg></div></div>';
                      }}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-muted/10">
                      <ImageIcon className="w-6 h-6 text-muted-foreground" />
                    </div>
                  )}
                </div>
                
                {/* Content - Middle */}
                <div className="p-4 min-w-0 flex-1">
                  <div className="flex items-start gap-2 mb-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <h3 className="font-medium text-foreground leading-tight truncate">
                      {extractProductName(item)}
                    </h3>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-2">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {item.timestamp.toLocaleDateString('cs-CZ', {
                          day: '2-digit',
                          month: '2-digit',
                          year: '2-digit'
                        })}
                      </span>
                    </div>
                    {productPrice ? (
                      <Badge variant="secondary" className="bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-300 text-xs px-2 py-0">
                        {productPrice.toLocaleString()} Kč
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 text-xs px-2 py-0">
                        {item.analysisType === 'image' ? 'Obrázky' : 'URL'}
                      </Badge>
                    )}
                  </div>
                  
                  <p className="text-muted-foreground text-xs line-clamp-2 leading-relaxed">
                    {extractProductDescription(item).substring(0, 100)}
                    {extractProductDescription(item).length > 100 ? '...' : ''}
                  </p>
                </div>
                
                {/* Actions - Right */}
                <div className="p-4 flex flex-col gap-2 justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onLoadHistoryItem(item)}
                    className="border-border hover:bg-accent text-xs px-3 py-1 h-7"
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    Zobrazit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onDeleteFromHistory(item.id)}
                    className="text-destructive hover:bg-destructive/10 border-border text-xs px-3 py-1 h-7"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default HistoryTab; 