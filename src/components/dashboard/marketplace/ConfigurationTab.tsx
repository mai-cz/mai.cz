import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles } from 'lucide-react';
import { MarketplaceAgentConfig } from '@/types/marketplace-prodejce';

interface ConfigurationTabProps {
  agentConfig: MarketplaceAgentConfig;
  onAgentConfigChange: (config: MarketplaceAgentConfig) => void;
  onGenerateAds: () => void;
}

const ConfigurationTab: React.FC<ConfigurationTabProps> = ({
  agentConfig,
  onAgentConfigChange,
  onGenerateAds
}) => {
  const handleFieldChange = (field: keyof MarketplaceAgentConfig, value: any) => {
    onAgentConfigChange({ ...agentConfig, [field]: value });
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
            <Label htmlFor="agent-name">Název agenta</Label>
            <Input
              id="agent-name"
              value={agentConfig.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
            />
          </div>

          <div>
            <Label>Jazyk</Label>
            <select 
              className="w-full p-2 border rounded"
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
              className="w-full p-2 border rounded"
              value={agentConfig.tone}
              onChange={(e) => handleFieldChange('tone', e.target.value)}
            >
              <option value="professional">Profesionální</option>
              <option value="casual">Neformální</option>
              <option value="enthusiastic">Entuziastický</option>
              <option value="persuasive">Přesvědčivý</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label>Funkce</Label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={agentConfig.autoSeoOptimization}
                  onChange={(e) => handleFieldChange('autoSeoOptimization', e.target.checked)}
                />
                <span>SEO optimalizace</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={agentConfig.priceAnalysisEnabled}
                  onChange={(e) => handleFieldChange('priceAnalysisEnabled', e.target.checked)}
                />
                <span>Cenová analýza</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={agentConfig.marketResearchEnabled}
                  onChange={(e) => handleFieldChange('marketResearchEnabled', e.target.checked)}
                />
                <span>Výzkum trhu</span>
              </label>
            </div>
          </div>
          
          {/* Generate Ads Button */}
          <div className="flex justify-center pt-6">
            <Button 
              onClick={onGenerateAds}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
              size="lg"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Generovat inzeráty
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConfigurationTab; 