import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { CheckCircle, Settings2, Sparkles, Brain } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { BUSINESS_TYPES, COMMUNICATION_STYLES, TARGET_CUSTOMERS } from '@/types/personalization';

interface PersonalizationData {
  business_type?: string;
  communication_style?: string;
  target_customers?: string;
}

interface PersonalizationSectionProps {
  triggerButton?: React.ReactNode;
  onStatusChange?: (isConfigured: boolean) => void;
}

export const PersonalizationSection = ({ triggerButton, onStatusChange }: PersonalizationSectionProps) => {
  const { user } = useAuth();
  const [data, setData] = useState<PersonalizationData>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Načtení dat z databáze
  useEffect(() => {
    if (!user) return;

    const loadData = async () => {
      try {
        const { data: userData, error } = await supabase
          .from('user_onboarding')
          .select('business_type, communication_style, target_customers')
          .eq('user_id', user.id)
          .maybeSingle();

        if (error) {
          console.error('Error loading personalization:', error);
          return;
        }

        if (userData) {
          setData({
            business_type: userData.business_type || undefined,
            communication_style: userData.communication_style || undefined,
            target_customers: userData.target_customers || undefined,
          });
        }
      } catch (error) {
        console.error('Error loading personalization:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  // Uložení dat
  const saveData = async () => {
    if (!user) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('user_onboarding')
        .upsert({
          user_id: user.id,
          business_type: data.business_type,
          communication_style: data.communication_style,
          target_customers: data.target_customers,
          updated_at: new Date().toISOString(),
        }, {
          onConflict: 'user_id'
        });

      if (error) {
        throw error;
      }

      toast({
        title: "✅ Uloženo",
        description: "Vaše nastavení bylo úspěšně uloženo.",
      });
      
      setIsOpen(false);
    } catch (error) {
      console.error('Error saving personalization:', error);
      toast({
        title: "❌ Chyba",
        description: "Nepodařilo se uložit nastavení.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const isConfigured = data.business_type && data.communication_style && data.target_customers;

  // Notify parent component of status change
  useEffect(() => {
    if (onStatusChange && !loading) {
      onStatusChange(!!isConfigured);
    }
  }, [isConfigured, loading, onStatusChange]);

  const modalContent = (
    <Card className="border-0 shadow-none">
      <CardHeader className="text-center pb-6">
        <div className="mx-auto w-12 h-12 bg-blue-50 dark:bg-blue-950/30 rounded-full flex items-center justify-center mb-3">
          <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        </div>
        <CardTitle className="text-xl font-semibold">
          Personalizace AI agentů
        </CardTitle>
        <p className="text-sm text-muted-foreground mt-2">
          Nastavte si profil pro přizpůsobené výstupy na míru vašemu stylu
        </p>
        {isConfigured && (
          <Badge variant="default" className="bg-green-100 text-green-800 border-green-200 mx-auto mt-3">
            <CheckCircle className="w-3 h-3 mr-1" />
            Aktivní
          </Badge>
        )}
      </CardHeader>

      <CardContent className="space-y-6">
        {loading ? (
          <div className="space-y-4">
            <div className="h-3 bg-gray-200 rounded animate-pulse w-2/3"></div>
            <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
          </div>
        ) : (
          <>
            {/* Selects */}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Typ podnikání
                </label>
                <Select
                  value={data.business_type || ''}
                  onValueChange={(value) => setData(prev => ({ ...prev, business_type: value }))}
                >
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Vyberte typ podnikání" />
                  </SelectTrigger>
                  <SelectContent>
                    {BUSINESS_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Styl komunikace
                </label>
                <Select
                  value={data.communication_style || ''}
                  onValueChange={(value) => setData(prev => ({ ...prev, communication_style: value }))}
                >
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Vyberte styl komunikace" />
                  </SelectTrigger>
                  <SelectContent>
                    {COMMUNICATION_STYLES.map((style) => (
                      <SelectItem key={style} value={style}>
                        {style}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Cílová skupina
                </label>
                <Select
                  value={data.target_customers || ''}
                  onValueChange={(value) => setData(prev => ({ ...prev, target_customers: value }))}
                >
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Vyberte cílovou skupinu" />
                  </SelectTrigger>
                  <SelectContent>
                    {TARGET_CUSTOMERS.map((target) => (
                      <SelectItem key={target} value={target}>
                        {target}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Informační box */}
            <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Brain className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                  Jak personalizace funguje?
                </span>
              </div>
              <p className="text-xs text-blue-700 dark:text-blue-200">
                Na základě vašeho nastavení a nahraných dat přizpůsobíme 
                tón a styl generovaných textů pro vaši cílovou skupinu.
              </p>
            </div>

            {/* Tlačítka */}
            <div className="flex gap-3 pt-2">
              <Button 
                variant="outline" 
                onClick={() => setIsOpen(false)}
                className="flex-1"
              >
                Zrušit
              </Button>
              <Button 
                onClick={saveData} 
                disabled={saving || !user}
                className="flex-1"
              >
                {saving ? 'Ukládám...' : 'Uložit nastavení'}
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {triggerButton || (
          <Button variant="outline" className="w-full">
            <Settings2 className="w-4 h-4 mr-2" />
            Podrobné nastavení
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader className="sr-only">
          <DialogTitle>Personalizace AI</DialogTitle>
        </DialogHeader>
        {modalContent}
      </DialogContent>
    </Dialog>
  );
}; 