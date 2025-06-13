import React, { useState } from 'react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Card, CardContent } from './ui/card';
import { Copy, Check, Edit, Download } from 'lucide-react';
import { toast } from './ui/use-toast';
import { Textarea } from './ui/textarea';
import { supabase } from '@/lib/supabase';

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

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {item.function_title}
          </DialogTitle>
          <DialogDescription>
            Vygenerováno: {new Date(item.created_at).toLocaleDateString('cs-CZ', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input Data Column */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Vstupní data</h3>
            <Card>
              <CardContent className="p-4">
                <div className="space-y-3">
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
                      <div key={key} className="border-b border-gray-100 pb-2">
                        <Label className="text-sm font-medium text-gray-600">{displayKey}</Label>
                        <p className="text-sm text-gray-900 mt-1">{String(displayValue)}</p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Generated Content Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Vygenerovaný obsah</h3>
              <div className="flex gap-2">
                {!isEditing && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={startEditing}
                      className="flex items-center gap-2"
                    >
                      <Edit className="h-4 w-4" />
                      Upravit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={downloadAsFile}
                      className="flex items-center gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Stáhnout
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(item.generated_content)}
                      className="flex items-center gap-2"
                    >
                      {isCopied ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      {isCopied ? 'Zkopírováno' : 'Kopírovat'}
                    </Button>
                  </>
                )}
                {isEditing && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={cancelEditing}
                    >
                      Zrušit
                    </Button>
                    <Button
                      size="sm"
                      onClick={saveEdits}
                    >
                      Kopírovat upravené
                    </Button>
                  </>
                )}
              </div>
            </div>
            
            <Card className="min-h-[500px]">
              <CardContent className="p-4">
                {isEditing ? (
                  <Textarea
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                    className="min-h-[450px] resize-none"
                    placeholder="Upravte obsah podle potřeby..."
                  />
                ) : (
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">
                    {item.generated_content}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}; 