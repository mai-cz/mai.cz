import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserRole } from "@/hooks/useUserRoles";
import { Users, Shield, User, Eye, Building2, Target, Brain, Zap, Phone, Globe, Calendar, Mail, Crown, Award, Search, UserCheck, UserX, RefreshCw, CheckCircle, Clock, MoreVertical, Trash2, Ban, Send, MessageSquare, Activity, FileText, Code, Users as UsersIcon, Copy, Download, ShoppingCart, Package, TrendingUp, Home, Car, Briefcase, GraduationCap, Sparkles, Coins } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MessageSquare as MessageSquareIcon, Activity as ActivityIcon, FileText as FileTextIcon, Code as CodeIcon, Users as UsersIconIcon } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface UserData {
  id: string;
  email: string;
  name: string;
  first_name?: string;
  last_name?: string;
  avatar_url?: string;
  phone?: string;
  website?: string;
  company?: string;
  created_at: string;
  last_sign_in_at?: string;
  email_confirmed_at?: string;
  email_verified?: boolean;
  phone_verified?: boolean;
  role: string;
  subscription_type?: string;
  subscription_status?: string;
  subscription_expires_at?: string;
  company_name?: string;
  industry?: string;
  company_size?: string;
  goals?: string[];
  experience_level?: string;
  ai_preference?: string;
  work_style?: string;
  ai_savviness?: string;
  problems_expectations?: string;
  onboarding_completed?: boolean;
  onboarding_phone?: string;
  onboarding_use_cases?: string[];
  onboarding_company_info?: any;
  user_industry?: string; // Přidáno pole pro obor/profesi
  is_active?: boolean;
  is_blocked?: boolean;
  credits_balance?: number;
  credits_monthly_used?: number;
  credits_monthly_limit?: number;
}

interface UserActivity {
  type: 'login' | 'quick_function' | 'community_post' | 'data_upload' | 'news_view' | 'marketplace_agent' | 'user_activity' | 'community_message' | 'brand_activity' | 'marketplace_analysis';
  title: string;
  description?: string;
  timestamp: string;
  icon: React.ReactNode;
  color: string;
  content?: string; // Vygenerovaný obsah pro prohlížení
  metadata?: any; // Dodatečná metadata
  itemId?: string; // ID záznamu pro načtení detailů
}

interface ActivityDetailModalProps {
  activity: UserActivity | null;
  isOpen: boolean;
  onClose: () => void;
}

const getRoleBadgeColor = (role: UserRole) => {
  switch (role) {
    case "admin":
      return "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300";
    case "user":
      return "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300";
    default:
      return "bg-muted text-muted-foreground";
  }
};

const getRoleIcon = (role: UserRole) => {
  switch (role) {
    case "admin":
      return <Shield className="h-4 w-4" />;
    case "user":
      return <User className="h-4 w-4" />;
    default:
      return <User className="h-4 w-4" />;
  }
};

// Funkce pro mapování industry/profese na název a ikonu
const getIndustryDisplay = (industry: string | undefined) => {
  if (!industry) return { name: 'Nezadáno', icon: <User className="h-3 w-3" />, color: 'text-gray-500' };
  
  const industryMap: { [key: string]: { name: string; icon: React.ReactNode; color: string } } = {
    'eshopaři': { 
      name: 'Eshopaři', 
      icon: <ShoppingCart className="h-3 w-3" />, 
      color: 'text-emerald-600 dark:text-emerald-400' 
    },
    'bazaristi': { 
      name: 'Bazaristi', 
      icon: <Package className="h-3 w-3" />, 
      color: 'text-orange-600 dark:text-orange-400' 
    },
    'markeťáci': { 
      name: 'Markeťáci', 
      icon: <TrendingUp className="h-3 w-3" />, 
      color: 'text-blue-600 dark:text-blue-400' 
    },
    'realiťáci': { 
      name: 'Realiťáci', 
      icon: <Home className="h-3 w-3" />, 
      color: 'text-purple-600 dark:text-purple-400' 
    },
    'auto-moto': { 
      name: 'Auto/Moto', 
      icon: <Car className="h-3 w-3" />, 
      color: 'text-red-600 dark:text-red-400' 
    },
    'freelanceři': { 
      name: 'Freelanceři', 
      icon: <Briefcase className="h-3 w-3" />, 
      color: 'text-indigo-600 dark:text-indigo-400' 
    },
    'studenti': { 
      name: 'Studenti', 
      icon: <GraduationCap className="h-3 w-3" />, 
      color: 'text-green-600 dark:text-green-400' 
    },
    'podnikatelé': { 
      name: 'Podnikatelé', 
      icon: <Building2 className="h-3 w-3" />, 
      color: 'text-slate-600 dark:text-slate-400' 
    },
    'ai-tools': { 
      name: 'AI nástroje', 
      icon: <Sparkles className="h-3 w-3" />, 
      color: 'text-yellow-600 dark:text-yellow-400' 
    }
  };
  
  return industryMap[industry] || { 
    name: industry, 
    icon: <User className="h-3 w-3" />, 
    color: 'text-gray-600 dark:text-gray-400' 
  };
};

const getSubscriptionBadge = (type?: string, status?: string, expiresAt?: string) => {
  if (!type) return null;

  const isExpired = expiresAt && new Date(expiresAt) < new Date();
  const badgeClass = isExpired || status === 'canceled' || status === 'expired'
    ? 'bg-muted text-muted-foreground'
    : type === 'enterprise'
    ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300'
    : type === 'pro'
    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
    : type === 'basic'
    ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
    : 'bg-muted text-muted-foreground';

  const icon = (type === 'pro' || type === 'enterprise') ? <Crown className="h-3 w-3 mr-1" /> : null;

  return (
    <Badge className={badgeClass}>
      {icon}
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </Badge>
  );
};

