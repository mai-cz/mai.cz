import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { 
  Plus, 
  Edit, 
  Trash2, 
  X,
  Palette,
  Bug,
  TrendingUp,
  Target,
  Users,
  Building,
  MoreHorizontal,
  GripVertical,
  Code,
  DollarSign,
  Bot,
  Globe,
  Video,
  Play,
  Share2,
  Handshake,
  UserPlus,
  Settings
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useRoadmapBacklog, type RoadmapItem } from "@/hooks/useRoadmapBacklog";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { supabase } from '@/integrations/supabase/client';

interface User {
  id: string;
  email: string;
}

interface SortableItemProps {
  item: RoadmapItem;
  onEdit: (item: RoadmapItem) => void;
  onDelete: (id: string) => void;
  getUserEmail: (userId: string) => string;
  categoryIcons: Record<string, JSX.Element>;
  categoryColors: Record<string, string>;
  priorityColors: Record<string, string>;
  formatDate: (dateString: string) => string;
}

const SortableKanbanCard: React.FC<SortableItemProps> = ({
  item,
  onEdit,
  onDelete,
  getUserEmail,
  categoryIcons,
  categoryColors,
  priorityColors,
  formatDate,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Edit button clicked for item:', item.id);
    onEdit(item);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Delete button clicked for item:', item.id);
    onDelete(item.id);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-card dark:bg-gray-700 rounded-lg p-4 shadow-sm border border-border dark:border-border mb-3"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2 flex-1">
          <div className={`p-1 rounded ${categoryColors[item.type]} text-white`}>
            {categoryIcons[item.type]}
          </div>
          <h3 className="font-medium text-sm text-foreground dark:text-gray-100 flex-1">
            {item.title}
          </h3>
          <div
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing p-1 hover:bg-gray-100 dark:hover:bg-gray-600 rounded"
          >
            <GripVertical className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </div>
      
      {item.description && (
        <p className="text-xs text-muted-foreground dark:text-gray-300 mb-2 line-clamp-2">
          {item.description}
        </p>
      )}
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[item.priority]}`}>
            {item.priority === 'low' ? 'Nízká' :
             item.priority === 'medium' ? 'Střední' :
             item.priority === 'high' ? 'Vysoká' :
             item.priority === 'critical' ? 'Kritická' : item.priority}
          </span>
          
          {item.due_date && (
            <span className="text-xs text-gray-500 dark:text-muted-foreground">
              {formatDate(item.due_date)}
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-600 hover:border hover:border-border dark:hover:border-border"
            onClick={handleEditClick}
            title="Upravit"
          >
            <Edit className="h-4 w-4 text-muted-foreground dark:text-gray-300" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-red-50 dark:hover:bg-red-900/20 hover:border hover:border-red-200 dark:hover:border-red-800"
            onClick={handleDeleteClick}
            title="Smazat"
          >
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      </div>
      
      {item.assigned_to && (
        <div className="mt-2 pt-2 border-t border-border dark:border-border">
          <span className="text-xs text-gray-500 dark:text-muted-foreground">
            Přiřazeno: {getUserEmail(item.assigned_to)}
          </span>
        </div>
      )}
      
      <div className="mt-2 pt-2 border-t border-border dark:border-border">
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${categoryColors[item.type]} text-white`}>
            {categoryIcons[item.type]}
            {item.type === 'agent' ? 'Agent' :
             item.type === 'feature' ? 'Funkce' :
             item.type === 'web' ? 'Web' :
             item.type === 'video-long' ? 'Video Long' :
             item.type === 'video-short' ? 'Video Short' :
             item.type === 'distribution' ? 'Distribuce' :
             item.type === 'collaboration' ? 'Spolupráce' :
             item.type === 'sales' ? 'Sales' :
             item.type === 'admin' ? 'Admin' :
             item.type === 'devops' ? 'DevOPS' : item.type}
          </span>
        </div>
      </div>
    </div>
  );
};

