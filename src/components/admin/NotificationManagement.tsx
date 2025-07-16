import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { 
  Bell, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  Send, 
  Info, 
  Star, 
  AlertTriangle, 
  Zap,
  Target
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

interface Notification {
  id: string;
  title: string;
  content: string;
  type: 'update' | 'news' | 'tooltip' | 'announcement';
  priority: number;
  target_audience: string;
  is_published: boolean;
  action_url?: string;
  action_text?: string;
  expires_at?: string;
  created_at: string;
  published_at?: string;
  created_by?: string;
}

const NotificationManagement = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [editingNotification, setEditingNotification] = useState<Notification | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'announcement' as 'update' | 'news' | 'tooltip' | 'announcement',
    priority: 5,
    target_audience: 'all',
    action_url: '',
    action_text: '',
    expires_at: '',
    is_published: false
  });

  const typeIcons = {
    update: <Zap className="h-4 w-4 text-blue-500" />,
    news: <Info className="h-4 w-4 text-green-500" />,
    tooltip: <Star className="h-4 w-4 text-yellow-500" />,
    announcement: <AlertTriangle className="h-4 w-4 text-orange-500" />
  };

  const typeColors = {
    update: 'bg-blue-100 text-blue-800',
    news: 'bg-green-100 text-green-800',
    tooltip: 'bg-yellow-100 text-yellow-800',
    announcement: 'bg-orange-100 text-orange-800'
  };

  const audienceOptions = [
    { value: 'all', label: 'Všichni uživatelé' },
    { value: 'admins', label: 'Pouze administrátoři' },
    { value: 'users', label: 'Pouze běžní uživatelé' },
    { value: 'new_users', label: 'Noví uživatelé (< 30 dní)' },
    { value: 'active_users', label: 'Aktivní uživatelé' }
  ];

  const typeOptions = [
    { value: 'announcement', label: 'Oznámení', icon: typeIcons.announcement },
    { value: 'update', label: 'Aktualizace', icon: typeIcons.update },
    { value: 'news', label: 'Novinka', icon: typeIcons.news },
    { value: 'tooltip', label: 'Tip', icon: typeIcons.tooltip }
  ];

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setNotifications((data as Notification[]) || []);
    } catch (error) {
      console.error('Error fetching notifications:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst notifikace",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      type: 'announcement',
      priority: 5,
      target_audience: 'all',
      action_url: '',
      action_text: '',
      expires_at: '',
      is_published: false
    });
    setEditingNotification(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.content.trim()) {
      toast({
        title: "Chyba",
        description: "Vyplňte povinná pole",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsCreating(true);
      
      const notificationData = {
        title: formData.title.trim(),
        content: formData.content.trim(),
        type: formData.type,
        priority: formData.priority,
        target_audience: formData.target_audience,
        action_url: formData.action_url.trim() || null,
        action_text: formData.action_text.trim() || null,
        expires_at: formData.expires_at ? new Date(formData.expires_at).toISOString() : null,
        is_published: formData.is_published,
        published_at: formData.is_published ? new Date().toISOString() : null,
        created_by: user?.id
      };

      if (editingNotification) {
        const { error } = await supabase
          .from('notifications')
          .update(notificationData)
          .eq('id', editingNotification.id);

        if (error) throw error;
        
        toast({
          title: "Úspěch",
          description: "Notifikace byla aktualizována"
        });
      } else {
        const { error } = await supabase
          .from('notifications')
          .insert([notificationData]);

        if (error) throw error;
        
        toast({
          title: "Úspěch",
          description: "Notifikace byla vytvořena"
        });
      }

      resetForm();
      setDialogOpen(false);
      fetchNotifications();
    } catch (error) {
      console.error('Error saving notification:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se uložit notifikaci",
        variant: "destructive"
      });
    } finally {
      setIsCreating(false);
    }
  };

  const handleEdit = (notification: Notification) => {
    setFormData({
      title: notification.title,
      content: notification.content,
      type: notification.type,
      priority: notification.priority,
      target_audience: notification.target_audience,
      action_url: notification.action_url || '',
      action_text: notification.action_text || '',
      expires_at: notification.expires_at ? new Date(notification.expires_at).toISOString().split('T')[0] : '',
      is_published: notification.is_published
    });
    setEditingNotification(notification);
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Opravdu chcete smazat tuto notifikaci?')) return;

    try {
      const { error } = await supabase
        .from('notifications')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: "Úspěch",
        description: "Notifikace byla smazána"
      });
      
      fetchNotifications();
    } catch (error) {
      console.error('Error deleting notification:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se smazat notifikaci",
        variant: "destructive"
      });
    }
  };

  const togglePublished = async (id: string, currentState: boolean) => {
    try {
      const { error } = await supabase
        .from('notifications')
        .update({ 
          is_published: !currentState,
          published_at: !currentState ? new Date().toISOString() : null
        })
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: "Úspěch",
        description: !currentState ? "Notifikace byla publikována" : "Notifikace byla skryta"
      });
      
      fetchNotifications();
    } catch (error) {
      console.error('Error toggling notification:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se změnit stav notifikace",
        variant: "destructive"
      });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('cs-CZ', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleCreateNew = () => {
    resetForm();
    setDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header with Create Button */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Správa notifikací</h2>
          <p className="text-muted-foreground">Vytvářejte a spravujte notifikace pro uživatele</p>
        </div>
        
        <Button onClick={handleCreateNew} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Plus className="h-4 w-4 mr-2" />
          Nová notifikace
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Celkem notifikací</p>
                <p className="text-2xl font-bold">{notifications.length}</p>
              </div>
              <Bell className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Publikované</p>
                <p className="text-2xl font-bold text-green-600">
                  {notifications.filter(n => n.is_published).length}
                </p>
              </div>
              <Eye className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Koncepty</p>
                <p className="text-2xl font-bold text-muted-foreground">
                  {notifications.filter(n => !n.is_published).length}
                </p>
              </div>
              <EyeOff className="h-8 w-8 text-gray-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Aktivní</p>
                <p className="text-2xl font-bold text-blue-600">
                  {notifications.filter(n => 
                    n.is_published && 
                    (!n.expires_at || new Date(n.expires_at) > new Date())
                  ).length}
                </p>
              </div>
              <Target className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notifications Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Seznam notifikací
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
            </div>
          ) : notifications.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Bell className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Zatím nemáte žádné notifikace</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Název</TableHead>
                  <TableHead>Typ</TableHead>
                  <TableHead>Cílová skupina</TableHead>
                  <TableHead>Stav</TableHead>
                  <TableHead>Priorita</TableHead>
                  <TableHead>Vytvořeno</TableHead>
                  <TableHead>Akce</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {notifications.map((notification) => (
                  <TableRow key={notification.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{notification.title}</div>
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {notification.content}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {typeIcons[notification.type]}
                        <Badge className={typeColors[notification.type]}>
                          {typeOptions.find(t => t.value === notification.type)?.label}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {audienceOptions.find(a => a.value === notification.target_audience)?.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={notification.is_published ? "default" : "secondary"}>
                        {notification.is_published ? "Publikováno" : "Koncept"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{notification.priority}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-gray-500">
                      {formatDate(notification.created_at)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(notification)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => togglePublished(notification.id, notification.is_published)}
                        >
                          {notification.is_published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(notification.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingNotification ? 'Upravit notifikaci' : 'Vytvořit novou notifikaci'}
            </DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Název *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="Název notifikace"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="type">Typ</Label>
                <Select value={formData.type} onValueChange={(value: any) => setFormData({...formData, type: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {typeOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex items-center gap-2">
                          {option.icon}
                          {option.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Obsah *</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                placeholder="Obsah notifikace"
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="priority">Priorita (1-10)</Label>
                <Input
                  id="priority"
                  type="number"
                  min="1"
                  max="10"
                  value={formData.priority}
                  onChange={(e) => setFormData({...formData, priority: parseInt(e.target.value)})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="target_audience">Cílová skupina</Label>
                <Select value={formData.target_audience} onValueChange={(value) => setFormData({...formData, target_audience: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {audienceOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="action_url">URL akce (volitelné)</Label>
                <Input
                  id="action_url"
                  value={formData.action_url}
                  onChange={(e) => setFormData({...formData, action_url: e.target.value})}
                  placeholder="https://..."
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="action_text">Text tlačítka</Label>
                <Input
                  id="action_text"
                  value={formData.action_text}
                  onChange={(e) => setFormData({...formData, action_text: e.target.value})}
                  placeholder="Zobrazit více"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="expires_at">Datum vypršení (volitelné)</Label>
              <Input
                id="expires_at"
                type="date"
                value={formData.expires_at}
                onChange={(e) => setFormData({...formData, expires_at: e.target.value})}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="is_published"
                checked={formData.is_published}
                onCheckedChange={(checked) => setFormData({...formData, is_published: checked})}
              />
              <Label htmlFor="is_published">Publikovat okamžitě</Label>
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="submit" disabled={isCreating} className="flex-1">
                {isCreating ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent mr-2" />
                    Ukládám...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    {editingNotification ? 'Uložit změny' : 'Vytvořit notifikaci'}
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Zrušit
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default NotificationManagement; 