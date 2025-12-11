import { useState, useEffect } from "react";
import { Bell, X, ExternalLink, Info, Star, AlertTriangle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

interface Notification {
  id: string;
  title: string;
  content: string;
  type: 'update' | 'news' | 'tooltip' | 'announcement';
  priority: number;
  published_at: string;
  expires_at?: string;
  icon?: string;
  action_url?: string;
  action_text?: string;
  is_read?: boolean;
  is_dismissed?: boolean;
}

const NotificationDropdown = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const getTypeIcon = (type: string, iconName?: string) => {
    if (iconName) return null; // Could implement custom icon mapping here
    
    switch (type) {
      case 'update':
        return <Zap className="h-4 w-4 text-blue-500" />;
      case 'news':
        return <Info className="h-4 w-4 text-green-500" />;
      case 'tooltip':
        return <Star className="h-4 w-4 text-yellow-500" />;
      case 'announcement':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      default:
        return <Info className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'update':
        return 'bg-blue-100 text-blue-800';
      case 'news':
        return 'bg-green-100 text-green-800';
      case 'tooltip':
        return 'bg-yellow-100 text-yellow-800';
      case 'announcement':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'před chvílí';
    if (diffInHours < 24) return `před ${diffInHours}h`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `před ${diffInDays}d`;
    
    return date.toLocaleDateString('cs-CZ');
  };

  const fetchNotifications = async () => {
    if (!user) return;

    try {
      setLoading(true);

      // Get published notifications that haven't expired
      const { data: notificationsData, error: notificationsError } = await supabase
        .from('notifications')
        .select('*')
        .eq('is_published', true)
        .or('expires_at.is.null,expires_at.gt.' + new Date().toISOString())
        .order('priority', { ascending: false })
        .order('published_at', { ascending: false })
        .limit(20);

      if (notificationsError) throw notificationsError;

      // Get user's notification statuses
      const { data: userNotifications, error: userNotificationsError } = await supabase
        .from('user_notifications')
        .select('notification_id, is_read, is_dismissed')
        .eq('user_id', user.id);

      if (userNotificationsError) throw userNotificationsError;

      // Merge the data
      const userNotificationMap = new Map(
        userNotifications?.map(un => [un.notification_id, un]) || []
      );

      const mergedNotifications = notificationsData?.map(notification => ({
        ...notification,
        is_read: userNotificationMap.get(notification.id)?.is_read || false,
        is_dismissed: userNotificationMap.get(notification.id)?.is_dismissed || false,
      })).filter(n => !n.is_dismissed) || [];

      setNotifications(mergedNotifications);
      setUnreadCount(mergedNotifications.filter(n => !n.is_read).length);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (notificationId: string) => {
    if (!user) return;

    try {
      await supabase
        .from('user_notifications')
        .upsert({
          user_id: user.id,
          notification_id: notificationId,
          is_read: true,
          read_at: new Date().toISOString(),
        });

      setNotifications(prev => 
        prev.map(n => n.id === notificationId ? { ...n, is_read: true } : n)
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const dismissNotification = async (notificationId: string) => {
    if (!user) return;

    try {
      await supabase
        .from('user_notifications')
        .upsert({
          user_id: user.id,
          notification_id: notificationId,
          is_dismissed: true,
          dismissed_at: new Date().toISOString(),
        });

      setNotifications(prev => prev.filter(n => n.id !== notificationId));
      setUnreadCount(prev => {
        const notification = notifications.find(n => n.id === notificationId);
        return notification && !notification.is_read ? Math.max(0, prev - 1) : prev;
      });
    } catch (error) {
      console.error('Error dismissing notification:', error);
    }
  };

  const markAllAsRead = async () => {
    if (!user || notifications.length === 0) return;

    try {
      const unreadNotifications = notifications.filter(n => !n.is_read);
      
      await Promise.all(
        unreadNotifications.map(notification =>
          supabase
            .from('user_notifications')
            .upsert({
              user_id: user.id,
              notification_id: notification.id,
              is_read: true,
              read_at: new Date().toISOString(),
            })
        )
      );

      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  };

  useEffect(() => {
    if (user) {
      fetchNotifications();
    }
  }, [user]);

  useEffect(() => {
    if (isOpen && unreadCount > 0) {
      // Mark notifications as read when dropdown is opened
      const timer = setTimeout(() => {
        const unreadNotifications = notifications.filter(n => !n.is_read);
        unreadNotifications.forEach(notification => {
          markAsRead(notification.id);
        });
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [isOpen, notifications, unreadCount]);

  if (!user) return null;

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative h-10 w-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
          <Bell className="h-5 w-5 text-gray-700 dark:text-gray-300" />
          {unreadCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-slate-700 dark:bg-slate-600 hover:bg-slate-700 dark:hover:bg-slate-600"
            >
              {unreadCount > 9 ? '9+' : unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end" 
        className="w-80 max-h-96 overflow-y-auto"
        sideOffset={5}
      >
        <div className="flex items-center justify-between px-3 py-2">
          <DropdownMenuLabel className="text-sm font-semibold">
            Notifikace
          </DropdownMenuLabel>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={markAllAsRead}
              className="text-xs h-6 px-2"
            >
              Označit vše jako přečtené
            </Button>
          )}
        </div>
        <DropdownMenuSeparator />

        {loading ? (
          <div className="px-3 py-4 text-center text-sm text-muted-foreground">
            Načítám notifikace...
          </div>
        ) : notifications.length === 0 ? (
          <div className="px-3 py-4 text-center text-sm text-muted-foreground">
            Žádné nové notifikace
          </div>
        ) : (
          <div className="max-h-80 overflow-y-auto">
            {notifications.map((notification) => (
              <DropdownMenuItem 
                key={notification.id} 
                className="flex-col items-start p-3 cursor-pointer hover:bg-muted"
                onClick={() => {
                  if (!notification.is_read) {
                    markAsRead(notification.id);
                  }
                  if (notification.action_url) {
                    window.open(notification.action_url, '_blank');
                  }
                }}
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <div className="flex items-start gap-2 flex-1">
                    {getTypeIcon(notification.type, notification.icon)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-medium leading-none">
                          {notification.title}
                        </p>
                        {!notification.is_read && (
                          <div className="h-2 w-2 bg-blue-600 rounded-full" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mb-2 line-clamp-3">
                        {notification.content}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge 
                            variant="secondary" 
                            className={`text-xs ${getTypeColor(notification.type)}`}
                          >
                            {notification.type === 'update' && 'Aktualizace'}
                            {notification.type === 'news' && 'Novinka'}
                            {notification.type === 'tooltip' && 'Tip'}
                            {notification.type === 'announcement' && 'Oznámení'}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {formatTimeAgo(notification.published_at)}
                          </span>
                        </div>
                        {notification.action_url && (
                          <ExternalLink className="h-3 w-3 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 hover:bg-red-100"
                    onClick={(e) => {
                      e.stopPropagation();
                      dismissNotification(notification.id);
                    }}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </DropdownMenuItem>
            ))}
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NotificationDropdown; 