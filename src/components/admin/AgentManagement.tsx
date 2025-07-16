import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AgentForm } from "./AgentForm";
import { Tables, TablesInsert } from "@/integrations/supabase/types";
import { useToast } from "@/hooks/use-toast";
import { useErrorHandler } from "@/hooks/useErrorHandler";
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";

type Agent = Tables<"agents"> & { slug: string };

export default function AgentManagement() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingAgent, setEditingAgent] = useState<Agent | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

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
      setAgents(data || []);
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
        
        // Log agent edit activity
        await logAdminActivity('agent_edit', `Agent upraven: ${data.name}`, `Upraven agent ${data.name} v administraci`);
        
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
          
          // Log agent creation activity
          await logAdminActivity('agent_create', `Agent vytvořen: ${data.name}`, `Vytvořen nový agent ${data.name} v administraci`);
          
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

  const logAdminActivity = async (activityType: string, title: string, description: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { error } = await supabase
        .from('user_activities')
        .insert({
          user_id: session.user.id,
          activity_type: activityType,
          title: title,
          description: description,
          metadata: {
            context: 'admin_panel'
          }
        });

      if (error) {
        console.error('Error logging admin activity:', error);
      }
    } catch (error) {
      console.error('Error logging admin activity:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Opravdu chcete smazat tohoto agenta?")) {
      try {
        // Get agent name before deletion
        const agentToDelete = agents.find(a => a.id === id);
        
        const { error } = await supabase.from("agents").delete().eq("id", id);
        if (error) throw error;
        
        setAgents(prev => prev.filter(a => a.id !== id));
        
        // Log agent deletion activity
        await logAdminActivity('agent_delete', `Agent smazán: ${agentToDelete?.name || 'Neznámý'}`, `Smazán agent ${agentToDelete?.name || 'Neznámý'} z administrace`);
        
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
          <ImageOff className="w-6 h-6 text-muted-foreground" />
        )}
      </div>
    );
  };

  const filteredAgents = agents.filter(agent => {
    const q = search.toLowerCase();
    return (
      agent.name?.toLowerCase().includes(q) ||
      agent.category?.toLowerCase().includes(q) ||
      agent.description?.toLowerCase().includes(q)
    );
  });

  return (
    <Card className="space-y-6">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Správa AI agentů</span>
          <Button onClick={() => { setFormOpen(true); setEditingAgent(null); }}>
            <Plus className="h-4 w-4 mr-2" />
            Nový agent
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <AgentForm open={formOpen} onOpenChange={setFormOpen} agent={editingAgent} onSubmit={handleSubmit} />
        <div className="mb-4 max-w-xs">
          <Input
            placeholder="Hledat agenty..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">Obrázek</TableHead>
                <TableHead>Název</TableHead>
                <TableHead>Kategorie</TableHead>
                <TableHead>ROI</TableHead>
                <TableHead>Popis</TableHead>
                <TableHead>Vytvořen</TableHead>
                <TableHead className="text-right">Akce</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAgents.length === 0 && (
                <TableRow>
                                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  {search ? 'Žádní agenti neodpovídají hledání.' : 'Zatím nejsou v systému žádní agenti.'}
                </TableCell>
                </TableRow>
              )}
              {filteredAgents.map((agent) => (
                <TableRow key={agent.id} className="hover:bg-accent/50 transition-colors">
                  <TableCell>
                    {agent.image_url ? (
                      <img src={agent.image_url} alt={agent.name} className="w-12 h-12 object-cover rounded-md border" />
                    ) : (
                      <div className="w-12 h-12 bg-muted rounded-md flex items-center justify-center text-muted-foreground text-xl font-bold border">
                        <ImageOff className="w-6 h-6" />
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="font-medium text-foreground max-w-xs truncate">{agent.name}</TableCell>
                  <TableCell className="text-foreground">{agent.category}</TableCell>
                  <TableCell>{getRoiBadge(agent.roi)}</TableCell>
                  <TableCell className="text-foreground max-w-xs truncate">{agent.description}</TableCell>
                  <TableCell className="text-muted-foreground">{new Date(agent.created_at).toLocaleDateString('cs-CZ')}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button variant="outline" size="sm" onClick={() => { setEditingAgent(agent); setFormOpen(true); }}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(agent.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      <Link to={`/administrace/agent/${agent.slug}`}>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
} 