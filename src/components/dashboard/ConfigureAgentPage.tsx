
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Settings, Play } from 'lucide-react';
import MarketplaceProdejceAgent from './MarketplaceProdejceAgentRefactored';

interface Agent {
  slug: string;
  name: string;
  description: string;
  category: string;
  image_url: string;
  color: string;
}

const ConfigureAgentPage: React.FC = () => {
  const { agentSlug } = useParams<{ agentSlug: string }>();
  const navigate = useNavigate();
  const [agent, setAgent] = useState<Agent | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAgent = async () => {
      try {
        // Simulujeme načtení agenta - v reálné aplikaci by to bylo z databáze
        const mockAgents: Agent[] = [
          {
            slug: 'marketplace-prodejce',
            name: 'Marketplace Prodejce',
            description: 'AI agent pro vytváření inzerátů na marketplace platformy',
            category: 'E-commerce',
            image_url: '/api/placeholder/200/200',
            color: 'bg-blue-500'
          }
        ];

        const foundAgent = mockAgents.find(a => a.slug === agentSlug);
        setAgent(foundAgent || null);
      } catch (error) {
        console.error('Error loading agent:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (agentSlug) {
      loadAgent();
    } else {
      setIsLoading(false);
    }
  }, [agentSlug]);

  const handleBack = () => {
    navigate('/dashboard');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-gray-600 dark:text-gray-300">Načítám agenta...</span>
        </div>
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Zpět
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Agent nenalezen</h1>
            <p className="text-gray-600 dark:text-gray-400">Požadovaný agent neexistuje</p>
          </div>
        </div>

        <Card className="dark:bg-slate-800/50 dark:border-slate-700/50">
          <CardContent className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">
              Agent s označením "{agentSlug}" nebyl nalezen.
            </p>
            <Button 
              onClick={handleBack}
              className="mt-4"
            >
              Zpět na dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Speciální handling pro marketplace-prodejce agenta
  if (agent.slug === 'marketplace-prodejce') {
    return <MarketplaceProdejceAgent agentSlug={agent.slug} onBack={handleBack} />;
  }

  // Obecný agent viewer pro ostatní agenty
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={handleBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Zpět
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{agent.name}</h1>
          <p className="text-gray-600 dark:text-gray-400">{agent.description}</p>
        </div>
      </div>

      <Card className="dark:bg-slate-800/50 dark:border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Konfigurace agenta
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 ${agent.color} rounded-lg flex items-center justify-center`}>
                <span className="text-white font-bold text-xl">
                  {agent.name.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">{agent.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{agent.category}</p>
              </div>
            </div>
            
            <p className="text-gray-700 dark:text-gray-300">{agent.description}</p>
            
            <div className="pt-4">
              <Button className="w-full">
                <Play className="mr-2 h-4 w-4" />
                Spustit agenta
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConfigureAgentPage;
