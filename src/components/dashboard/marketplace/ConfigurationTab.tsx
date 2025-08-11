import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Grid, Check, MessageSquare } from 'lucide-react';
import { MarketplaceAgentConfig, OutputFormat } from '@/types/marketplace-prodejce';
import { OUTPUT_FORMATS } from '@/modules/marketplace/agent-config';

interface ConfigurationTabProps {
  agentConfig: MarketplaceAgentConfig;
  onAgentConfigChange: (config: MarketplaceAgentConfig) => void;
  onGenerateAds: () => void;
  isGenerating?: boolean;
}

const ConfigurationTab: React.FC<ConfigurationTabProps> = ({
  agentConfig,
  onAgentConfigChange,
  onGenerateAds,
  isGenerating = false
}) => {
  const handleFieldChange = (field: keyof MarketplaceAgentConfig, value: any) => {
    onAgentConfigChange({ ...agentConfig, [field]: value });
  };

  const handleOutputFormatToggle = (formatId: OutputFormat) => {
    const currentFormats = agentConfig.outputFormats || [];
    const newFormats = currentFormats.includes(formatId)
      ? currentFormats.filter(f => f !== formatId)
      : [...currentFormats, formatId];
    
    handleFieldChange('outputFormats', newFormats);
  };

  const formatsByCategory = {
    social: OUTPUT_FORMATS.filter(f => f.category === 'social'),
    marketplace: OUTPUT_FORMATS.filter(f => f.category === 'marketplace'),
    advertising: OUTPUT_FORMATS.filter(f => f.category === 'advertising'),
    content: OUTPUT_FORMATS.filter(f => f.category === 'content'),
    communication: OUTPUT_FORMATS.filter(f => f.category === 'communication'),
  };

  const categoryNames = {
    social: 'Sociální sítě',
    marketplace: 'Online tržiště',
    advertising: 'Placená reklama',
    content: 'Obsahový marketing',
    communication: 'Přímá komunikace',
  };

  return (
    <div className="space-y-6">
      <Card className="bg-card border-border shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center">
            <Sparkles className="w-5 h-5 mr-3 text-primary" />
            <span className="text-lg font-semibold text-foreground">
              Konfigurace agenta
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label>Jazyk</Label>
            <select 
              className="w-full p-2 border border-border rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
              value={agentConfig.language}
              onChange={(e) => handleFieldChange('language', e.target.value)}
            >
              <option value="cs">Čeština</option>
              <option value="sk">Slovenština</option>
              <option value="en">Angličtina</option>
            </select>
          </div>

          <div>
            <Label>Tón komunikace</Label>
            <select 
              className="w-full p-2 border border-border rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
              value={agentConfig.tone}
              onChange={(e) => handleFieldChange('tone', e.target.value)}
            >
              <option value="professional">Profesionální</option>
              <option value="casual">Neformální</option>
              <option value="enthusiastic">Entuziastický</option>
              <option value="persuasive">Přesvědčivý</option>
            </select>
          </div>

          {/* Custom Prompt Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-primary" />
              <Label className="text-base font-medium">Vlastní specifikace výstupů</Label>
            </div>
            <p className="text-sm text-muted-foreground">
              Zadejte dodatečné instrukce pro personalizaci výstupů podle vašich potřeb
            </p>
            <Textarea
              value={agentConfig.customPrompt || ''}
              onChange={(e) => handleFieldChange('customPrompt', e.target.value)}
              placeholder="Například: 'Zdůrazni ekologické aspekty produktu', 'Používej humor ve všech textech', 'Zaměř se na mladou cílovou skupinu', apod."
              className="min-h-[100px] resize-none"
            />
            <div className="text-xs text-muted-foreground">
              💡 Tip: Buďte konkrétní v instrukci. Agent přidá vaši specifikaci k základním promptům pro všechny platformy.
            </div>
          </div>

          {/* Output Formats Selection */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Grid className="w-4 h-4 text-primary" />
              <Label className="text-base font-medium">Výstupní formáty</Label>
            </div>
            <p className="text-sm text-muted-foreground">
              Vyberte formáty, ve kterých chcete generovat obsah
            </p>
            
            {Object.entries(formatsByCategory).map(([category, formats]) => (
              <div key={category} className="space-y-3">
                <h4 className="font-medium text-sm text-foreground/80 uppercase tracking-wide">
                  {categoryNames[category as keyof typeof categoryNames]}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {formats.map((format) => {
                    const isSelected = agentConfig.outputFormats?.includes(format.id) || false;
                    return (
                      <div
                        key={format.id}
                        className={`
                          relative rounded-lg border p-3 cursor-pointer transition-all duration-200
                          ${isSelected 
                            ? 'border-primary bg-primary/5 shadow-sm' 
                            : 'border-border hover:border-primary/50 hover:bg-accent/50'
                          }
                        `}
                        onClick={() => handleOutputFormatToggle(format.id)}
                      >
                        <div className="flex items-start gap-3">
                          <div className="text-lg">{format.icon}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h5 className="font-medium text-sm text-foreground">
                                {format.name}
                              </h5>
                              {isSelected && (
                                <Check className="w-4 h-4 text-primary flex-shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              {format.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <Label className="text-base font-medium">Pokročilé funkce</Label>
            <div className="p-4 bg-muted/30 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Obsah se automaticky vytváří na základě <strong>SEO optimalizace</strong>, 
                <strong> cenových analýz</strong> a <strong>výzkumu trhu</strong> pro dosažení 
                nejlepších výsledků na jednotlivých platformách.
              </p>
            </div>
          </div>
          
          {/* Generate Ads Button */}
          <div className="flex justify-center pt-6">
            <Button 
              onClick={onGenerateAds}
              disabled={isGenerating || !agentConfig.outputFormats?.length}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Generuji obsah...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generovat obsah
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConfigurationTab; 