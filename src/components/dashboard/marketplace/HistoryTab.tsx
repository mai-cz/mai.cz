import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, History, Trash2, Eye, Loader2, ImageIcon, ExternalLink } from 'lucide-react';
import { extractProductName, extractProductDescription, extractProductImage, extractProductPrice } from '@/utils/marketplaceDataUtils';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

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
  const { toast } = useToast();
  const navigate = useNavigate();

  /**
   * Navigate to analysis detail page
   */
  const handleViewAnalysisDetail = (analysisId: string) => {
    navigate(`/marketplace/analysis/${analysisId}`);
  };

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
            <div className="w-16 h-16 bg-muted/30 rounded-full blur-lg"></div>
          </div>
          <History className="w-8 h-8 mx-auto relative z-10 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Zatím žádná historie
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Vaše analýzy se budou zobrazovat zde poté, co provedete první analýzu obrázku nebo URL.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Historie analýz</h3>
          <Badge variant="secondary" className="ml-2">
            {analysisHistory.length}
          </Badge>
        </div>
        
        {analysisHistory.length > 0 && (
          <Button 
            variant="outline" 
            size="sm"
            onClick={onClearHistory}
          >
            Smazat vše
          </Button>
        )}
      </div>

      <div className="grid gap-4">
        {analysisHistory.map((item, index) => {
          const productName = extractProductName(item);
          const productDescription = extractProductDescription(item);
          const productImage = extractProductImage(item);
          
          return (
            <Card key={item.id || index} className="group relative">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {productImage ? (
                      <img 
                        src={productImage} 
                        alt={productName || 'Produkt'} 
                        className="w-16 h-16 object-cover rounded-lg border"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                        <ImageIcon className="w-6 h-6 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
                          {productName || 'Analýza produktu'}
                        </h4>
                        
                        {productDescription && (
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {productDescription}
                          </p>
                        )}
                        
                        <div className="flex items-center gap-3 mt-3">
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span>
                              {new Date(item.created_at || Date.now()).toLocaleDateString('cs-CZ', {
                                day: 'numeric',
                                month: 'short',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                          </div>
                          
                          {item.generated_platforms && (
                            <div className="flex gap-1">
                              {item.generated_platforms.slice(0, 3).map((platform: string, i: number) => (
                                <Badge key={i} variant="secondary" className="text-xs">
                                  {platform}
                                </Badge>
                              ))}
                              {item.generated_platforms.length > 3 && (
                                <Badge variant="secondary" className="text-xs">
                                  +{item.generated_platforms.length - 3}
                                </Badge>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewAnalysisDetail(item.id)}
                      className="gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Detail
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onLoadHistoryItem(item)}
                      className="gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      Načíst
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDeleteFromHistory(item.id)}
                      className="gap-2 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                      Smazat
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export { HistoryTab }; 