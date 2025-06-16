import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { 
  Plus, 
  Edit, 
  Trash2, 
  Calendar,
  Clock,
  User,
  Tag,
  CheckCircle,
  CircleDot,
  Pause,
  XCircle,
  AlertTriangle,
  Bug,
  Lightbulb,
  Zap,
  Settings,
  X,
  GripVertical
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

interface User {
  id: string;
  email: string;
}

interface SortableItemProps {
  item: RoadmapItem;
  onEdit: (item: RoadmapItem) => void;
  onDelete: (id: string) => void;
  getUserEmail: (userId: string) => string;
  typeIcons: Record<string, JSX.Element>;
  typeColors: Record<string, string>;
  priorityColors: Record<string, string>;
  statusIcons: Record<string, JSX.Element>;
  statusColors: Record<string, string>;
  formatDate: (dateString: string) => string;
}

const SortableItem: React.FC<SortableItemProps> = ({
  item,
  onEdit,
  onDelete,
  getUserEmail,
  typeIcons,
  typeColors,
  priorityColors,
  statusIcons,
  statusColors,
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
    opacity: isDragging ? 0.8 : 1,
  };

  return (
    <tr ref={setNodeRef} style={style} className={isDragging ? 'bg-gray-50' : ''}>
      <td className="p-4">
        <div className="flex items-center gap-2">
          <div {...attributes} {...listeners} className="cursor-grab hover:cursor-grabbing">
            <GripVertical className="h-4 w-4 text-gray-400" />
          </div>
          <div>
            <div className="font-semibold">{item.title}</div>
            {item.description && (
              <div className="text-sm text-gray-500 mt-1">{item.description}</div>
            )}
          </div>
        </div>
      </td>
      <td className="p-4">
        <Badge className={`${typeColors[item.type as keyof typeof typeColors]} flex items-center gap-1 w-fit`}>
          {typeIcons[item.type as keyof typeof typeIcons]}
          {item.type === 'feature' && 'Funkce'}
          {item.type === 'bug' && 'Chyba'}
          {item.type === 'improvement' && 'Vylepšení'}
          {item.type === 'refactor' && 'Refaktoring'}
        </Badge>
      </td>
      <td className="p-4">
        <Badge className={priorityColors[item.priority as keyof typeof priorityColors]}>
          {item.priority === 'low' && 'Nízká'}
          {item.priority === 'medium' && 'Střední'}
          {item.priority === 'high' && 'Vysoká'}
          {item.priority === 'critical' && 'Kritická'}
        </Badge>
      </td>
      <td className="p-4">
        <Badge className={`${statusColors[item.status as keyof typeof statusColors]} flex items-center gap-1 w-fit`}>
          {statusIcons[item.status as keyof typeof statusIcons]}
          {item.status === 'planned' && 'Naplánováno'}
          {item.status === 'in_progress' && 'V běhu'}
          {item.status === 'testing' && 'Testování'}
          {item.status === 'completed' && 'Dokončeno'}
          {item.status === 'cancelled' && 'Zrušeno'}
        </Badge>
      </td>
      <td className="p-4">
        {item.assigned_to ? (
          <div className="flex items-center gap-1">
            <User className="h-4 w-4" />
            {getUserEmail(item.assigned_to)}
          </div>
        ) : (
          <span className="text-gray-400">Nepřiřazeno</span>
        )}
      </td>
      <td className="p-4">{formatDate(item.created_at)}</td>
      <td className="p-4">
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(item)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDelete(item.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </td>
    </tr>
  );
};

const RoadmapBacklogManagement = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const { items, loading, fetchItems, createItem, updateItem, deleteItem, updateItemOrder } = useRoadmapBacklog();
  const [users, setUsers] = useState<User[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [editingItem, setEditingItem] = useState<RoadmapItem | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'feature' as string,
    priority: 'medium' as string,
    status: 'planned' as string,
    estimated_hours: '',
    assigned_to: '',
    labels: [] as string[],
    target_version: '',
    due_date: ''
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const typeIcons = {
    feature: <Lightbulb className="h-4 w-4 text-green-500" />,
    bug: <Bug className="h-4 w-4 text-red-500" />,
    improvement: <Zap className="h-4 w-4 text-blue-500" />,
    refactor: <Settings className="h-4 w-4 text-purple-500" />
  };

  const typeColors = {
    feature: 'bg-green-100 text-green-800',
    bug: 'bg-red-100 text-red-800',
    improvement: 'bg-blue-100 text-blue-800',
    refactor: 'bg-purple-100 text-purple-800'
  };

  const priorityColors = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800'
  };

  const statusIcons = {
    planned: <CircleDot className="h-4 w-4 text-gray-500" />,
    in_progress: <Clock className="h-4 w-4 text-blue-500" />,
    testing: <AlertTriangle className="h-4 w-4 text-yellow-500" />,
    completed: <CheckCircle className="h-4 w-4 text-green-500" />,
    cancelled: <XCircle className="h-4 w-4 text-red-500" />
  };

  const statusColors = {
    planned: 'bg-gray-100 text-gray-800',
    in_progress: 'bg-blue-100 text-blue-800',
    testing: 'bg-yellow-100 text-yellow-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  };

  useEffect(() => {
    fetchItems();
    fetchUsers();
  }, [fetchItems]);

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('user_id, role')
        .eq('role', 'admin');

      if (error) throw error;

      if (data && data.length > 0) {
        const userIds = data.map(ur => ur.user_id);
        
        // Simplified user list for now - just use mock data
        const mockAdminUsers = [
          { id: '1', email: 'admin@mai.cz' },
          { id: '2', email: 'developer@mai.cz' }
        ];
        
        setUsers(mockAdminUsers);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      type: 'feature',
      priority: 'medium',
      status: 'planned',
      estimated_hours: '',
      assigned_to: '',
      labels: [],
      target_version: '',
      due_date: ''
    });
    setEditingItem(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      toast({
        title: "Chyba",
        description: "Název je povinný",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsCreating(true);
      
      const itemData = {
        title: formData.title.trim(),
        description: formData.description.trim() || undefined,
        type: formData.type,
        priority: formData.priority,
        status: formData.status,
        estimated_hours: formData.estimated_hours ? parseInt(formData.estimated_hours) : undefined,
        assigned_to: formData.assigned_to || undefined,
        labels: formData.labels.length > 0 ? formData.labels : undefined,
        target_version: formData.target_version.trim() || undefined,
        due_date: formData.due_date ? new Date(formData.due_date).toISOString() : undefined,
        created_by: user?.id,
        sort_order: editingItem ? editingItem.sort_order : Math.max(...items.map(item => item.sort_order || 0), 0) + 1,
      };

      let success = false;
      if (editingItem) {
        success = await updateItem(editingItem.id, itemData);
      } else {
        success = await createItem(itemData);
      }

      if (success) {
        resetForm();
        setShowModal(false);
      }
    } catch (error) {
      console.error('Error saving roadmap item:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se uložit položku",
        variant: "destructive"
      });
    } finally {
      setIsCreating(false);
    }
  };

  const handleEdit = (item: RoadmapItem) => {
    setFormData({
      title: item.title,
      description: item.description || '',
      type: item.type,
      priority: item.priority,
      status: item.status,
      estimated_hours: item.estimated_hours?.toString() || '',
      assigned_to: item.assigned_to || '',
      labels: item.labels || [],
      target_version: item.target_version || '',
      due_date: item.due_date ? new Date(item.due_date).toISOString().split('T')[0] : ''
    });
    setEditingItem(item);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Opravdu chcete smazat tuto položku?')) return;
    await deleteItem(id);
  };

  const handleCreateNew = () => {
    resetForm();
    setShowModal(true);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('cs-CZ');
  };

  const getUserEmail = (userId: string) => {
    const user = users.find(u => u.id === userId);
    return user?.email || 'Neznámý uživatel';
  };

  const handleLabelsChange = (value: string) => {
    const labels = value.split(',').map(label => label.trim()).filter(label => label);
    setFormData(prev => ({ ...prev, labels }));
  };

  const filteredItems = items.filter(item => {
    const statusMatch = filterStatus === 'all' || item.status === filterStatus;
    const typeMatch = filterType === 'all' || item.type === filterType;
    return statusMatch && typeMatch;
  });

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = filteredItems.findIndex(item => item.id === active.id);
      const newIndex = filteredItems.findIndex(item => item.id === over?.id);

      const newOrder = arrayMove(filteredItems, oldIndex, newIndex);
      
      // Update sort_order for all affected items
      const updates = newOrder.map((item, index) => ({
        id: item.id,
        sort_order: index
      }));

      await updateItemOrder(updates);
    }
  };

  return (
    <>
      <Card className="rounded-2xl shadow bg-white">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg font-bold text-agent-blue flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Roadmap / Backlog
            </CardTitle>
            <Button 
              onClick={handleCreateNew}
              className="bg-gradient-to-r from-agent-blue to-agent-purple text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Nová položka
            </Button>
          </div>
        </CardHeader>
        
        <CardContent>
          {/* Filters */}
          <div className="mb-6 flex gap-4">
            <div className="flex flex-col">
              <Label htmlFor="status-filter" className="mb-2">Filtr podle statusu</Label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Všechny statusy</SelectItem>
                  <SelectItem value="planned">Naplánováno</SelectItem>
                  <SelectItem value="in_progress">V běhu</SelectItem>
                  <SelectItem value="testing">Testování</SelectItem>
                  <SelectItem value="completed">Dokončeno</SelectItem>
                  <SelectItem value="cancelled">Zrušeno</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex flex-col">
              <Label htmlFor="type-filter" className="mb-2">Filtr podle typu</Label>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Všechny typy</SelectItem>
                  <SelectItem value="feature">Funkce</SelectItem>
                  <SelectItem value="bug">Chyba</SelectItem>
                  <SelectItem value="improvement">Vylepšení</SelectItem>
                  <SelectItem value="refactor">Refaktoring</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Items Table with Drag and Drop */}
          {loading ? (
            <div className="text-center py-8">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple mx-auto mb-4" />
              <p className="text-gray-600">Načítám...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <DndContext 
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-medium text-gray-700">Název</th>
                      <th className="text-left p-4 font-medium text-gray-700">Typ</th>
                      <th className="text-left p-4 font-medium text-gray-700">Priorita</th>
                      <th className="text-left p-4 font-medium text-gray-700">Status</th>
                      <th className="text-left p-4 font-medium text-gray-700">Přiřazeno</th>
                      <th className="text-left p-4 font-medium text-gray-700">Vytvořeno</th>
                      <th className="text-left p-4 font-medium text-gray-700">Akce</th>
                    </tr>
                  </thead>
                  <tbody>
                    <SortableContext 
                      items={filteredItems.map(item => item.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      {filteredItems.map(item => (
                        <SortableItem
                          key={item.id}
                          item={item}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                          getUserEmail={getUserEmail}
                          typeIcons={typeIcons}
                          typeColors={typeColors}
                          priorityColors={priorityColors}
                          statusIcons={statusIcons}
                          statusColors={statusColors}
                          formatDate={formatDate}
                        />
                      ))}
                    </SortableContext>
                  </tbody>
                </table>
              </DndContext>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Simple Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">
                  {editingItem ? 'Upravit položku' : 'Nová položka'}
                </h2>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowModal(false)}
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
                    <Label htmlFor="type">Typ</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="feature">Funkce</SelectItem>
                        <SelectItem value="bug">Chyba</SelectItem>
                        <SelectItem value="improvement">Vylepšení</SelectItem>
                        <SelectItem value="refactor">Refaktoring</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="priority">Priorita</Label>
                    <Select value={formData.priority} onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value }))}>
                      <SelectTrigger>
                        <SelectValue />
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
                    <Select value={formData.status} onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="planned">Naplánováno</SelectItem>
                        <SelectItem value="in_progress">V běhu</SelectItem>
                        <SelectItem value="testing">Testování</SelectItem>
                        <SelectItem value="completed">Dokončeno</SelectItem>
                        <SelectItem value="cancelled">Zrušeno</SelectItem>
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
                  <Label htmlFor="target_version">Cílová verze</Label>
                  <Input
                    id="target_version"
                    value={formData.target_version}
                    onChange={(e) => setFormData(prev => ({ ...prev, target_version: e.target.value }))}
                    placeholder="v2.1"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <Button type="submit" disabled={isCreating}>
                    {isCreating ? 'Ukládám...' : (editingItem ? 'Uložit změny' : 'Vytvořit')}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowModal(false)}>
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