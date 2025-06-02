import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AgentForm } from "./AgentForm";
import { Tables, TablesInsert } from "@/integrations/supabase/types";
import { useToast } from "@/hooks/use-toast";
import { 
  Pencil, 
  Trash2, 
  Plus,
  Search,
  AlertCircle,
  ImageOff,
  Eye
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useNavigate, Link } from "react-router-dom";

type Agent = Tables<"agents">;

export default function AgentManagement() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingAgent, setEditingAgent] = useState<Agent | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("agents")
        .select("*")
        .order("created_at", { ascending: false });
      
      if (error) throw error;
      if (data) setAgents(data);
    } catch (error) {
      console.error("Error fetching agents:", error);
      toast({
        title: "Chyba načítání",
        description: "Nepodařilo se načíst agenty",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (data: TablesInsert<"agents">) => {
    try {
      if (editingAgent) {
        // update
        const { error } = await supabase
          .from("agents")
          .update(data)
          .eq("id", editingAgent.id);
        
        if (error) throw error;
        
        setAgents(prev => prev.map(a => a.id === editingAgent.id ? { ...a, ...data } : a));
        toast({
          title: "Úspěch",
          description: "Agent byl úspěšně upraven",
        });
      } else {
        // create
        const { data: newAgent, error } = await supabase
          .from("agents")
          .insert(data)
          .select()
          .single();
        
        if (error) throw error;
        if (newAgent) {
          setAgents(prev => [newAgent, ...prev]);
          toast({
            title: "Úspěch",
            description: "Agent byl úspěšně vytvořen",
          });
        }
      }
      setFormOpen(false);
      setEditingAgent(null);
    } catch (error) {
      console.error("Error saving agent:", error);
      toast({
        title: "Chyba ukládání",
        description: "Nepodařilo se uložit agenta",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Opravdu chcete smazat tohoto agenta?")) {
      try {
        const { error } = await supabase.from("agents").delete().eq("id", id);
        if (error) throw error;
        
        setAgents(prev => prev.filter(a => a.id !== id));
        toast({
          title: "Úspěch",
          description: "Agent byl úspěšně smazán",
        });
      } catch (error) {
        console.error("Error deleting agent:", error);
        toast({
          title: "Chyba mazání",
          description: "Nepodařilo se smazat agenta",
          variant: "destructive",
        });
      }
    }
  };

  // Funkce pro zobrazení barevného označení dle ROI
  const getRoiBadge = (roi: number) => {
    if (roi >= 4.0) return <Badge className="bg-green-500">Vysoké ({roi})</Badge>;
    if (roi >= 3.0) return <Badge className="bg-blue-500">Střední ({roi})</Badge>;
    return <Badge className="bg-gray-500">Nízké ({roi})</Badge>;
  };

  // Funkce pro zobrazení obrazku agenta s fallbackem
  const AgentImage = ({ url, name }: { url: string, name: string }) => {
    const [error, setError] = useState(false);
    
    // Získám barvu pozadí podle kategorie
    const getBgColor = (name: string) => {
      if (name.includes('Marketing')) return 'bg-pink-100';
      if (name.includes('SEO')) return 'bg-green-100';
      if (name.includes('Sales')) return 'bg-amber-100';
      if (name.includes('Support')) return 'bg-blue-100';
      if (name.includes('content')) return 'bg-purple-100';
      if (name.includes('intelligence')) return 'bg-orange-100';
      if (name.includes('news')) return 'bg-sky-100';
      if (name.includes('account')) return 'bg-slate-100';
      if (name.includes('validator')) return 'bg-emerald-100';
      if (name.includes('terapeutický')) return 'bg-pink-100';
      if (name.includes('pohádkový')) return 'bg-red-100';
      if (name.includes('chatbot')) return 'bg-indigo-100';
      return 'bg-gray-100';
    };
    
    return (
      <div className={`w-12 h-12 relative rounded-xl overflow-hidden ${getBgColor(name)} flex items-center justify-center shadow-sm`}>
        {!error ? (
          <img
            src={url}
            alt={name}
            className="w-6 h-6 object-contain"
            onError={() => setError(true)}
          />
        ) : (
          <ImageOff className="w-6 h-6 text-gray-400" />
        )}
      </div>
    );
  };

  return (
    <Card className="mb-8 shadow-md">
      <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-agent-blue/10 to-agent-purple/10 rounded-t-lg">
        <CardTitle className="text-xl font-bold text-agent-blue">Správa AI agentů</CardTitle>
        <Button 
          onClick={() => { setFormOpen(true); setEditingAgent(null); }}
          className="bg-agent-blue hover:bg-agent-blue/90 text-white flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Přidat agenta
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <AgentForm open={formOpen} onOpenChange={setFormOpen} agent={editingAgent} onSubmit={handleSubmit} />
        {isLoading ? (
          <div className="text-center py-16 text-gray-500 flex flex-col items-center">
            <div className="w-10 h-10 border-4 border-agent-blue/30 border-t-agent-blue rounded-full animate-spin mb-4"></div>
            <p>Načítání agentů...</p>
          </div>
        ) : agents.length === 0 ? (
          <div className="text-center py-16 text-gray-500 flex flex-col items-center">
            <AlertCircle className="w-10 h-10 text-gray-300 mb-4" />
            <p className="text-gray-500 mb-2">Žádní agenti nebyli nalezeni</p>
            <Button 
              onClick={() => { setFormOpen(true); setEditingAgent(null); }}
              variant="outline" 
              className="mt-2"
            >
              <Plus className="w-4 h-4 mr-2" /> Vytvořit prvního agenta
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="py-3 px-4 text-left font-medium text-gray-600">Agent</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">Popis</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">Kategorie</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">ROI</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">Úspora</th>
                  <th className="py-3 px-4 text-right font-medium text-gray-600">Akce</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {agents.map((agent) => (
                  <tr key={agent.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <AgentImage url={agent.image_url} name={agent.name} />
                        <span className="font-medium text-gray-900">{agent.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="max-w-xs truncate" title={agent.description}>
                        {agent.description}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className="font-normal">
                        {agent.category}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      {getRoiBadge(agent.roi)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-col">
                        <span className="text-gray-600 text-xs">
                          <span className="font-medium text-agent-blue">{agent.time_savings_per_month}</span> h/měsíc
                        </span>
                        <span className="text-gray-600 text-xs">
                          <span className="font-medium text-green-600">{agent.money_savings_per_month.toLocaleString('cs-CZ')}</span> Kč/měsíc
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button 
                              size="icon" 
                              variant="ghost" 
                              className="h-8 w-8 text-gray-500 hover:text-agent-blue mr-1"
                              onClick={() => navigate(`/administrace/agent/${agent.id}`)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Detail agenta</p>
                          </TooltipContent>
                        </Tooltip>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button 
                              size="icon" 
                              variant="ghost" 
                              className="h-8 w-8 text-gray-500 hover:text-agent-blue mr-1"
                              onClick={() => { setEditingAgent(agent); setFormOpen(true); }}
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Upravit agenta</p>
                          </TooltipContent>
                        </Tooltip>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button 
                              size="icon" 
                              variant="ghost" 
                              className="h-8 w-8 text-gray-500 hover:text-red-600"
                              onClick={() => handleDelete(agent.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Smazat agenta</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
} 