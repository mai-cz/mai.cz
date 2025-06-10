import React, { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserRole } from "@/hooks/useUserRoles";
import { Users, Shield, User, Eye, Building2, Target, Brain, Zap, Phone, Globe, Calendar, Mail } from "lucide-react";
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

interface ExtendedUserData {
  id: string;
  email: string;
  created_at: string;
  role: UserRole;
  first_name?: string;
  last_name?: string;
  company?: string;
  website?: string;
  phone?: string;
  avatar_url?: string;
  // Onboarding data
  use_cases?: string[];
  problems_expectations?: string;
  company_info?: any;
  onboarding_phone?: string;
  onboarding_completed_at?: string;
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

function UserManagement() {
  const [users, setUsers] = useState<ExtendedUserData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState<string>("all");
  const [selectedUser, setSelectedUser] = useState<ExtendedUserData | null>(null);
  const { toast } = useToast();

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      console.log('Fetching users via edge function...');
      
      // Call the edge function to get users with all data
      const { data, error } = await supabase.functions.invoke('admin-users');

      if (error) {
        console.error('Error calling edge function:', error);
        toast({
          title: "Chyba načítání uživatelů",
          description: error.message || "Nepodařilo se načíst seznam uživatelů.",
          variant: "destructive",
        });
        return;
      }

      console.log('Users data from edge function:', data);
      
      // Sort users by newest first
      const sortedUsers = (data.users || []).sort((a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );

      setUsers(sortedUsers);
    } catch (error) {
      console.error("Error fetching users:", error);
      toast({
        title: "Chyba načítání uživatelů",
        description: "Nepodařilo se načíst seznam uživatelů.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserRole = async (userId: string, newRole: UserRole) => {
    try {
      const { error } = await supabase
        .from("user_roles")
        .upsert(
          { user_id: userId, role: newRole },
          { onConflict: "user_id" }
        );

      if (error) throw error;

      // Update local state
      setUsers(users.map(user => 
        user.id === userId ? { ...user, role: newRole } : user
      ));

      toast({
        title: "Role aktualizována",
        description: "Role uživatele byla úspěšně změněna.",
      });
    } catch (error) {
      console.error("Error updating user role:", error);
      toast({
        title: "Chyba aktualizace role",
        description: "Nepodařilo se změnit roli uživatele.",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.company?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = selectedRole === "all" || user.role === selectedRole;
    
    return matchesSearch && matchesRole;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('cs-CZ', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getUserDisplayName = (user: ExtendedUserData) => {
    if (user.first_name && user.last_name) {
      return `${user.first_name} ${user.last_name}`;
    }
    if (user.first_name) return user.first_name;
    if (user.last_name) return user.last_name;
    return user.email;
  };

  const getInitials = (user: ExtendedUserData) => {
    if (user.first_name && user.last_name) {
      return `${user.first_name[0]}${user.last_name[0]}`;
    }
    if (user.first_name) return user.first_name[0];
    if (user.last_name) return user.last_name[0];
    return user.email[0];
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Načítání uživatelů...
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-4">Načítám seznam uživatelů...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Správa uživatelů
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <Input
              placeholder="Hledat uživatele..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filtrovat podle role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Všechny role</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="user">Uživatel</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={fetchUsers} variant="outline">
              Obnovit
            </Button>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Uživatel</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Společnost</TableHead>
                  <TableHead>Onboarding</TableHead>
                  <TableHead>Registrace</TableHead>
                  <TableHead>Akce</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar_url} />
                        <AvatarFallback>{getInitials(user).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{getUserDisplayName(user)}</div>
                        {user.phone && (
                          <div className="text-sm text-muted-foreground flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {user.phone}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Mail className="h-3 w-3 text-muted-foreground" />
                        {user.email}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getRoleBadgeColor(user.role)}>
                        <div className="flex items-center gap-1">
                          {getRoleIcon(user.role)}
                          {user.role}
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {user.company && (
                        <div className="flex items-center gap-1">
                          <Building2 className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{user.company}</span>
                        </div>
                      )}
                      {user.website && (
                        <div className="flex items-center gap-1 mt-1">
                          <Globe className="h-3 w-3 text-muted-foreground" />
                          <a 
                            href={user.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm text-blue-600 hover:underline"
                          >
                            {user.website}
                          </a>
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      {user.onboarding_completed_at ? (
                        <div className="flex items-center gap-1 text-green-600">
                          <Target className="h-3 w-3" />
                          <span className="text-sm">Dokončeno</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-orange-600">
                          <Brain className="h-3 w-3" />
                          <span className="text-sm">Nedokončeno</span>
                        </div>
                      )}
                      {user.use_cases && user.use_cases.length > 0 && (
                        <div className="text-xs text-muted-foreground mt-1">
                          {user.use_cases.length} případů užití
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {formatDate(user.created_at)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Select
                          value={user.role}
                          onValueChange={(value: UserRole) => updateUserRole(user.id, value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="user">Uživatel</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                          </SelectContent>
                        </Select>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedUser(user)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <Avatar className="h-8 w-8">
                                  <AvatarImage src={user.avatar_url} />
                                  <AvatarFallback>{getInitials(user).toUpperCase()}</AvatarFallback>
                                </Avatar>
                                Detaily uživatele: {getUserDisplayName(user)}
                              </DialogTitle>
                              <DialogDescription>
                                Kompletní přehled informací o uživateli včetně onboarding dat
                              </DialogDescription>
                            </DialogHeader>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {/* Basic Info */}
                              <Card>
                                <CardHeader>
                                  <CardTitle className="text-lg flex items-center gap-2">
                                    <User className="h-4 w-4" />
                                    Základní informace
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                  <div>
                                    <strong>Email:</strong> {user.email}
                                  </div>
                                  <div>
                                    <strong>Jméno:</strong> {user.first_name || "Neuvedeno"}
                                  </div>
                                  <div>
                                    <strong>Příjmení:</strong> {user.last_name || "Neuvedeno"}
                                  </div>
                                  <div>
                                    <strong>Telefon:</strong> {user.phone || user.onboarding_phone || "Neuveden"}
                                  </div>
                                  <div>
                                    <strong>Role:</strong> {user.role}
                                  </div>
                                  <div>
                                    <strong>Registrace:</strong> {formatDate(user.created_at)}
                                  </div>
                                </CardContent>
                              </Card>

                              {/* Company Info */}
                              <Card>
                                <CardHeader>
                                  <CardTitle className="text-lg flex items-center gap-2">
                                    <Building2 className="h-4 w-4" />
                                    Firemní informace
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                  <div>
                                    <strong>Společnost:</strong> {user.company || "Neuvedena"}
                                  </div>
                                  <div>
                                    <strong>Website:</strong> {user.website ? (
                                      <a 
                                        href={user.website} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:underline"
                                      >
                                        {user.website}
                                      </a>
                                    ) : "Neuveden"}
                                  </div>
                                  {user.company_info && (
                                    <div>
                                      <strong>Detaily firmy:</strong>
                                      <pre className="mt-2 p-2 bg-gray-50 rounded text-xs overflow-auto">
                                        {JSON.stringify(user.company_info, null, 2)}
                                      </pre>
                                    </div>
                                  )}
                                </CardContent>
                              </Card>

                              {/* Onboarding Info */}
                              <Card className="md:col-span-2">
                                <CardHeader>
                                  <CardTitle className="text-lg flex items-center gap-2">
                                    <Target className="h-4 w-4" />
                                    Onboarding informace
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                  <div>
                                    <strong>Status:</strong> {user.onboarding_completed_at ? (
                                      <span className="text-green-600">Dokončeno {formatDate(user.onboarding_completed_at)}</span>
                                    ) : (
                                      <span className="text-orange-600">Nedokončeno</span>
                                    )}
                                  </div>
                                  
                                  {user.use_cases && user.use_cases.length > 0 && (
                                    <div>
                                      <strong>Případy užití:</strong>
                                      <div className="flex flex-wrap gap-2 mt-2">
                                        {user.use_cases.map((useCase, index) => (
                                          <Badge key={index} variant="secondary">
                                            {useCase}
                                          </Badge>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                  
                                  {user.problems_expectations && (
                                    <div>
                                      <strong>Problémy a očekávání:</strong>
                                      <p className="mt-2 p-3 bg-gray-50 rounded text-sm">
                                        {user.problems_expectations}
                                      </p>
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              {searchTerm || selectedRole !== "all" 
                ? "Nebyli nalezeni žádní uživatelé odpovídající vašim kritériím."
                : "Nebyly nalezeni žádní uživatelé."
              }
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default UserManagement;
