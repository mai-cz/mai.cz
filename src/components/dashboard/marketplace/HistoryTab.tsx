import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, History, Trash2, Eye, Loader2 } from 'lucide-react';
import { extractProductName, extractProductDescription } from '@/utils/marketplaceDataUtils';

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
      
      {analysisHistory.map((item) => (
        <Card key={item.id} className="bg-card border-border shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <h3 className="font-medium text-foreground">
                    {extractProductName(item)}
                  </h3>
                </div>
                
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {item.timestamp.toLocaleDateString('cs-CZ')}
                    </span>
                  </div>
                  <Badge variant="secondary" className="bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300">
                    {item.analysisType === 'image' ? 'Obrázky' : 'URL'}
                  </Badge>
                </div>
                
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {extractProductDescription(item).substring(0, 120)}...
                </p>
              </div>
              
              <div className="flex gap-2 ml-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onLoadHistoryItem(item)}
                  className="border-border hover:bg-accent"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Zobrazit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDeleteFromHistory(item.id)}
                  className="text-destructive hover:bg-destructive/10 border-border"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default HistoryTab; 