// Komponenta pro detail aktivity s možností prohlížení obsahu
function ActivityDetailModal({ activity, isOpen, onClose }: ActivityDetailModalProps) {
  const [fullContent, setFullContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const loadFullContent = async () => {
    if (!activity || !activity.itemId) return;
    
    setIsLoading(true);
    try {
      let content = '';
      
      if (activity.type === 'quick_function') {
        const { data } = await supabase
          .from('quick_function_history')
          .select('generated_content, input_data')
          .eq('id', activity.itemId)
          .single();
        
        if (data) {
          content = data.generated_content;
        }
      } else if (activity.type === 'marketplace_agent' || activity.type === 'marketplace_analysis') {
        const { data } = await supabase
          .from('marketplace_analysis_history')
          .select('generated_ads, product_analysis')
          .eq('id', activity.itemId)
          .single();
        
        if (data) {
          // Zkombinujeme všechny vygenerované inzeráty
          const ads = data.generated_ads || [];
          content = ads.map((ad: any, index: number) => 
            `**${ad.platform || 'Platform'} ${index + 1}:**\n\n${ad.description || ad.content || ''}\n\n---\n\n`
          ).join('');
        }
      } else if (activity.type === 'community_post') {
        const { data } = await supabase
          .from('community_posts')
          .select('content, title')
          .eq('id', activity.itemId)
          .single();
        
        if (data) {
          content = `**${data.title}**\n\n${data.content}`;
        }
      }
      
      setFullContent(content || activity.content || 'Obsah není dostupný');
    } catch (error) {
      console.error('Error loading full content:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst detaily aktivity",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && activity) {
      loadFullContent();
    }
  }, [isOpen, activity]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(fullContent);
    toast({
      title: "Zkopírováno!",
      description: "Obsah byl zkopírován do schránky"
    });
  };

  const downloadAsFile = () => {
    const blob = new Blob([fullContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activity?.title.replace(/[^a-z0-9]/gi, '_')}_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className={`${activity?.color} p-2 bg-muted rounded-lg`}>
              {activity?.icon}
            </div>
            <div>
              <h3 className="text-lg font-semibold">{activity?.title}</h3>
              <p className="text-sm text-muted-foreground">
                {activity?.timestamp && new Date(activity.timestamp).toLocaleDateString('cs-CZ', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-6">
          {activity?.description && (
            <div>
              <h4 className="font-medium text-sm mb-2">Popis aktivity:</h4>
              <p className="text-sm text-muted-foreground bg-muted/30 p-3 rounded-lg">
                {activity.description}
              </p>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-sm">Vygenerovaný obsah:</h4>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={copyToClipboard} disabled={!fullContent}>
                  <Copy className="h-4 w-4 mr-2" />
                  Kopírovat
                </Button>
                <Button size="sm" variant="outline" onClick={downloadAsFile} disabled={!fullContent}>
                  <Download className="h-4 w-4 mr-2" />
                  Stáhnout
                </Button>
              </div>
            </div>
            
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                <span className="ml-2 text-sm text-muted-foreground">Načítám obsah...</span>
              </div>
            ) : (
              <div className="bg-muted/30 p-4 rounded-lg max-h-96 overflow-y-auto">
                <pre className="whitespace-pre-wrap text-sm text-foreground font-mono leading-relaxed">
                  {fullContent || 'Žádný obsah k zobrazení'}
                </pre>
              </div>
            )}
          </div>

          {activity?.metadata && (
            <details className="border border-border rounded-lg">
              <summary className="p-3 cursor-pointer text-sm font-medium hover:bg-muted/30">
                Technické detaily
              </summary>
              <div className="p-3 border-t border-border bg-muted/10">
                <pre className="text-xs text-muted-foreground overflow-x-auto">
                  {JSON.stringify(activity.metadata, null, 2)}
                </pre>
              </div>
            </details>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Komponenta pro aktivity uživatele
function UserActivitiesCard({ userId }: { userId: string }) {
  const [activities, setActivities] = useState<UserActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedActivity, setSelectedActivity] = useState<UserActivity | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [filter, setFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'type'>('date');

  const fetchUserActivities = async () => {
    try {
      setLoading(true);
      const activitiesData: UserActivity[] = [];
      // Načíst rychlé funkce
      const { data: quickFunctions } = await supabase
        .from('quick_function_history')
        .select('id, created_at, function_title, function_type, generated_content')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(20);

      if (quickFunctions) {
        quickFunctions.forEach(qf => {
          activitiesData.push({
            type: 'quick_function',
            title: 'Rychlá funkce',
            description: `${qf.function_title || qf.function_type}`,
            timestamp: qf.created_at,
            icon: <Zap className="w-4 h-4" />,
            color: 'text-blue-600 dark:text-blue-400',
            content: qf.generated_content?.substring(0, 200) + '...',
            itemId: qf.id
          });
        });
      }

      // Načíst marketplace analýzy
      try {
        const { data: marketplaceAnalyses } = await supabase
          .from('marketplace_analysis_history')
          .select('id, created_at, analysis_type, product_name, generated_ads')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(15);



        if (marketplaceAnalyses) {
          marketplaceAnalyses.forEach(analysis => {
            const adCount = Array.isArray(analysis.generated_ads) ? analysis.generated_ads.length : 0;
            activitiesData.push({
              type: 'marketplace_analysis',
              title: 'Monstera agent - Analýza',
              description: `${analysis.product_name || 'Produkt'} (${adCount} inzerátů)`,
              timestamp: analysis.created_at,
              icon: <Brain className="w-4 h-4" />,
              color: 'text-orange-600 dark:text-orange-400',
              itemId: analysis.id
            });
          });
        }
      } catch (error) {
        console.log('Marketplace analysis table not available');
      }

      // Načíst user activities (obecné aktivity)
      try {
        const { data: userActivities } = await supabase
          .from('user_activities')
          .select('id, created_at, activity_type, title, description, metadata')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(15);

        if (userActivities) {
          userActivities.forEach(activity => {
            activitiesData.push({
              type: 'user_activity',
              title: activity.title || activity.activity_type,
              description: activity.description,
              timestamp: activity.created_at,
              icon: <FileText className="w-4 h-4" />,
              color: 'text-indigo-600 dark:text-indigo-400',
              metadata: activity.metadata,
              content: activity.metadata?.output_content || activity.description,
              itemId: activity.id
            });
          });
        }
      } catch (error) {
        console.log('User activities table not available');
      }

      // Načíst příspěvky v komunitě
      const { data: communityPosts } = await supabase
        .from('community_posts')
        .select('id, created_at, title, content')
        .eq('author_id', userId)
        .order('created_at', { ascending: false })
        .limit(10);

      if (communityPosts) {
        communityPosts.forEach(post => {
          activitiesData.push({
            type: 'community_post',
            title: 'Příspěvek v komunitě',
            description: post.title || post.content?.substring(0, 50) + '...',
            timestamp: post.created_at,
            icon: <MessageSquareIcon className="w-4 h-4" />,
            color: 'text-green-600 dark:text-green-400',
            content: post.content,
            itemId: post.id
          });
        });
      }

      // Načíst zprávy v komunitě
      try {
        const { data: communityMessages } = await supabase
          .from('community_messages')
          .select('id, created_at, content')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(8);

        if (communityMessages) {
          communityMessages.forEach(message => {
            activitiesData.push({
              type: 'community_message',
              title: 'Zpráva v live chatu',
              description: message.content?.substring(0, 50) + '...',
              timestamp: message.created_at,
              icon: <MessageSquareIcon className="w-4 h-4" />,
              color: 'text-emerald-600 dark:text-emerald-400',
              content: message.content,
              itemId: message.id
            });
          });
        }
      } catch (error) {
        console.log('Community messages table not available');
      }

      // Načíst nahrání dat
      try {
        const { data: uploads } = await supabase
          .from('user_files')
          .select('id, created_at, file_name, file_type, file_size')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(8);

        if (uploads) {
          uploads.forEach(upload => {
            activitiesData.push({
              type: 'data_upload',
              title: 'Nahrání souboru',
              description: `${upload.file_name} (${upload.file_type}, ${(upload.file_size / 1024).toFixed(1)} KB)`,
              timestamp: upload.created_at,
              icon: <FileText className="w-4 h-4" />,
              color: 'text-purple-600 dark:text-purple-400',
              itemId: upload.id
            });
          });
        }
      } catch (error) {
        console.log('User files table not available');
      }

      // Načíst brand memory aktivity
      try {
        const { data: brandActivities } = await supabase
          .from('brand_profiles')
          .select('id, created_at, name, updated_at')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(5);

        if (brandActivities) {
          brandActivities.forEach(brand => {
            activitiesData.push({
              type: 'brand_activity',
              title: 'Brand profil',
              description: `Práce s brand profilem: ${brand.name}`,
              timestamp: brand.updated_at || brand.created_at,
              icon: <User className="w-4 h-4" />,
              color: 'text-pink-600 dark:text-pink-400',
              itemId: brand.id
            });
          });
        }
      } catch (error) {
        console.log('Brand profiles table not available');
      }

      // Přidat informaci o posledním přihlášení
      try {
        const { data: userAuth } = await supabase.auth.admin.getUserById(userId);
        if (userAuth?.user?.last_sign_in_at) {
          activitiesData.push({
            type: 'login',
            title: 'Přihlášení do systému',
            description: 'Uživatel se přihlásil do aplikace',
            timestamp: userAuth.user.last_sign_in_at,
            icon: <User className="w-4 h-4" />,
            color: 'text-muted-foreground dark:text-muted-foreground'
          });
        }
      } catch (error) {
        console.log('Could not fetch auth data');
      }

      // Seřadit podle času a vzít jen posledních 50 aktivit
      activitiesData.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      const finalActivities = activitiesData.slice(0, 50);
      
      setActivities(finalActivities);

    } catch (error) {
      console.error('Error fetching user activities:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchUserActivities();
    }
  }, [userId]);

  const formatActivityDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'před chvílí';
    } else if (diffInHours < 24) {
      return `před ${Math.floor(diffInHours)} hodinami`;
    } else if (diffInHours < 48) {
      return 'včera';
    } else {
      return date.toLocaleDateString('cs-CZ', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  const getFilteredActivities = () => {
    let filtered = activities;
    
    if (filter !== 'all') {
      filtered = activities.filter(activity => activity.type === filter);
    }
    
    if (sortBy === 'type') {
      filtered = [...filtered].sort((a, b) => a.type.localeCompare(b.type));
    }
    
    return filtered;
  };

  const getActivityTypeLabel = (type: string) => {
    const labels = {
      'quick_function': 'Rychlé funkce',
      'marketplace_analysis': 'Monstera agent',
      'community_post': 'Komunitní příspěvky',
      'community_message': 'Chat zprávy',
      'data_upload': 'Nahrané soubory',
      'brand_activity': 'Brand profily',
      'user_activity': 'Obecné aktivity',
      'login': 'Přihlášení'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const openActivityDetail = (activity: UserActivity) => {
    setSelectedActivity(activity);
    setIsDetailModalOpen(true);
  };

  const hasViewableContent = (activity: UserActivity) => {
    return ['quick_function', 'marketplace_analysis', 'community_post', 'community_message'].includes(activity.type);
  };

  const filteredActivities = getFilteredActivities();
  const activityTypes = [...new Set(activities.map(a => a.type))];

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ActivityIcon className="h-5 w-5" />
            Aktivity uživatele ({activities.length})
          </CardTitle>
          
          {/* Filtry a řazení */}
          <div className="flex gap-2 mt-3">
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="text-xs px-2 py-1 border border-border rounded-md bg-background"
            >
              <option value="all">Všechny aktivity</option>
              {activityTypes.map(type => (
                <option key={type} value={type}>
                  {getActivityTypeLabel(type)}
                </option>
              ))}
            </select>
            
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value as 'date' | 'type')}
              className="text-xs px-2 py-1 border border-border rounded-md bg-background"
            >
              <option value="date">Řadit podle data</option>
              <option value="type">Řadit podle typu</option>
            </select>
          </div>
        </CardHeader>
        
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              <span className="ml-3 text-sm text-muted-foreground">Načítám aktivity...</span>
            </div>
          ) : filteredActivities.length > 0 ? (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className={`${activity.color} mt-0.5`}>
                    {activity.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{activity.title}</p>
                        {activity.description && (
                          <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-xs text-muted-foreground">{formatActivityDate(activity.timestamp)}</p>
                          <Badge variant="outline" className="text-xs px-1 py-0">
                            {getActivityTypeLabel(activity.type)}
                          </Badge>
                        </div>
                      </div>
                      
                      {hasViewableContent(activity) && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => openActivityDetail(activity)}
                          className="h-6 px-2 text-xs"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          Detail
                        </Button>
                      )}
                    </div>
                    
                    {activity.content && (
                      <div className="mt-2 text-xs text-muted-foreground bg-background/50 p-2 rounded border">
                        <p className="line-clamp-2">{activity.content}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <ActivityIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>
                {filter === 'all' 
                  ? 'Žádné aktivity nenalezeny' 
                  : `Žádné aktivity typu "${getActivityTypeLabel(filter)}" nenalezeny`
                }
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Modal pro detail aktivity */}
      <ActivityDetailModal 
        activity={selectedActivity}
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedActivity(null);
        }}
      />
    </>
  );
}

// Funkce pro překlad use cases
const translateUseCase = (useCase: string): string => {
  const translations: Record<string, string> = {
    'content': 'Tvorba obsahu',
    'marketing': 'Marketing',
    'customer-service': 'Zákaznický servis',
    'automation': 'Automatizace',
    'data-analysis': 'Analýza dat',
    'sales': 'Prodej',
    'ecommerce': 'E-commerce',
    'real-estate': 'Nemovitosti',
    'automotive': 'Automotive',
    'freelance': 'Freelancing',
    'student': 'Studium',
    'business': 'Podnikání',
    'other': 'Ostatní'
  };
  return translations[useCase] || useCase;
};

// Komponenta pro detail uživatele
function UserDetailModal({ user, isOpen, onClose }: { 
  user: UserData | null; 
  isOpen: boolean; 
  onClose: () => void; 
}) {
  const { toast } = useToast();
  
  if (!user) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('cs-CZ');
  };

  const formatUseCases = (useCases: string[] | string | null) => {
    if (!useCases) return [];
    if (Array.isArray(useCases)) return useCases;
    try {
      return JSON.parse(useCases);
    } catch {
      return [useCases];
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex flex-col gap-4">
            {/* Hlavní info - avatar, jméno, email */}
            <div className="flex items-center gap-3">
              {user.avatar_url ? (
                <Avatar className="h-16 w-16 border border-border">
                  <AvatarImage 
                    src={user.avatar_url} 
                    alt={`${user.name} avatar`}
                    className="object-cover"
                    onError={(e) => {
                      console.log('❌ Modal avatar failed to load for user:', user.name, 'URL:', user.avatar_url);
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <AvatarFallback className="bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-800 dark:to-blue-900 text-blue-700 dark:text-blue-300 text-xl font-medium">
                    {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              ) : (
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-muted to-muted/80 flex items-center justify-center text-xl font-medium text-foreground border border-border">
                  {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </div>
              )}
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground">{user.name}</h3>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
              <div className="flex gap-2">
                <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                  {getRoleIcon(user.role as UserRole)}
                  {user.role === 'admin' ? 'Admin' : 'Uživatel'}
                </Badge>
                {getSubscriptionBadge(user.subscription_type, user.subscription_status, user.subscription_expires_at)}
              </div>
            </div>
            
            {/* Quick tags/attributes */}
            <div className="flex flex-wrap gap-2">
              {/* Obor/Profese tag */}
              {(() => {
                const industry = getIndustryDisplay(user.user_industry);
                return (
                  <Badge variant="outline" className="text-xs h-6">
                    <span className={industry.color}>{industry.icon}</span>
                    <span className={`ml-1 ${industry.color}`}>{industry.name}</span>
                  </Badge>
                );
              })()}
              
              {/* Onboarding status tag */}
              {user.onboarding_completed ? (
                <Badge variant="outline" className="text-xs h-6 border-green-200 text-green-700 dark:border-green-800 dark:text-green-400">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Onboarding dokončen
                </Badge>
              ) : (
                <Badge variant="outline" className="text-xs h-6 border-orange-200 text-orange-700 dark:border-orange-800 dark:text-orange-400">
                  <Clock className="h-3 w-3 mr-1" />
                  Čeká onboarding
                </Badge>
              )}
              
              {/* Company tag */}
              {user.company_name && (
                <Badge variant="outline" className="text-xs h-6">
                  <Building2 className="h-3 w-3 mr-1" />
                  {user.company_name}
                </Badge>
              )}
              
              {/* Phone direct display - bez ověření */}
              {(user.phone || user.onboarding_phone) && (
                <Badge variant="outline" className="text-xs h-6">
                  <Phone className="h-3 w-3 mr-1" />
                  {user.phone || user.onboarding_phone}
                </Badge>
              )}
              
              {/* Blocked status */}
              {user.is_blocked && (
                <Badge variant="destructive" className="text-xs h-6">
                  <Ban className="h-3 w-3 mr-1" />
                  Zablokován
                </Badge>
              )}
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Osobní & Kontaktní informace */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Osobní & Kontaktní údaje
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Jméno</label>
                    <p className="text-sm">{user.first_name || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Příjmení</label>
                    <p className="text-sm">{user.last_name || 'N/A'}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <div className="flex items-center gap-2">
                    <p className="text-sm">{user.email}</p>
                    {user.email_verified && <Shield className="h-4 w-4 text-green-500" />}
                  </div>
                </div>
                {(user.phone || user.onboarding_phone) && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Telefon</label>
                    <div className="flex items-center gap-2">
                      <p className="text-sm">{user.phone || user.onboarding_phone}</p>
                      {user.phone_verified && <Shield className="h-4 w-4 text-green-500" />}
                      {!user.phone && user.onboarding_phone && (
                        <span className="text-xs text-muted-foreground">(onboarding)</span>
                      )}
                    </div>
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Registrace</label>
                  <p className="text-sm">{formatDate(user.created_at)}</p>
                </div>
                {user.last_sign_in_at && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Poslední přihlášení</label>
                    <p className="text-sm">{formatDate(user.last_sign_in_at)}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Profesní profil */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5" />
                  Profesní profil
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Obor/Profese</label>
                  {(() => {
                    const industry = getIndustryDisplay(user.user_industry);
                    return (
                      <div className="flex items-center gap-2 mt-1">
                        <span className={industry.color}>{industry.icon}</span>
                        <span className={`text-sm ${industry.color}`}>{industry.name}</span>
                      </div>
                    );
                  })()}
                </div>
                {user.company_name && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Společnost</label>
                    <p className="text-sm">{user.company_name}</p>
                  </div>
                )}
                {user.industry && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Odvětví</label>
                    <p className="text-sm">{user.industry}</p>
                  </div>
                )}
                {user.company_size && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Velikost společnosti</label>
                    <p className="text-sm">{user.company_size}</p>
                  </div>
                )}
                {user.website && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Web</label>
                    <p className="text-sm break-all">{user.website}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* AI Preference & Goals */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  AI Preference & Cíle
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {user.ai_preference && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">AI Preference</label>
                    <p className="text-sm">{user.ai_preference === 'creative' ? 'Kreativní' : user.ai_preference === 'balanced' ? 'Vyvážené' : user.ai_preference === 'analytical' ? 'Analytické' : user.ai_preference}</p>
                  </div>
                )}
                {user.ai_savviness && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">AI Zkušenosti</label>
                    <p className="text-sm">{user.ai_savviness === 'beginner' ? 'Začátečník' : user.ai_savviness === 'intermediate' ? 'Pokročilý' : user.ai_savviness === 'advanced' ? 'Expert' : user.ai_savviness}</p>
                  </div>
                )}
                {formatUseCases(user.onboarding_use_cases).length > 0 && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Případy použití</label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {formatUseCases(user.onboarding_use_cases).map((useCase, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {translateUseCase(useCase)}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                {user.problems_expectations && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Problémy & Očekávání</label>
                    <p className="text-sm text-muted-foreground">{user.problems_expectations}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Účet & Předplatné */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="h-5 w-5" />
                  Účet & Předplatné
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Role</label>
                  <div className="flex items-center gap-2 mt-1">
                    {getRoleIcon(user.role as UserRole)}
                    <span className="text-sm">{user.role === 'admin' ? 'Administrátor' : 'Uživatel'}</span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Předplatné</label>
                  <div className="mt-1">
                    {getSubscriptionBadge(user.subscription_type, user.subscription_status, user.subscription_expires_at)}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Status účtu</label>
                  <div className="flex items-center gap-2 mt-1">
                    <div className={`h-2 w-2 rounded-full ${user.is_blocked ? 'bg-red-400' : user.is_active ? 'bg-green-400' : 'bg-muted-foreground'}`} />
                    <span className="text-sm">
                      {user.is_blocked ? 'Zablokován' : user.is_active ? 'Aktivní' : 'Neaktivní'}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Onboarding</label>
                  <div className="flex items-center gap-2 mt-1">
                    {user.onboarding_completed ? (
                      <>
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">Dokončen</span>
                      </>
                    ) : (
                      <>
                        <Clock className="h-4 w-4 text-orange-500" />
                        <span className="text-sm text-orange-600">Čeká na dokončení</span>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Aktivity uživatele - přesunuto dolů */}
          <UserActivitiesCard userId={user.id} />
        </div>

        <div className="flex justify-end gap-2 mt-6 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Zavřít
          </Button>
          <Button 
            variant="default"
            onClick={() => {
              toast({
                title: "Zpráva",
                description: `Funkce pro zprávu uživateli ${user.name} bude implementována.`
              });
            }}
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            Napsat zprávu
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function UserManagement() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  
  // Nové stavy pro blokování a zprávy
  const [isBlockDialogOpen, setIsBlockDialogOpen] = useState(false);
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false);
  const [blockingUserId, setBlockingUserId] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { toast } = useToast();

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      // Získáme všechna uživatelská data jedním dotazem
      const { data: usersData, error: usersError } = await supabase.rpc('get_admin_users_data');
      
      if (usersError) {
        console.error('RPC Error fetching users data:', usersError);
        toast({
          title: "Upozornění",
          description: "RPC selhal, používám záložní metodu načítání dat",
          variant: "destructive"
        });
        await fetchUsersLegacy();
        return;
      }

      // Pokud RPC funkce neexistuje, použijeme legacy způsob
      if (!usersData) {
        await fetchUsersLegacy();
        return;
      }

      // Převedeme data na náš UserData formát
      const userData = usersData.map((user: any) => ({
        id: user.user_id,
        email: user.email || `user-${user.user_id.slice(0, 8)}@unknown.com`,
        name: user.name || `User ${user.user_id.slice(0, 8)}`,
        first_name: user.first_name,
        last_name: user.last_name,
        avatar_url: user.avatar_url, // ✅ NYNÍ SE MAPUJE AVATAR URL
        phone: user.phone || user.onboarding_phone, // ✅ NYNÍ SE MAPUJE TELEFON
        website: user.website,
        company: user.company,
        created_at: user.created_at || new Date().toISOString(),
        last_sign_in_at: user.last_sign_in_at,
        email_confirmed_at: user.email_confirmed_at,
        email_verified: user.email_verified || false,
        phone_verified: user.phone_verified || false,
        role: user.role || 'user',
        subscription_type: user.subscription_type || 'free',
        subscription_status: user.subscription_status || 'active',
        subscription_expires_at: user.subscription_expires_at,
        company_name: user.company_name,
        industry: user.industry,
        company_size: user.company_size,
        goals: user.goals || [],
        experience_level: user.experience_level,
        ai_preference: user.ai_preference,
        work_style: user.work_style,
        ai_savviness: user.experience_level,
        problems_expectations: user.problems_expectations,
        user_industry: user.user_industry || '', // Přidání oboru/profese
        credits_balance: user.credits_balance || 0,
        credits_monthly_used: user.credits_monthly_used || 0,
        credits_monthly_limit: user.credits_monthly_limit || 0,
        onboarding_completed: !!user.onboarding_completed,
        onboarding_phone: user.onboarding_phone,
        onboarding_use_cases: user.goals || [],
        onboarding_company_info: { 
          type: user.company_name, 
          industry: user.industry, 
          size: user.company_size 
        },
        is_active: user.is_active,
        is_blocked: user.is_blocked
      }));

      // Aplikujeme filtry
      const filteredUsers = userData.filter((user: any) => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            (user.company_name && user.company_name.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesRole = roleFilter === 'all' || user.role === roleFilter;
        return matchesSearch && matchesRole;
      });

      setUsers(filteredUsers);

    } catch (err) {
      console.error('Error fetching users:', err);
      await fetchUsersLegacy();
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUsersLegacy = async () => {
    try {
      // Načteme data ze současných tabulek
      const { data: userRoles } = await supabase
        .from('user_roles')
        .select('user_id, role, is_blocked');

      if (!userRoles) return;

      // Načteme auth data uživatelů přímo z auth.users
      const { data: authUsers } = await supabase
        .from('auth.users')
        .select(`
          id, 
          email, 
          created_at, 
          last_sign_in_at, 
          email_confirmed_at,
          raw_user_meta_data
        `)
        .in('id', userRoles.map(ur => ur.user_id));

      const { data: onboardingData } = await supabase
        .from('user_onboarding')
        .select('*');

      const { data: subscriptionData } = await supabase
        .from('user_subscriptions')
        .select('*');

      const { data: communityProfiles } = await supabase
        .from('community_profiles')
        .select('user_id, name, avatar_url, company, bio, specialization');

      const { data: creditsData } = await supabase
        .from('user_credits')
        .select('user_id, balance, monthly_used, monthly_limit');

      // Vytvoříme mapy
      const authMap = new Map();
      const onboardingMap = new Map();
      const subscriptionsMap = new Map();
      const profilesMap = new Map();
      const creditsMap = new Map();
      
      authUsers?.forEach(user => {
        authMap.set(user.id, user);
      });

      onboardingData?.forEach(data => {
        onboardingMap.set(data.user_id, data);
      });

      subscriptionData?.forEach(subscription => {
        subscriptionsMap.set(subscription.user_id, subscription);
      });

      communityProfiles?.forEach(profile => {
        profilesMap.set(profile.user_id, profile);
      });

      creditsData?.forEach(credit => {
        creditsMap.set(credit.user_id, credit);
      });

      // Zpracujeme každého uživatele
      const userData = userRoles.map((userRole) => {
        const authUser = authMap.get(userRole.user_id);
        const onboarding = onboardingMap.get(userRole.user_id);
        const subscription = subscriptionsMap.get(userRole.user_id);
        const profile = profilesMap.get(userRole.user_id);
        const credit = creditsMap.get(userRole.user_id);

        // Extrakce company_info z JSON a user meta
        const companyInfo = onboarding?.company_info || {};
        const userMeta = authUser?.raw_user_meta_data || {};
        
        // Priorita pro jméno: userMeta.name > profile.name > companyInfo.type > fallback
        const displayName = userMeta.name || 
                           userMeta.full_name ||
                           profile?.name || 
                           companyInfo?.type || 
                           `User ${userRole.user_id.slice(0, 8)}`;

        // Avatar URL z různých zdrojů
        const avatarUrl = userMeta.avatar_url || 
                         userMeta.picture ||
                         profile?.avatar_url || 
                         null;

        return {
          id: userRole.user_id,
          email: authUser?.email || `user-${userRole.user_id.slice(0, 8)}@unknown.com`,
          name: displayName,
          first_name: userMeta.given_name || userMeta.first_name,
          last_name: userMeta.family_name || userMeta.last_name,
          avatar_url: avatarUrl,
          phone: userMeta.phone || onboarding?.phone_number,
          website: companyInfo?.website,
          created_at: authUser?.created_at || onboarding?.created_at || new Date().toISOString(),
          last_sign_in_at: authUser?.last_sign_in_at,
          email_confirmed_at: authUser?.email_confirmed_at,
          email_verified: !!authUser?.email_confirmed_at,
          phone_verified: userMeta.phone_verified || false,
          role: userRole.role,
          subscription_type: subscription?.subscription_type || 'free',
          subscription_status: subscription?.status || 'active',
          subscription_expires_at: subscription?.expires_at,
          // Onboarding company data
          company_name: companyInfo?.type || profile?.company,
          industry: companyInfo?.industry,
          company_size: companyInfo?.size,
          // Onboarding personal data
          goals: onboarding?.use_cases || [],
          onboarding_use_cases: onboarding?.use_cases || [],
          problems_expectations: onboarding?.problems_expectations || '',
          onboarding_phone: onboarding?.phone_number || '',
          ai_preference: onboarding?.ai_preference || '',
          ai_savviness: onboarding?.ai_savviness || '',
          work_style: onboarding?.work_style || '',
                  user_industry: onboarding?.user_industry || '', // Přidání oboru/profese
        onboarding_company_info: companyInfo,
        onboarding_completed: !!onboarding?.completed_at,
        is_active: true,
        is_blocked: userRole.is_blocked || false,
        credits_balance: credit?.balance || 0,
        credits_monthly_used: credit?.monthly_used || 0,
        credits_monthly_limit: credit?.monthly_limit || 0
      } as UserData;
      });

      // Aplikujeme filtry
      const filteredUsers = userData.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            (user.company_name && user.company_name.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesRole = roleFilter === 'all' || user.role === roleFilter;
        return matchesSearch && matchesRole;
      });

      setUsers(filteredUsers);
    } catch (error) {
      console.error('Legacy fetch error:', error);
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [searchTerm, roleFilter]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('cs-CZ');
  };

  const handleRefresh = () => {
    console.log('🔄 Manually refreshing user data...');
    fetchUsers();
    toast({
      title: "Obnoveno",
      description: "Seznam uživatelů byl aktualizován - včetně avatarů a telefonních čísel"
    });
  };

  // Funkce pro blokování/odblokování uživatele
  const handleToggleBlockUser = async (userId: string, shouldBlock: boolean) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from('user_roles')
        .update({ is_blocked: shouldBlock })
        .eq('user_id', userId);

      if (error) throw error;

      // Aktualizace lokálního stavu
      setUsers(prev => prev.map(user => 
        user.id === userId ? { ...user, is_blocked: shouldBlock } : user
      ));

      toast({
        title: shouldBlock ? "Uživatel zablokován" : "Uživatel odblokován",
        description: shouldBlock 
          ? "Uživatel nemá nadále přístup do aplikace." 
          : "Uživatel má opět přístup do aplikace.",
      });

      setIsBlockDialogOpen(false);
      setBlockingUserId(null);
    } catch (error) {
      console.error('Error toggling user block:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se změnit stav blokování uživatele.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Funkce pro odeslání zprávy uživateli
  const handleSendMessage = async () => {
    if (!selectedUser || !messageText.trim()) return;

    setIsSubmitting(true);
    try {
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      
      if (!currentUser) {
        throw new Error('Uživatel není přihlášen');
      }

      const { error } = await supabase
        .from('admin_user_messages')
        .insert({
          sender_admin_id: currentUser.id,
          recipient_user_id: selectedUser.id,
          message: messageText,
        });

      if (error) throw error;

      toast({
        title: "Zpráva odeslána",
        description: "Vaše zpráva byla odeslána uživateli.",
      });

      setIsMessageDialogOpen(false);
      setMessageText('');
      setSelectedUser(null);
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Chyba odeslání",
        description: "Nepodařilo se odeslat zprávu uživateli.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-foreground">Správa uživatelů</h2>
        <Button onClick={handleRefresh} variant="outline" size="sm" disabled={isLoading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          Obnovit
        </Button>
      </div>

      {/* Filtry */}
      <div className="flex gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Hledat uživatele..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Všechny role</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="user">Uživatel</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Kompaktní tabulka uživatelů */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Uživatelé ({users.length})</span>
            {isLoading && (
              <div className="w-4 h-4 border-2 border-border border-t-blue-600 rounded-full animate-spin" />
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {users.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground px-6">
              <Users className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-lg font-medium">
                {isLoading ? 'Načítání uživatelů...' : 'Žádní uživatelé nenalezeni'}
              </p>
              <p className="text-sm mt-1">
                {!isLoading && 'Zkuste změnit filtry nebo vyhledávací kritéria'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-border/50">
                    <TableHead className="w-[300px] px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Uživatel</TableHead>
                    <TableHead className="w-[200px] px-3 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Kontakt & Ověření</TableHead>
                    <TableHead className="w-[100px] px-3 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Role</TableHead>
                    <TableHead className="w-[140px] px-3 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Obor/Profese</TableHead>
                    <TableHead className="w-[180px] px-3 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Společnost & AI</TableHead>
                    <TableHead className="w-[120px] px-3 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Status & Předplatné</TableHead>
                    <TableHead className="w-[100px] px-3 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground text-right">Akce</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id} className="hover:bg-accent/30 border-b border-border/30 transition-colors">
                      {/* Uživatel - Avatar, jméno, registrace */}
                      <TableCell className="px-4 py-3">
                        <div className="flex items-center space-x-3">
                          <div className="flex-shrink-0">
                            {user.avatar_url ? (
                              <Avatar className="h-9 w-9 border border-border/50">
                                <AvatarImage 
                                  src={user.avatar_url} 
                                  alt={`${user.name} avatar`}
                                  className="object-cover"
                                  onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                  }}
                                />
                                <AvatarFallback className="bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/40 text-blue-700 dark:text-blue-300 text-xs font-medium">
                                  {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                            ) : (
                              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-muted to-muted/80 flex items-center justify-center border border-border/50">
                                <span className="text-foreground text-xs font-medium">
                                  {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-foreground truncate">
                              {user.name}
                            </p>
                            <p className="text-xs text-muted-foreground truncate">
                              {user.email}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {formatDate(user.created_at)}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      {/* Kontakt & Ověření */}
                      <TableCell className="px-3 py-3">
                        <div className="space-y-1">
                          <div className="flex items-center text-xs">
                            <Mail className="h-3 w-3 mr-1 text-muted-foreground flex-shrink-0" />
                            <span className="truncate flex-1">{user.email}</span>
                            {user.email_verified && (
                              <Shield className="h-3 w-3 ml-1 text-green-500 flex-shrink-0" />
                            )}
                          </div>
                          {(user.phone || user.onboarding_phone) && (
                            <div className="flex items-center text-xs">
                              <Phone className="h-3 w-3 mr-1 text-muted-foreground flex-shrink-0" />
                              <span className="truncate flex-1">{user.phone || user.onboarding_phone}</span>
                              {user.phone_verified && (
                                <Shield className="h-3 w-3 ml-1 text-green-500 flex-shrink-0" />
                              )}
                            </div>
                          )}
                          {user.last_sign_in_at && (
                            <div className="flex items-center text-xs text-muted-foreground">
                              <Clock className="h-3 w-3 mr-1 flex-shrink-0" />
                              <span className="truncate">Naposledy: {formatDate(user.last_sign_in_at)}</span>
                            </div>
                          )}
                        </div>
                      </TableCell>

                      {/* Role */}
                      <TableCell className="px-3 py-3">
                        <div className="space-y-2">
                          <Badge 
                            variant={user.role === 'admin' ? 'default' : 'secondary'} 
                            className="text-xs h-5 w-full justify-center"
                          >
                            {getRoleIcon(user.role as UserRole)}
                            <span className="ml-1">{user.role === 'admin' ? 'Admin' : 'User'}</span>
                          </Badge>
                          <div className="flex items-center justify-center space-x-1">
                            <div className={`h-2 w-2 rounded-full ${user.is_blocked ? 'bg-red-400' : user.is_active ? 'bg-green-400' : 'bg-muted-foreground'}`} />
                            <span className="text-xs text-muted-foreground">
                              {user.is_blocked ? 'Blokován' : user.is_active ? 'Aktivní' : 'Neaktivní'}
                            </span>
                          </div>
                        </div>
                      </TableCell>

                      {/* Obor/Profese */}
                      <TableCell className="px-3 py-3">
                        {(() => {
                          const industry = getIndustryDisplay(user.user_industry);
                          return (
                            <div className="space-y-1">
                              <div className="flex items-center space-x-1">
                                <span className={industry.color}>{industry.icon}</span>
                                <span className={`text-xs font-medium truncate ${industry.color}`}>
                                  {industry.name}
                                </span>
                              </div>
                              {user.onboarding_completed && (
                                <div className="flex items-center space-x-1">
                                  <CheckCircle className="h-3 w-3 text-green-500" />
                                  <span className="text-xs text-green-600">Onboarding ✓</span>
                                </div>
                              )}
                            </div>
                          );
                        })()}
                      </TableCell>

                      {/* Společnost & AI */}
                      <TableCell className="px-3 py-3">
                        <div className="space-y-1">
                          {user.company_name && (
                            <div className="flex items-center text-xs">
                              <Building2 className="h-3 w-3 mr-1 text-muted-foreground flex-shrink-0" />
                              <span className="font-medium truncate">{user.company_name}</span>
                            </div>
                          )}
                          {user.industry && (
                            <div className="text-xs text-muted-foreground truncate">
                              📋 {user.industry}
                            </div>
                          )}
                          {user.ai_preference && (
                            <div className="flex items-center text-xs">
                              <Brain className="h-3 w-3 mr-1 text-muted-foreground flex-shrink-0" />
                              <span className="truncate">{user.ai_preference}</span>
                            </div>
                          )}
                          {user.onboarding_use_cases && user.onboarding_use_cases.length > 0 && (
                            <div className="text-xs text-muted-foreground">
                              🎯 {user.onboarding_use_cases.length} cílů
                            </div>
                          )}
                        </div>
                      </TableCell>

                      {/* Status & Předplatné */}
                      <TableCell className="px-3 py-3">
                        <div className="space-y-1">
                          {getSubscriptionBadge(user.subscription_type, user.subscription_status, user.subscription_expires_at)}
                          
                          {/* Kredity */}
                          <div className="flex items-center space-x-1">
                            <Coins className="h-3 w-3 text-amber-500" />
                            <span className="text-xs text-muted-foreground">
                              {user.credits_balance || 0} / {user.credits_monthly_limit || 0}
                            </span>
                          </div>
                          
                          {user.is_blocked && (
                            <div className="flex items-center space-x-1">
                              <Ban className="h-3 w-3 text-red-500" />
                              <span className="text-xs text-red-600">Blokován</span>
                            </div>
                          )}
                          
                          {!user.onboarding_completed && (
                            <div className="flex items-center space-x-1">
                              <Clock className="h-3 w-3 text-orange-500" />
                              <span className="text-xs text-orange-600">Čeká onboarding</span>
                            </div>
                          )}
                        </div>
                      </TableCell>

                      {/* Akce */}
                      <TableCell className="px-3 py-3">
                        <div className="flex justify-end space-x-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0 hover:bg-accent"
                            onClick={() => {
                              setSelectedUser(user);
                              setIsDetailModalOpen(true);
                            }}
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-7 w-7 p-0 hover:bg-accent">
                                <MoreVertical className="h-3 w-3" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                              <DropdownMenuItem
                                onClick={() => {
                                  setSelectedUser(user);
                                  setIsDetailModalOpen(true);
                                }}
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                Zobrazit detail
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onClick={() => {
                                  setBlockingUserId(user.id);
                                  setIsBlockDialogOpen(true);
                                }}
                                className={user.is_blocked ? "text-green-600" : "text-red-600"}
                              >
                                {user.is_blocked ? (
                                  <>
                                    <UserCheck className="h-4 w-4 mr-2" />
                                    Odblokovat uživatele
                                  </>
                                ) : (
                                  <>
                                    <UserX className="h-4 w-4 mr-2" />
                                    Zablokovat uživatele
                                  </>
                                )}
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => {
                                  setSelectedUser(user);
                                  setIsMessageDialogOpen(true);
                                }}
                              >
                                <Send className="h-4 w-4 mr-2" />
                                Poslat zprávu
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Modální okno detailu uživatele */}
      <UserDetailModal 
        user={selectedUser}
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedUser(null);
        }}
      />

      {/* Dialog pro blokování/odblokování uživatele */}
      <Dialog open={isBlockDialogOpen} onOpenChange={setIsBlockDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {users.find(u => u.id === blockingUserId)?.is_blocked 
                ? "Odblokovat uživatele" 
                : "Zablokovat uživatele"
              }
            </DialogTitle>
            <DialogDescription>
              {users.find(u => u.id === blockingUserId)?.is_blocked 
                ? "Opravdu chcete odblokovat tohoto uživatele? Získá opět přístup do aplikace."
                : "Opravdu chcete zablokovat tohoto uživatele? Ztratí přístup do aplikace."
              }
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsBlockDialogOpen(false);
                setBlockingUserId(null);
              }}
            >
              Zrušit
            </Button>
            <Button 
              variant={users.find(u => u.id === blockingUserId)?.is_blocked ? "default" : "destructive"}
              onClick={() => {
                if (blockingUserId) {
                  const currentUser = users.find(u => u.id === blockingUserId);
                  if (currentUser) {
                    handleToggleBlockUser(blockingUserId, !currentUser.is_blocked);
                  }
                }
              }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Zpracovává..." : users.find(u => u.id === blockingUserId)?.is_blocked 
                ? "Odblokovat" 
                : "Zablokovat"
              }
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog pro zasílání zpráv */}
      <Dialog open={isMessageDialogOpen} onOpenChange={setIsMessageDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Poslat zprávu uživateli</DialogTitle>
            <DialogDescription>
              Zpráva bude odeslána uživateli: {selectedUser?.name} ({selectedUser?.email})
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="message">Zpráva</Label>
              <Textarea
                id="message"
                placeholder="Napište zprávu uživateli..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                rows={4}
                className="mt-1"
              />
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsMessageDialogOpen(false);
                setMessageText('');
                setSelectedUser(null);
              }}
            >
              Zrušit
            </Button>
            <Button 
              onClick={handleSendMessage}
              disabled={isSubmitting || !messageText.trim()}
            >
              {isSubmitting ? "Odesílá..." : "Odeslat zprávu"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default UserManagement;
