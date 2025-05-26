import React, { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserRole } from "@/hooks/useUserRoles";
import { Users, Shield, User } from "lucide-react";

interface UserData {
  id: string;
  email: string;
  created_at: string;
  role: UserRole;
}

const UserManagement = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      console.log('Fetching users...');
      
      // Načtení uživatelů z user_roles tabulky
      const { data: rolesData, error: rolesError } = await supabase
        .from('user_roles')
        .select('*');

      if (rolesError) {
        console.error('Error fetching roles:', rolesError);
        toast({
          title: "Chyba načítání rolí",
          description: rolesError.message || "Nepodařilo se načíst role uživatelů.",
          variant: "destructive",
        });
        return;
      }

      console.log('Roles data:', rolesData);

      // Pokud nejsou žádné role, zobrazíme prázdný seznam
      if (!rolesData || rolesData.length === 0) {
        setUsers([]);
        return;
      }

      // Načtení skutečných uživatelských dat z auth.users
      const { data, error: authError } = await supabase.auth.admin.listUsers();

      if (authError) {
        console.error('Error fetching auth users:', authError);
        // Fallback na zobrazení alespoň rolí s ID
        const fallbackUsers: UserData[] = rolesData.map((role) => ({
          id: role.user_id,
          email: `user-${role.user_id.slice(0, 8)}@example.com`,
          created_at: role.created_at,
          role: role.role as UserRole,
        }));
        setUsers(fallbackUsers);
        
        toast({
          title: "Omezený přístup",
          description: "Zobrazují se pouze role uživatelů. Pro zobrazení emailů je potřeba admin oprávnění.",
          variant: "default",
        });
        return;
      }

      console.log('Auth data received:', data);

      // Kombinace dat z auth.users a user_roles
      const authUsers = data?.users || [];
      console.log('Auth users array:', authUsers);
      
      const combinedUsers: UserData[] = rolesData.map((role) => {
        const authUser = authUsers.find((user) => user.id === role.user_id);
        console.log(`Looking for user ${role.user_id}, found:`, authUser);
        
        return {
          id: role.user_id,
          email: authUser?.email || `unknown-${role.user_id.slice(0, 8)}@example.com`,
          created_at: authUser?.created_at || role.created_at,
          role: role.role as UserRole,
        };
      });

      console.log('Combined users:', combinedUsers);
      setUsers(combinedUsers);
    } catch (error: any) {
      console.error('Error fetching users:', error);
      toast({
        title: "Chyba načítání uživatelů",
        description: error.message || "Nepodařilo se načíst seznam uživatelů.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserRole = async (userId: string, newRole: UserRole) => {
    try {
      console.log('Updating user role:', userId, newRole);
      
      const { error } = await supabase
        .from('user_roles')
        .update({ role: newRole })
        .eq('user_id', userId);

      if (error) {
        console.error('Error updating role:', error);
        toast({
          title: "Chyba aktualizace role",
          description: error.message || "Nepodařilo se aktualizovat roli uživatele.",
          variant: "destructive",
        });
        return;
      }

      setUsers(users.map(user => 
        user.id === userId ? { ...user, role: newRole } : user
      ));

      toast({
        title: "Role aktualizována",
        description: `Uživatelská role byla úspěšně změněna na ${newRole}.`,
      });
    } catch (error: any) {
      console.error('Error updating user role:', error);
      toast({
        title: "Chyba aktualizace role",
        description: error.message || "Nepodařilo se aktualizovat roli uživatele.",
        variant: "destructive",
      });
    }
  };

  const getRoleBadgeVariant = (role: UserRole) => {
    return role === 'admin' ? 'destructive' : 'secondary';
  };

  const getRoleIcon = (role: UserRole) => {
    return role === 'admin' ? <Shield className="h-4 w-4" /> : <User className="h-4 w-4" />;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple mx-auto mb-4" />
          <p className="text-gray-600">Načítám uživatele...</p>
        </div>
      </div>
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
          {users.length > 0 ? (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Registrován</TableHead>
                    <TableHead>Akce</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.email}</TableCell>
                      <TableCell>
                        <Badge variant={getRoleBadgeVariant(user.role)} className="flex items-center gap-1 w-fit">
                          {getRoleIcon(user.role)}
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {new Date(user.created_at).toLocaleDateString('cs-CZ')}
                      </TableCell>
                      <TableCell>
                        <Select
                          value={user.role}
                          onValueChange={(value: UserRole) => updateUserRole(user.id, value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="user">User</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Žádní uživatelé</h3>
              <p className="text-gray-500">
                Zatím nejsou v systému žádní uživatelé s definovanými rolemi.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default UserManagement;
