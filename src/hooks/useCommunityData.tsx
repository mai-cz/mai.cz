
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Tables } from "@/integrations/supabase/types";

export type UseCase = Tables<"community_use_cases">;
export type Experience = Tables<"community_experiences">;
export type Automation = Tables<"community_automations">;

export function useUseCases() {
  const [useCases, setUseCases] = useState<UseCase[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchUseCases = async () => {
    try {
      const { data, error } = await supabase
        .from("community_use_cases")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setUseCases(data || []);
    } catch (error) {
      console.error("Error fetching use cases:", error);
      toast({
        title: "Chyba načítání",
        description: "Nepodařilo se načíst use-casy",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const createUseCase = async (useCase: Omit<UseCase, "id" | "created_at" | "updated_at" | "likes" | "comments">) => {
    try {
      const { data, error } = await supabase
        .from("community_use_cases")
        .insert(useCase)
        .select()
        .single();

      if (error) throw error;
      
      setUseCases(prev => [data, ...prev]);
      toast({
        title: "Úspěch",
        description: "Use-case byl úspěšně vytvořen",
      });
      return data;
    } catch (error) {
      console.error("Error creating use case:", error);
      toast({
        title: "Chyba vytváření",
        description: "Nepodařilo se vytvořit use-case",
        variant: "destructive",
      });
      throw error;
    }
  };

  const updateUseCase = async (id: string, updates: Partial<UseCase>) => {
    try {
      const { data, error } = await supabase
        .from("community_use_cases")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      
      setUseCases(prev => prev.map(item => item.id === id ? data : item));
      toast({
        title: "Úspěch",
        description: "Use-case byl úspěšně upraven",
      });
      return data;
    } catch (error) {
      console.error("Error updating use case:", error);
      toast({
        title: "Chyba úpravy",
        description: "Nepodařilo se upravit use-case",
        variant: "destructive",
      });
      throw error;
    }
  };

  const deleteUseCase = async (id: string) => {
    try {
      const { error } = await supabase
        .from("community_use_cases")
        .delete()
        .eq("id", id);

      if (error) throw error;
      
      setUseCases(prev => prev.filter(item => item.id !== id));
      toast({
        title: "Úspěch",
        description: "Use-case byl úspěšně smazán",
      });
    } catch (error) {
      console.error("Error deleting use case:", error);
      toast({
        title: "Chyba mazání",
        description: "Nepodařilo se smazat use-case",
        variant: "destructive",
      });
      throw error;
    }
  };

  useEffect(() => {
    fetchUseCases();
  }, []);

  return {
    useCases,
    isLoading,
    createUseCase,
    updateUseCase,
    deleteUseCase,
    refetch: fetchUseCases
  };
}

export function useExperiences() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchExperiences = async () => {
    try {
      const { data, error } = await supabase
        .from("community_experiences")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setExperiences(data || []);
    } catch (error) {
      console.error("Error fetching experiences:", error);
      toast({
        title: "Chyba načítání",
        description: "Nepodařilo se načíst zkušenosti",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const createExperience = async (experience: Omit<Experience, "id" | "created_at" | "updated_at" | "likes" | "comments" | "rating">) => {
    try {
      const { data, error } = await supabase
        .from("community_experiences")
        .insert(experience)
        .select()
        .single();

      if (error) throw error;
      
      setExperiences(prev => [data, ...prev]);
      toast({
        title: "Úspěch",
        description: "Zkušenost byla úspěšně vytvořena",
      });
      return data;
    } catch (error) {
      console.error("Error creating experience:", error);
      toast({
        title: "Chyba vytváření",
        description: "Nepodařilo se vytvořit zkušenost",
        variant: "destructive",
      });
      throw error;
    }
  };

  const updateExperience = async (id: string, updates: Partial<Experience>) => {
    try {
      const { data, error } = await supabase
        .from("community_experiences")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      
      setExperiences(prev => prev.map(item => item.id === id ? data : item));
      toast({
        title: "Úspěch",
        description: "Zkušenost byla úspěšně upravena",
      });
      return data;
    } catch (error) {
      console.error("Error updating experience:", error);
      toast({
        title: "Chyba úpravy",
        description: "Nepodařilo se upravit zkušenost",
        variant: "destructive",
      });
      throw error;
    }
  };

  const deleteExperience = async (id: string) => {
    try {
      const { error } = await supabase
        .from("community_experiences")
        .delete()
        .eq("id", id);

      if (error) throw error;
      
      setExperiences(prev => prev.filter(item => item.id !== id));
      toast({
        title: "Úspěch",
        description: "Zkušenost byla úspěšně smazána",
      });
    } catch (error) {
      console.error("Error deleting experience:", error);
      toast({
        title: "Chyba mazání",
        description: "Nepodařilo se smazat zkušenost",
        variant: "destructive",
      });
      throw error;
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, []);

  return {
    experiences,
    isLoading,
    createExperience,
    updateExperience,
    deleteExperience,
    refetch: fetchExperiences
  };
}

export function useAutomations() {
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchAutomations = async () => {
    try {
      const { data, error } = await supabase
        .from("community_automations")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setAutomations(data || []);
    } catch (error) {
      console.error("Error fetching automations:", error);
      toast({
        title: "Chyba načítání",
        description: "Nepodařilo se načíst automatizace",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const createAutomation = async (automation: Omit<Automation, "id" | "created_at" | "updated_at" | "downloads" | "rating">) => {
    try {
      const { data, error } = await supabase
        .from("community_automations")
        .insert(automation)
        .select()
        .single();

      if (error) throw error;
      
      setAutomations(prev => [data, ...prev]);
      toast({
        title: "Úspěch",
        description: "Automatizace byla úspěšně vytvořena",
      });
      return data;
    } catch (error) {
      console.error("Error creating automation:", error);
      toast({
        title: "Chyba vytváření",
        description: "Nepodařilo se vytvořit automatizaci",
        variant: "destructive",
      });
      throw error;
    }
  };

  const updateAutomation = async (id: string, updates: Partial<Automation>) => {
    try {
      const { data, error } = await supabase
        .from("community_automations")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      
      setAutomations(prev => prev.map(item => item.id === id ? data : item));
      toast({
        title: "Úspěch",
        description: "Automatizace byla úspěšně upravena",
      });
      return data;
    } catch (error) {
      console.error("Error updating automation:", error);
      toast({
        title: "Chyba úpravy",
        description: "Nepodařilo se upravit automatizaci",
        variant: "destructive",
      });
      throw error;
    }
  };

  const deleteAutomation = async (id: string) => {
    try {
      const { error } = await supabase
        .from("community_automations")
        .delete()
        .eq("id", id);

      if (error) throw error;
      
      setAutomations(prev => prev.filter(item => item.id !== id));
      toast({
        title: "Úspěch",
        description: "Automatizace byla úspěšně smazána",
      });
    } catch (error) {
      console.error("Error deleting automation:", error);
      toast({
        title: "Chyba mazání",
        description: "Nepodařilo se smazat automatizaci",
        variant: "destructive",
      });
      throw error;
    }
  };

  useEffect(() => {
    fetchAutomations();
  }, []);

  return {
    automations,
    isLoading,
    createAutomation,
    updateAutomation,
    deleteAutomation,
    refetch: fetchAutomations
  };
}
