import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';

export type RoadmapItem = Tables<'roadmap_backlog'>;
export type RoadmapInsert = TablesInsert<'roadmap_backlog'>;
export type RoadmapUpdate = TablesUpdate<'roadmap_backlog'>;

export interface RoadmapStats {
  totalItems: number;
  completedItems: number;
  inProgressItems: number;
  plannedItems: number;
  agentCount: number;
  featureCount: number;
  webCount: number;
  videoLongCount: number;
  videoShortCount: number;
  distributionCount: number;
  collaborationCount: number;
  salesCount: number;
  adminCount: number;
  devopsCount: number;
  criticalPriorityCount: number;
  highPriorityCount: number;
}

export const useRoadmapBacklog = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<RoadmapItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<RoadmapStats>({
    totalItems: 0,
    completedItems: 0,
    inProgressItems: 0,
    plannedItems: 0,
    agentCount: 0,
    featureCount: 0,
    webCount: 0,
    videoLongCount: 0,
    videoShortCount: 0,
    distributionCount: 0,
    collaborationCount: 0,
    salesCount: 0,
    adminCount: 0,
    devopsCount: 0,
    criticalPriorityCount: 0,
    highPriorityCount: 0,
  });

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('roadmap_backlog')
        .select('*')
        .order('sort_order', { ascending: true, nullsFirst: false })
        .order('created_at', { ascending: false });

      if (error) throw error;

      const roadmapItems = (data as RoadmapItem[]) || [];
      setItems(roadmapItems);
      
      // Calculate stats
      const newStats: RoadmapStats = {
        totalItems: roadmapItems.length,
        completedItems: roadmapItems.filter(item => item.status === 'completed').length,
        inProgressItems: roadmapItems.filter(item => item.status === 'in_progress').length,
        plannedItems: roadmapItems.filter(item => item.status === 'planned').length,
        agentCount: roadmapItems.filter(item => item.type === 'agent').length,
        featureCount: roadmapItems.filter(item => item.type === 'feature').length,
        webCount: roadmapItems.filter(item => item.type === 'web').length,
        videoLongCount: roadmapItems.filter(item => item.type === 'video-long').length,
        videoShortCount: roadmapItems.filter(item => item.type === 'video-short').length,
        distributionCount: roadmapItems.filter(item => item.type === 'distribution').length,
        collaborationCount: roadmapItems.filter(item => item.type === 'collaboration').length,
        salesCount: roadmapItems.filter(item => item.type === 'sales').length,
        adminCount: roadmapItems.filter(item => item.type === 'admin').length,
        devopsCount: roadmapItems.filter(item => item.type === 'devops').length,
        criticalPriorityCount: roadmapItems.filter(item => item.priority === 'critical').length,
        highPriorityCount: roadmapItems.filter(item => item.priority === 'high').length,
      };
      setStats(newStats);

    } catch (error) {
      console.error('Error fetching roadmap items:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst roadmap položky",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const createItem = useCallback(async (itemData: RoadmapInsert) => {
    try {
      const { error } = await supabase
        .from('roadmap_backlog')
        .insert([{
          ...itemData,
          completed_at: itemData.status === 'completed' ? new Date().toISOString() : null
        }]);

      if (error) throw error;

      toast({
        title: "Úspěch",
        description: "Položka byla vytvořena"
      });

      await fetchItems();
      return true;
    } catch (error) {
      console.error('Error creating roadmap item:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se vytvořit položku",
        variant: "destructive"
      });
      return false;
    }
  }, [fetchItems, toast]);

  const updateItem = useCallback(async (id: string, itemData: RoadmapUpdate) => {
    try {
      const updateData = {
        ...itemData,
        completed_at: itemData.status === 'completed' ? new Date().toISOString() : null
      };

      const { error } = await supabase
        .from('roadmap_backlog')
        .update(updateData)
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Úspěch",
        description: "Položka byla aktualizována"
      });

      await fetchItems();
      return true;
    } catch (error) {
      console.error('Error updating roadmap item:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se aktualizovat položku",
        variant: "destructive"
      });
      return false;
    }
  }, [fetchItems, toast]);

  const deleteItem = useCallback(async (id: string) => {
    try {
      const { error } = await supabase
        .from('roadmap_backlog')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Úspěch",
        description: "Položka byla smazána"
      });

      await fetchItems();
      return true;
    } catch (error) {
      console.error('Error deleting roadmap item:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se smazat položku",
        variant: "destructive"
      });
      return false;
    }
  }, [fetchItems, toast]);

  const updateStatus = useCallback(async (id: string, status: RoadmapItem['status']) => {
    return updateItem(id, { status });
  }, [updateItem]);

  const updatePriority = useCallback(async (id: string, priority: RoadmapItem['priority']) => {
    return updateItem(id, { priority });
  }, [updateItem]);

  const assignToUser = useCallback(async (id: string, userId: string | null) => {
    return updateItem(id, { assigned_to: userId });
  }, [updateItem]);

  const updateItemOrder = useCallback(async (itemUpdates: { id: string; sort_order: number }[]) => {
    try {
      for (const update of itemUpdates) {
        const { error } = await supabase
          .from('roadmap_backlog')
          .update({ sort_order: update.sort_order })
          .eq('id', update.id);

        if (error) throw error;
      }

      toast({
        title: "Úspěch",
        description: "Pořadí položek bylo aktualizováno"
      });

      await fetchItems();
      return true;
    } catch (error) {
      console.error('Error updating item order:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se aktualizovat pořadí položek",
        variant: "destructive"
      });
      return false;
    }
  }, [fetchItems, toast]);

  return {
    items,
    stats,
    loading,
    fetchItems,
    createItem,
    updateItem,
    deleteItem,
    updateStatus,
    updatePriority,
    assignToUser,
    updateItemOrder,
  };
}; 