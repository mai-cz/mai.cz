
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface Agent {
  id: string;
  name: string;
  category: string;
  description?: string;
  image_url?: string;
  video_url?: string;
  context?: string;
  responses?: string;
  speed?: string;
  latency?: string;
  tokens?: number;
  max_output_tokens?: number;
  model_version?: string;
  last_update?: string;
  pricing_model?: string;
  creator?: string;
  privacy_level?: string;
  data_retention?: string;
  created_at: string;
  updated_at: string;
}

export interface AgentCapability {
  id: string;
  agent_id: string;
  capability: string;
  order_index: number;
}

export interface AgentLanguage {
  id: string;
  agent_id: string;
  language: string;
  order_index: number;
}

export interface AgentExample {
  id: string;
  agent_id: string;
  input: string;
  output: string;
  order_index: number;
}

export interface AgentUseCase {
  id: string;
  agent_id: string;
  company: string;
  use_case: string;
  roi: string;
  time_saved: string;
  description: string;
  order_index: number;
}

export interface AgentResource {
  id: string;
  agent_id: string;
  title: string;
  type: 'n8n' | 'pdf' | 'excel' | 'template';
  description: string;
  download_url: string;
  order_index: number;
}

export interface AgentFAQ {
  id: string;
  agent_id: string;
  question: string;
  answer: string;
  order_index: number;
}

export interface AgentWithDetails extends Agent {
  capabilities: AgentCapability[];
  languages: AgentLanguage[];
  examples: AgentExample[];
  use_cases: AgentUseCase[];
  resources: AgentResource[];
  faq: AgentFAQ[];
}

export function useAgents() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchAgents = async () => {
    setIsLoading(true);
    try {
      // Use any type temporarily until Supabase types are updated
      const { data, error } = await (supabase as any)
        .from('agents')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAgents(data || []);
    } catch (error) {
      console.error('Error fetching agents:', error);
      toast({
        title: "Chyba při načítání agentů",
        description: "Nepodařilo se načíst seznam agentů",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAgentWithDetails = async (id: string): Promise<AgentWithDetails | null> => {
    try {
      const [agentRes, capabilitiesRes, languagesRes, examplesRes, useCasesRes, resourcesRes, faqRes] = await Promise.all([
        (supabase as any).from('agents').select('*').eq('id', id).single(),
        (supabase as any).from('agent_capabilities').select('*').eq('agent_id', id).order('order_index'),
        (supabase as any).from('agent_languages').select('*').eq('agent_id', id).order('order_index'),
        (supabase as any).from('agent_examples').select('*').eq('agent_id', id).order('order_index'),
        (supabase as any).from('agent_use_cases').select('*').eq('agent_id', id).order('order_index'),
        (supabase as any).from('agent_resources').select('*').eq('agent_id', id).order('order_index'),
        (supabase as any).from('agent_faq').select('*').eq('agent_id', id).order('order_index'),
      ]);

      if (agentRes.error) throw agentRes.error;

      return {
        ...agentRes.data,
        capabilities: capabilitiesRes.data || [],
        languages: languagesRes.data || [],
        examples: examplesRes.data || [],
        use_cases: useCasesRes.data || [],
        resources: resourcesRes.data || [],
        faq: faqRes.data || [],
      };
    } catch (error) {
      console.error('Error fetching agent details:', error);
      toast({
        title: "Chyba při načítání detailu agenta",
        description: "Nepodařilo se načíst detail agenta",
        variant: "destructive",
      });
      return null;
    }
  };

  const createAgent = async (agentData: Omit<Agent, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await (supabase as any)
        .from('agents')
        .insert([agentData])
        .select()
        .single();

      if (error) throw error;

      await fetchAgents();
      toast({
        title: "Agent byl vytvořen",
        description: "Nový agent byl úspěšně přidán",
      });

      return data;
    } catch (error) {
      console.error('Error creating agent:', error);
      toast({
        title: "Chyba při vytváření agenta",
        description: "Nepodařilo se vytvořit nového agenta",
        variant: "destructive",
      });
      return null;
    }
  };

  const updateAgent = async (id: string, agentData: Partial<Agent>) => {
    try {
      const { error } = await (supabase as any)
        .from('agents')
        .update(agentData)
        .eq('id', id);

      if (error) throw error;

      await fetchAgents();
      toast({
        title: "Agent byl aktualizován",
        description: "Změny byly úspěšně uloženy",
      });

      return true;
    } catch (error) {
      console.error('Error updating agent:', error);
      toast({
        title: "Chyba při aktualizaci agenta",
        description: "Nepodařilo se uložit změny",
        variant: "destructive",
      });
      return false;
    }
  };

  const deleteAgent = async (id: string) => {
    try {
      const { error } = await (supabase as any)
        .from('agents')
        .delete()
        .eq('id', id);

      if (error) throw error;

      await fetchAgents();
      toast({
        title: "Agent byl smazán",
        description: "Agent byl úspěšně odstraněn",
      });

      return true;
    } catch (error) {
      console.error('Error deleting agent:', error);
      toast({
        title: "Chyba při mazání agenta",
        description: "Nepodařilo se smazat agenta",
        variant: "destructive",
      });
      return false;
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  return {
    agents,
    isLoading,
    fetchAgents,
    fetchAgentWithDetails,
    createAgent,
    updateAgent,
    deleteAgent,
  };
}