interface KanbanColumnProps {
  title: string;
  status: string;
  items: RoadmapItem[];
  onEdit: (item: RoadmapItem) => void;
  onDelete: (id: string) => void;
  getUserEmail: (userId: string) => string;
  categoryIcons: Record<string, JSX.Element>;
  categoryColors: Record<string, string>;
  priorityColors: Record<string, string>;
  formatDate: (dateString: string) => string;
  headerColor: string;
  sortBy: string;
  onSortChange: (sortBy: string) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({
  title,
  status,
  items,
  onEdit,
  onDelete,
  getUserEmail,
  categoryIcons,
  categoryColors,
  priorityColors,
  formatDate,
  headerColor,
  sortBy,
  onSortChange,
}) => {
  // Sort items based on sortBy
  const sortedItems = React.useMemo(() => {
    const sorted = [...items];
    
    switch (sortBy) {
      case 'priority':
        const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
        return sorted.sort((a, b) => {
          const priorityA = priorityOrder[a.priority as keyof typeof priorityOrder] ?? 4;
          const priorityB = priorityOrder[b.priority as keyof typeof priorityOrder] ?? 4;
          return priorityA - priorityB;
        });
      case 'created_at':
        return sorted.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      case 'due_date':
        return sorted.sort((a, b) => {
          if (!a.due_date && !b.due_date) return 0;
          if (!a.due_date) return 1;
          if (!b.due_date) return -1;
          return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
        });
      case 'sort_order':
      default:
        return sorted.sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
    }
  }, [items, sortBy]);

  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${headerColor}`} />
          <h3 className="font-semibold text-foreground dark:text-gray-100">
            {title} ({items.length})
          </h3>
        </div>
        
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="w-32 h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sort_order">Pořadí</SelectItem>
            <SelectItem value="priority">Priorita</SelectItem>
            <SelectItem value="created_at">Datum</SelectItem>
            <SelectItem value="due_date">Termín</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <SortableContext items={sortedItems.map(item => item.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          {sortedItems.length > 0 ? (
            sortedItems.map((item) => (
              <SortableKanbanCard
                key={item.id}
                item={item}
                onEdit={onEdit}
                onDelete={onDelete}
                getUserEmail={getUserEmail}
                categoryIcons={categoryIcons}
                categoryColors={categoryColors}
                priorityColors={priorityColors}
                formatDate={formatDate}
              />
            ))
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-muted-foreground">
              <p>Žádné položky</p>
              <p className="text-xs mt-1">
                {items.length === 0 ? 'Celkem: 0 položek' : `Filtrováno z ${items.length} položek`}
              </p>
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  );
};

const RoadmapBacklogManagement = () => {
  const { items, loading, fetchItems, createItem, updateItem, deleteItem, updateStatus } = useRoadmapBacklog();
  const { user } = useAuth();
  const { toast } = useToast();
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<RoadmapItem | null>(null);
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('sort_order');
  const [users, setUsers] = useState<User[]>([]);
  
  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: '',
    priority: 'medium',
    status: 'planned',
    estimated_hours: '',
    assigned_to: '',
    target_version: '',
    due_date: getTodayDate(), // Default to today
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const categoryIcons = {
    agent: <Bot className="h-3 w-3" />,
    feature: <Target className="h-3 w-3" />,
    web: <Globe className="h-3 w-3" />,
    'video-long': <Video className="h-3 w-3" />,
    'video-short': <Play className="h-3 w-3" />,
    distribution: <Share2 className="h-3 w-3" />,
    collaboration: <Handshake className="h-3 w-3" />,
    sales: <DollarSign className="h-3 w-3" />,
    admin: <Settings className="h-3 w-3" />,
    devops: <Code className="h-3 w-3" />,
  };

  const categoryColors = {
    agent: 'bg-purple-500',
    feature: 'bg-blue-500',
    web: 'bg-green-500',
    'video-long': 'bg-red-500',
    'video-short': 'bg-pink-500',
    distribution: 'bg-orange-500',
    collaboration: 'bg-cyan-500',
    sales: 'bg-yellow-500',
    admin: 'bg-gray-500',
    devops: 'bg-indigo-500',
  };

  const priorityColors = {
    low: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
    medium: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    high: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    critical: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };

  const fetchUsers = async () => {
    try {
      // Use a simple mock for now since we don't have direct access to auth.users
      const mockUsers = [
        { id: '1', email: 'admin@mai.cz' },
        { id: '2', email: 'developer@mai.cz' },
        { id: '3', email: 'designer@mai.cz' },
        { id: '4', email: 'marketing@mai.cz' },
      ];
      setUsers(mockUsers);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    console.log('Debug - Fetching items on component mount');
    fetchItems();
  }, [fetchItems]);

  useEffect(() => {
    console.log('Debug - Items changed:', items);
    console.log('Debug - Items length:', items?.length);
  }, [items]);

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      type: '',
      priority: 'medium',
      status: 'planned',
      estimated_hours: '',
      assigned_to: 'unassigned',
      target_version: '',
      due_date: getTodayDate(), // Reset to today's date
    });
    setEditingItem(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('Form submitted with data:', formData);
    
    if (!formData.title.trim()) {
      toast({
        title: "Chyba",
        description: "Název je povinný",
        variant: "destructive",
      });
      return;
    }

    if (!formData.type) {
      toast({
        title: "Chyba", 
        description: "Kategorie je povinná",
        variant: "destructive",
      });
      return;
    }
    
    try {
      const itemData = {
        title: formData.title.trim(),
        description: formData.description.trim() || null,
        type: formData.type,
        priority: formData.priority,
        status: formData.status,
        estimated_hours: formData.estimated_hours ? parseInt(formData.estimated_hours) : null,
        assigned_to: (formData.assigned_to && formData.assigned_to !== 'unassigned') ? formData.assigned_to : null,
        target_version: formData.target_version.trim() || null,
        due_date: formData.due_date || null,
      };

      console.log('Sending itemData:', itemData);

      let success = false;
      if (editingItem) {
        success = await updateItem(editingItem.id, itemData);
      } else {
        success = await createItem(itemData);
      }
      
      if (success) {
        setShowModal(false);
        resetForm();
      }
    } catch (error) {
      console.error('Error in handleSubmit:', error);
      // Hook už zobrazuje toast, takže nemusíme duplikovat
    }
  };

  const handleEdit = (item: RoadmapItem) => {
    setEditingItem(item);
    
    const formattedDueDate = item.due_date ? 
      (item.due_date.includes('T') ? item.due_date.split('T')[0] : item.due_date) : 
      getTodayDate();
    
    setFormData({
      title: item.title || '',
      description: item.description || '',
      type: item.type || '',
      priority: item.priority || 'medium',
      status: item.status || 'planned',
      estimated_hours: item.estimated_hours?.toString() || '',
      assigned_to: item.assigned_to || 'unassigned',
      target_version: item.target_version || '',
      due_date: formattedDueDate,
    });
    
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    await deleteItem(id);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('cs-CZ');
  };

  const getUserEmail = (userId: string) => {
    const user = users.find(u => u.id === userId);
    return user?.email || 'Neznámý uživatel';
  };

  // Update sort order in database
  const updateSortOrder = async (itemId: string, newSortOrder: number) => {
    try {
      const { error } = await supabase
        .from('roadmap_backlog')
        .update({ sort_order: newSortOrder })
        .eq('id', itemId);
      
      if (error) throw error;
    } catch (error) {
      console.error('Error updating sort order:', error);
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;
    
    const activeItem = items.find(item => item.id === activeId);
    if (!activeItem) return;

    // Check if we're dropping on a different column
    const overItem = items.find(item => item.id === overId);
    
    if (overItem && activeItem.status !== overItem.status) {
      // Moving between columns - update status
      await updateStatus(activeId, overItem.status);
      
      toast({
        title: "Úspěch",
        description: `Položka byla přesunuta do sloupce "${
          overItem.status === 'planned' ? 'Backlog' :
          overItem.status === 'in_progress' ? 'V procesu' :
          overItem.status === 'completed' ? 'Dokončeno' : overItem.status
        }"`,
      });
    } else if (overItem && activeItem.status === overItem.status && activeId !== overId) {
      // Moving within the same column - update sort order
      const columnItems = items.filter(item => item.status === activeItem.status);
      const oldIndex = columnItems.findIndex(item => item.id === activeId);
      const newIndex = columnItems.findIndex(item => item.id === overId);
      
      if (oldIndex !== newIndex) {
        const reorderedItems = arrayMove(columnItems, oldIndex, newIndex);
        
        // Update sort order for all affected items
        const updatePromises = reorderedItems.map((item, index) => 
          updateSortOrder(item.id, index)
        );
        
        await Promise.all(updatePromises);
        
        // Refresh the data
        await fetchItems();
        
        toast({
          title: "Úspěch",
          description: "Pořadí položek bylo aktualizováno",
        });
      }
    }
  };

  return (
    <>
      <Card className="rounded-2xl shadow border">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-bold text-agent-blue">Roadmap & Backlog Management</CardTitle>
          <div className="flex gap-2">
            <Button 
              variant="outline"
              onClick={() => {
                console.log('Manual refresh clicked');
                fetchItems();
              }}
              className="text-muted-foreground border-border"
            >
              Obnovit data
            </Button>
            <Button 
              onClick={() => {
                try {
                  console.log('Add new item button clicked');
                  console.log('Current showModal state:', showModal);
                  console.log('Current editingItem:', editingItem);
                  resetForm(); // Reset form před otevřením
                  setShowModal(true);
                  console.log('setShowModal(true) called');
                } catch (error) {
                  console.error('Error in add button:', error);
                }
              }}
              className="bg-gradient-to-r from-agent-blue to-agent-purple text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Přidat položku
            </Button>
          </div>
        </CardHeader>
        
        <CardContent>
          {/* Filters */}
          <div className="mb-6 flex flex-wrap gap-4 items-end">
            <div className="flex flex-col">
              <Label htmlFor="category-filter" className="mb-2">Filtr podle kategorie</Label>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Všechny kategorie</SelectItem>
                  <SelectItem value="agent">Agent</SelectItem>
                  <SelectItem value="feature">Funkce / Feature</SelectItem>
                  <SelectItem value="web">Web</SelectItem>
                  <SelectItem value="video-long">Video: Youtube Long</SelectItem>
                  <SelectItem value="video-short">Video: Youtube Short</SelectItem>
                  <SelectItem value="distribution">Distribuce / Business Dev</SelectItem>
                  <SelectItem value="collaboration">Spolupráce / Collab</SelectItem>
                  <SelectItem value="sales">Sales / Affiliate</SelectItem>
                  <SelectItem value="admin">Ostatní / Admin</SelectItem>
                  <SelectItem value="devops">DevOPS</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col">
              <Label htmlFor="sort-filter" className="mb-2">Globální řazení</Label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sort_order">Pořadí</SelectItem>
                  <SelectItem value="priority">Priorita</SelectItem>
                  <SelectItem value="created_at">Datum vytvoření</SelectItem>
                  <SelectItem value="due_date">Termín dokončení</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Kanban Board */}
          {loading ? (
            <div className="text-center py-8">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple mx-auto mb-4" />
              <p className="text-muted-foreground">Načítám...</p>
            </div>
          ) : (
            <DndContext 
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <div className="grid grid-cols-3 gap-6">
                <KanbanColumn
                  title="Backlog"
                  status="planned"
                  items={(items || []).filter(item => 
                    item.status === 'planned' && 
                    (filterCategory === 'all' || item.type === filterCategory)
                  )}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  getUserEmail={getUserEmail}
                  categoryIcons={categoryIcons}
                  categoryColors={categoryColors}
                  priorityColors={priorityColors}
                  formatDate={formatDate}
                  headerColor="bg-gray-500"
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                />
                
                <KanbanColumn
                  title="V procesu"
                  status="in_progress"
                  items={(items || []).filter(item => 
                    item.status === 'in_progress' && 
                    (filterCategory === 'all' || item.type === filterCategory)
                  )}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  getUserEmail={getUserEmail}
                  categoryIcons={categoryIcons}
                  categoryColors={categoryColors}
                  priorityColors={priorityColors}
                  formatDate={formatDate}
                  headerColor="bg-blue-500"
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                />
                
                <KanbanColumn
                  title="Dokončeno"
                  status="completed"
                  items={(items || []).filter(item => 
                    item.status === 'completed' && 
                    (filterCategory === 'all' || item.type === filterCategory)
                  )}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  getUserEmail={getUserEmail}
                  categoryIcons={categoryIcons}
                  categoryColors={categoryColors}
                  priorityColors={priorityColors}
                  formatDate={formatDate}
                  headerColor="bg-green-500"
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                />
              </div>
            </DndContext>
          )}
        </CardContent>
      </Card>

      {/* Modal for creating/editing items */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-[9999] flex items-center justify-center p-4">
          <div className="bg-card dark:bg-gray-800 border-2 border-border dark:border-border rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-foreground">
                  {editingItem ? 'Upravit položku' : 'Nová položka'}
                </h2>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="title">Název *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Zadejte název..."
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="description">Popis</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Zadejte popis..."
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="type">Kategorie</Label>
                    <Select 
                      value={formData.type} 
                      onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Vyberte kategorii" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="agent">Agent</SelectItem>
                        <SelectItem value="feature">Funkce / Feature</SelectItem>
                        <SelectItem value="web">Web</SelectItem>
                        <SelectItem value="video-long">Video: Youtube Long</SelectItem>
                        <SelectItem value="video-short">Video: Youtube Short</SelectItem>
                        <SelectItem value="distribution">Distribuce / Business Dev</SelectItem>
                        <SelectItem value="collaboration">Spolupráce / Collab</SelectItem>
                        <SelectItem value="sales">Sales / Affiliate</SelectItem>
                        <SelectItem value="admin">Ostatní / Admin</SelectItem>
                        <SelectItem value="devops">DevOPS</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="priority">Priorita</Label>
                    <Select 
                      value={formData.priority} 
                      onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Vyberte prioritu" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Nízká</SelectItem>
                        <SelectItem value="medium">Střední</SelectItem>
                        <SelectItem value="high">Vysoká</SelectItem>
                        <SelectItem value="critical">Kritická</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select 
                      value={formData.status} 
                      onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Vyberte status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="planned">Backlog</SelectItem>
                        <SelectItem value="in_progress">V procesu</SelectItem>
                        <SelectItem value="completed">Dokončeno</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="estimated_hours">Odhadované hodiny</Label>
                    <Input
                      id="estimated_hours"
                      type="number"
                      value={formData.estimated_hours}
                      onChange={(e) => setFormData(prev => ({ ...prev, estimated_hours: e.target.value }))}
                      placeholder="8"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="assigned_to">Přiřazeno</Label>
                  <Select 
                    value={formData.assigned_to} 
                    onValueChange={(value) => setFormData(prev => ({ ...prev, assigned_to: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Vyberte uživatele" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unassigned">Nepřiřazeno</SelectItem>
                      {users?.map((user) => (
                        <SelectItem key={user.id} value={user.id}>
                          {user.email}
                        </SelectItem>
                      )) || null}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="target_version">Cílová verze</Label>
                  <Input
                    id="target_version"
                    value={formData.target_version}
                    onChange={(e) => setFormData(prev => ({ ...prev, target_version: e.target.value }))}
                    placeholder="v2.1"
                  />
                </div>

                <div>
                  <Label htmlFor="due_date">Termín dokončení</Label>
                  <Input
                    id="due_date"
                    type="date"
                    value={formData.due_date}
                    onChange={(e) => setFormData(prev => ({ ...prev, due_date: e.target.value }))}
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <Button type="submit">
                    {editingItem ? 'Uložit změny' : 'Vytvořit'}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => {
                      setShowModal(false);
                      resetForm();
                    }}
                  >
                    Zrušit
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RoadmapBacklogManagement; 