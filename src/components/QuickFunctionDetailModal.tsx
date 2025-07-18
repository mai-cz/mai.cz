import React, { useState } from 'react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Card, CardContent } from './ui/card';

import { Copy, Check, Edit, Download, ArrowRight } from 'lucide-react';
import { toast } from './ui/use-toast';
import { Textarea } from './ui/textarea';
import { supabase } from '@/lib/supabase';
import { getFunctionById } from './quick-functions/registry';

interface QuickFunctionDetailModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  item: {
    id: string;
    function_type: string;
    function_title: string;
    input_data: any;
    generated_content: string;
    created_at: string;
  } | null;
}

export const QuickFunctionDetailModal: React.FC<QuickFunctionDetailModalProps> = ({
  isOpen,
  onOpenChange,
  item
}) => {
  const [isCopied, setIsCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState('');

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      toast({
        title: "Zkopírováno!",
        description: "Obsah byl zkopírován do schránky",
      });
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Chyba",
        description: "Nepodařilo se zkopírovat obsah",
        variant: "destructive"
      });
    }
  };

  const downloadAsFile = async () => {
    if (!item) return;
    
    const blob = new Blob([item.generated_content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const fileName = `${item.function_type}_${new Date(item.created_at).toISOString().split('T')[0]}.txt`;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    // Log quick function export activity
    await logQuickFunctionExport(fileName);
    
    toast({
      title: "Staženo!",
      description: "Obsah byl stažen jako soubor",
    });
  };

  const logQuickFunctionExport = async (fileName: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session || !item) return;

      const { error } = await supabase
        .from('user_activities')
        .insert({
          user_id: session.user.id,
          activity_type: 'data_export',
          title: `Export rychlé funkce: ${item.function_title}`,
          description: `Stažen výstup rychlé funkce ${item.function_title} jako ${fileName}`,
          metadata: {
            function_type: item.function_type,
            function_title: item.function_title,
            file_name: fileName,
            content_length: item.generated_content.length,
            export_source: 'quick_function_detail_modal'
          }
        });

      if (error) {
        console.error('Error logging quick function export:', error);
      }
    } catch (error) {
      console.error('Error logging quick function export:', error);
    }
  };

  const startEditing = () => {
    if (item) {
      setEditedContent(item.generated_content);
      setIsEditing(true);
    }
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setEditedContent('');
  };

  const saveEdits = () => {
    // V budoucnu zde můžeme přidat ukládání upravené verze do databáze
    copyToClipboard(editedContent);
    setIsEditing(false);
    toast({
      title: "Upraveno!",
      description: "Upravený obsah byl zkopírován do schránky",
    });
  };

  if (!item) return null;

  // Najdeme funkci v registry pro získání obrázku
  const functionData = getFunctionById(item.function_type);
  const functionImage = functionData?.image;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] max-w-3xl h-[85vh] max-h-[800px] p-0 overflow-hidden flex flex-col">
        <DialogHeader className="p-6 pb-4 border-b shrink-0">
          <DialogTitle className="flex items-center gap-3 text-lg">
            <div className="h-8 w-8 rounded-full overflow-hidden bg-blue-500 flex items-center justify-center shrink-0">
              {functionImage ? (
                <img 
                  src={functionImage} 
                  alt={item.function_title}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    // Fallback na ikonu pokud se obrázek nezačte
                    const target = e.currentTarget as HTMLImageElement;
                    const fallback = target.nextElementSibling as HTMLElement;
                    target.style.display = 'none';
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
              ) : null}
              <div className={`text-xs text-white ${functionImage ? 'hidden' : 'flex'} items-center justify-center h-full w-full`}>
                {functionData?.icon || item.function_title.charAt(0).toUpperCase()}
              </div>
            </div>
            {item.function_title}
          </DialogTitle>
          <DialogDescription className="text-sm ml-11">
            Vygenerováno: {new Date(item.created_at).toLocaleDateString('cs-CZ', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 overflow-hidden flex flex-col lg:flex-row min-h-0">
          {/* Input Data Column */}
          <div className="lg:w-1/3 border-r border-border overflow-y-auto bg-muted/20 dark:bg-muted/10 relative">
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white text-sm font-semibold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-base text-foreground">Vstupní data</h3>
                  <p className="text-xs text-muted-foreground">Data použitá pro generování</p>
                </div>
              </div>
              <Card className="border-0 shadow-none bg-background/60 dark:bg-background/40">
                <CardContent className="p-3">
                  <div className="space-y-2">
                    {Object.entries(item.input_data || {}).map(([key, value]) => {
                      if (!value || (typeof value === 'boolean' && !value)) return null;
                      
                      let displayValue = value;
                      if (typeof value === 'boolean') {
                        displayValue = value ? 'Ano' : 'Ne';
                      }
                      
                      let displayKey = key;
                      switch (key) {
                        case 'topic': displayKey = 'Téma'; break;
                        case 'tone': displayKey = 'Ton'; break;
                        case 'target_audience': displayKey = 'Cílová skupina'; break;
                        case 'include_hashtags': displayKey = 'Hashtags'; break;
                        case 'style': displayKey = 'Styl'; break;
                        case 'thread_length': displayKey = 'Formát'; break;
                        case 'video_length': displayKey = 'Délka videa'; break;
                        case 'include_seo': displayKey = 'SEO'; break;
                        case 'trend_type': displayKey = 'Typ trendu'; break;
                        case 'video_style': displayKey = 'Styl videa'; break;
                        case 'keywords': displayKey = 'Klíčová slova'; break;
                        case 'article_length': displayKey = 'Délka článku'; break;
                        case 'seo_focus': displayKey = 'SEO fokus'; break;
                        case 'product_name': displayKey = 'Název produktu'; break;
                        case 'product_features': displayKey = 'Vlastnosti'; break;
                        case 'price_range': displayKey = 'Cenová kategorie'; break;
                        case 'unique_selling_points': displayKey = 'USP'; break;
                        case 'product_service': displayKey = 'Produkt/Služba'; break;
                        case 'ad_platform': displayKey = 'Platforma'; break;
                        case 'budget_range': displayKey = 'Rozpočet'; break;
                        case 'campaign_goal': displayKey = 'Cíl kampaně'; break;
                        case 'brand_niche': displayKey = 'Oblast'; break;
                        case 'content_type': displayKey = 'Typ obsahu'; break;
                        case 'time_period': displayKey = 'Období'; break;
                        case 'brand_voice': displayKey = 'Brand voice'; break;
                        default: displayKey = key;
                      }
                      
                      return (
                        <div key={key} className="border-b border-gray-100 pb-1.5 last:border-b-0">
                          <Label className="text-xs font-medium text-muted-foreground">{displayKey}</Label>
                          <p className="text-sm text-foreground mt-0.5">{String(displayValue)}</p>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Animated Arrow - pouze na desktop */}
            <div className="hidden lg:flex absolute -right-4 top-1/2 transform -translate-y-1/2 z-10">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-500 rounded-full shadow-lg">
                <ArrowRight className="w-4 h-4 text-white animate-pulse" />
              </div>
            </div>
          </div>

          {/* Generated Content Column */}
          <div className="lg:w-2/3 flex flex-col min-h-0 relative">
            <div className="flex items-center justify-between p-4 pb-3 border-b shrink-0">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500 text-white text-sm font-semibold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-base">Vygenerovaný obsah</h3>
                  <p className="text-xs text-muted-foreground">Výsledek AI generování</p>
                </div>
              </div>
              <div className="flex gap-1">
                {!isEditing && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={startEditing}
                      className="h-8 px-3"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={downloadAsFile}
                      className="h-8 px-3"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(item.generated_content)}
                      className="h-8 px-3"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </Button>
                  </>
                )}
                {isEditing && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={cancelEditing}
                      className="h-8 px-3 text-xs"
                    >
                      Zrušit
                    </Button>
                    <Button
                      size="sm"
                      onClick={saveEdits}
                      className="h-8 px-3 text-xs"
                    >
                      Kopírovat
                    </Button>
                  </>
                )}
              </div>
            </div>
            
            <div className="flex-1 overflow-hidden p-4">
              <Card className="h-full border-0 shadow-none">
                <CardContent className="p-3 h-full">
                  {isEditing ? (
                    <Textarea
                      value={editedContent}
                      onChange={(e) => setEditedContent(e.target.value)}
                      className="h-full resize-none border-0 shadow-none p-0 text-sm"
                      placeholder="Upravte obsah podle potřeby..."
                    />
                  ) : (
                    <div className="h-full overflow-y-auto">
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {item.generated_content}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}; 