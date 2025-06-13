import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserRole } from "@/hooks/useUserRoles";
import { Users, Shield, User, Eye, Building2, Target, Brain, Zap, Phone, Globe, Calendar, Mail, Crown, Award, Search, UserCheck, UserX, RefreshCw, CheckCircle, Clock, MoreVertical, Trash2 } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MessageSquare } from "lucide-react";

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
  problems_expectations?: string;
  onboarding_completed?: string;
  onboarding_phone?: string;
  is_active?: boolean;
}

const getRoleBadgeColor = (role: UserRole) => {
  switch (role) {
    case "admin":
      return "bg-red-100 text-red-800";
    case "user":
      return "bg-blue-100 text-blue-800";
    default:
      return "bg-gray-100 text-gray-800";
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

const getSubscriptionBadge = (type?: string, status?: string, expiresAt?: string) => {
  if (!type) return null;

  const isExpired = expiresAt && new Date(expiresAt) < new Date();
  const badgeClass = isExpired || status === 'canceled' || status === 'expired'
    ? 'bg-gray-100 text-gray-600'
    : type === 'enterprise'
    ? 'bg-purple-100 text-purple-800'
    : type === 'pro'
    ? 'bg-blue-100 text-blue-800'
    : type === 'basic'
    ? 'bg-green-100 text-green-800'
    : 'bg-gray-100 text-gray-600';

  const icon = (type === 'pro' || type === 'enterprise') ? <Crown className="h-3 w-3 mr-1" /> : null;

  return (
    <Badge className={badgeClass}>
      {icon}
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </Badge>
  );
};

export function UserManagement() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const { toast } = useToast();

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      // Získáme všechna uživatelská data jedním dotazem
      const { data: usersData, error: usersError } = await supabase.rpc('get_admin_users_data');
      
      if (usersError) {
        console.error('Error fetching users data:', usersError);
        // Fallback na starý způsob
        await fetchUsersLegacy();
        return;
      }

      // Pokud RPC funkce neexistuje, použijeme legacy způsob
      if (!usersData) {
        await fetchUsersLegacy();
        return;
      }

      // Zpracujeme data z RPC funkce
      const userData = usersData.map((user: any) => ({
        id: user.user_id,
        email: user.email || `user-${user.user_id.slice(0, 8)}@unknown.com`,
        name: user.name || `User ${user.user_id.slice(0, 8)}`,
        created_at: user.created_at || new Date().toISOString(),
        last_sign_in_at: user.last_sign_in_at,
        role: user.role || 'user',
        subscription_type: user.subscription_type || 'free',
        subscription_status: user.subscription_status || 'active',
        subscription_expires_at: user.subscription_expires_at,
        company_name: user.company_name,
        industry: user.industry,
        company_size: user.company_size,
        goals: user.goals || [],
        experience_level: user.experience_level,
        onboarding_completed: !!user.onboarding_completed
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
        .select('user_id, role');

      if (!userRoles) return;

      const { data: onboardingData } = await supabase
        .from('user_onboarding')
        .select('*');

      const { data: subscriptionData } = await supabase
        .from('user_subscriptions')
        .select('*');

      // Vytvoříme mapy
      const onboardingMap = new Map();
      const subscriptionsMap = new Map();
      
      onboardingData?.forEach(data => {
        onboardingMap.set(data.user_id, data);
      });

      subscriptionData?.forEach(subscription => {
        subscriptionsMap.set(subscription.user_id, subscription);
      });

      // Zpracujeme každého uživatele
      const userData = userRoles.map((userRole) => {
        const onboarding = onboardingMap.get(userRole.user_id);
        const subscription = subscriptionsMap.get(userRole.user_id);

        // Defaultní hodnoty
        let email = `user-${userRole.user_id.slice(0, 8)}@unknown.com`;
        let name = `User ${userRole.user_id.slice(0, 8)}`;
        let company_name = undefined;
        let industry = undefined;
        let company_size = undefined;

        // Pokud máme onboarding data, použijeme je
        if (onboarding?.company_info) {
          try {
            const companyInfo = typeof onboarding.company_info === 'string' 
              ? JSON.parse(onboarding.company_info) 
              : onboarding.company_info;
            
            // Struktura: {type: "Malá firma...", industry: "e-commerce", size: "", website?: "..."}
            company_name = companyInfo.type;
            industry = companyInfo.industry;
            company_size = companyInfo.size || companyInfo.type;
            
            if (companyInfo.type) {
              name = companyInfo.type;
              if (companyInfo.website) {
                email = `info@${companyInfo.website.replace(/^https?:\/\//, '').replace(/^www\./, '')}`;
              } else {
                email = `contact@${companyInfo.type.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '')}.com`;
              }
            }
          } catch (e) {
            console.error('Error parsing company_info:', e);
          }
        }

        return {
          id: userRole.user_id,
          email,
          name,
          created_at: onboarding?.created_at || new Date().toISOString(),
          last_sign_in_at: onboarding?.updated_at,
          role: userRole.role,
          subscription_type: subscription?.subscription_type || 'free',
          subscription_status: subscription?.status || 'active',
          subscription_expires_at: subscription?.expires_at,
          company_name,
          industry,
          company_size,
          goals: onboarding?.use_cases || [],
          experience_level: onboarding?.ai_savviness,
          onboarding_completed: onboarding?.completed_at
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
    fetchUsers();
    toast({
      title: "Obnoveno",
      description: "Seznam uživatelů byl aktualizován"
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Správa uživatelů</h2>
        <Button onClick={handleRefresh} variant="outline" size="sm" disabled={isLoading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          Obnovit
        </Button>
      </div>

      {/* Filtry */}
      <div className="flex gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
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

      {/* Tabulka uživatelů */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Uživatelé ({users.length})</span>
            {isLoading && (
              <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {users.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              {isLoading ? 'Načítání uživatelů...' : 'Žádní uživatelé nenalezeni'}
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[250px]">Uživatel</TableHead>
                    <TableHead className="w-[200px]">Kontakt</TableHead>
                    <TableHead className="w-[150px]">Role & Status</TableHead>
                    <TableHead className="w-[200px]">Společnost</TableHead>
                    <TableHead className="w-[180px]">AI & Cíle</TableHead>
                    <TableHead className="w-[150px]">Předplatné</TableHead>
                    <TableHead className="w-[100px]">Akce</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id} className="hover:bg-gray-50">
                      {/* Uživatel - Avatar, jméno, základní info */}
                      <TableCell>
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0">
                            {user.avatar_url ? (
                              <img 
                                src={user.avatar_url} 
                                alt={user.name} 
                                className="h-10 w-10 rounded-full object-cover border-2 border-gray-200"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                }}
                              />
                            ) : null}
                            <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center text-sm font-medium text-gray-700">
                              {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                            </div>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-medium text-gray-900 truncate">{user.name}</div>
                            {user.first_name && user.last_name && (
                              <div className="text-sm text-gray-500">
                                {user.first_name} {user.last_name}
                              </div>
                            )}
                            <div className="flex items-center text-xs text-gray-400 mt-1">
                              <Calendar className="h-3 w-3 mr-1" />
                              {formatDate(user.created_at)}
                            </div>
                            {user.last_sign_in_at && (
                              <div className="flex items-center text-xs text-gray-400">
                                <Clock className="h-3 w-3 mr-1" />
                                Naposledy: {formatDate(user.last_sign_in_at)}
                              </div>
                            )}
                          </div>
                        </div>
                      </TableCell>

                      {/* Kontakt */}
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center text-sm">
                            <Mail className="h-3 w-3 mr-1 text-gray-400" />
                            <span className="truncate">{user.email}</span>
                                                         {user.email_verified && (
                               <Shield className="h-3 w-3 ml-1 text-green-500" />
                             )}
                          </div>
                          {user.phone && (
                            <div className="flex items-center text-sm text-gray-600">
                              <Phone className="h-3 w-3 mr-1 text-gray-400" />
                              <span>{user.phone}</span>
                                                             {user.phone_verified && (
                                 <Shield className="h-3 w-3 ml-1 text-green-500" />
                               )}
                            </div>
                          )}
                          {user.website && (
                            <div className="flex items-center text-sm text-blue-600">
                              <Globe className="h-3 w-3 mr-1 text-gray-400" />
                              <a href={user.website.startsWith('http') ? user.website : `https://${user.website}`} 
                                 target="_blank" rel="noopener noreferrer"
                                 className="hover:underline truncate">
                                {user.website}
                              </a>
                            </div>
                          )}
                        </div>
                      </TableCell>

                      {/* Role & Status */}
                      <TableCell>
                        <div className="space-y-2">
                          <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                            {user.role === 'admin' ? 'Admin' : 'Uživatel'}
                          </Badge>
                          <div className="flex items-center space-x-1">
                            <div className={`h-2 w-2 rounded-full ${user.is_active ? 'bg-green-400' : 'bg-gray-400'}`} />
                            <span className="text-xs text-gray-500">
                              {user.is_active ? 'Aktivní' : 'Neaktivní'}
                            </span>
                          </div>
                          {user.onboarding_completed && (
                            <Badge variant="outline" className="text-xs">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Onboarding ✓
                            </Badge>
                          )}
                        </div>
                      </TableCell>

                      {/* Společnost */}
                      <TableCell>
                        <div className="space-y-1">
                          {user.company_name && (
                            <div className="font-medium text-sm">{user.company_name}</div>
                          )}
                          {user.company && user.company !== user.company_name && (
                            <div className="text-sm text-gray-600">{user.company}</div>
                          )}
                          {user.industry && (
                            <div className="flex items-center text-xs text-blue-600">
                              <Building2 className="h-3 w-3 mr-1" />
                              {user.industry}
                            </div>
                          )}
                          {user.company_size && (
                            <div className="flex items-center text-xs text-gray-500">
                              <Users className="h-3 w-3 mr-1" />
                              {user.company_size}
                            </div>
                          )}
                        </div>
                      </TableCell>

                      {/* AI & Cíle */}
                      <TableCell>
                        <div className="space-y-2">
                          {user.experience_level && (
                            <Badge variant="outline" className="text-xs">
                              <Brain className="h-3 w-3 mr-1" />
                              {user.experience_level}
                            </Badge>
                          )}
                          {user.ai_preference && (
                            <div className="text-xs text-gray-600">
                              Preference: {user.ai_preference}
                            </div>
                          )}
                          {user.goals && user.goals.length > 0 && (
                            <div className="text-xs text-gray-500">
                              <Target className="h-3 w-3 inline mr-1" />
                              {user.goals.slice(0, 2).join(', ')}
                              {user.goals.length > 2 && ` +${user.goals.length - 2}`}
                            </div>
                          )}
                          {user.work_style && (
                            <div className="text-xs text-purple-600">
                              Styl: {user.work_style}
                            </div>
                          )}
                        </div>
                      </TableCell>

                      {/* Předplatné */}
                      <TableCell>
                        <div className="space-y-1">
                          {getSubscriptionBadge(user.subscription_type, user.subscription_status, user.subscription_expires_at)}
                          {user.subscription_expires_at && (
                            <div className="text-xs text-gray-500">
                              Do: {formatDate(user.subscription_expires_at)}
                            </div>
                          )}
                        </div>
                      </TableCell>

                      {/* Akce */}
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              toast({
                                title: "Detail uživatele",
                                description: `${user.name} (${user.email})`
                              });
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Mail className="h-4 w-4 mr-2" />
                                Napsat email
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <MessageSquare className="h-4 w-4 mr-2" />
                                Poslat zprávu
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Smazat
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
    </div>
  );
}

export default UserManagement;
