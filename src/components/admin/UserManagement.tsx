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
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

interface UserData {
  id: string;
  email: string;
  created_at: string;
  role: UserRole;
  first_name?: string;
  last_name?: string;
  company?: string;
  website?: string;
  phone?: string;
  avatar_url?: string | null;
}

const UserManagement = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      console.log('Fetching users via edge function...');
      
      // Call the edge function to get users with real emails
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
      // Seřadit uživatele podle nejnovějšího
      const sortedUsers = (data.users || []).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      setUsers(sortedUsers);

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

  const filteredUsers = users.filter(user => {
    const q = search.toLowerCase();
    return (
      user.email?.toLowerCase().includes(q) ||
      user.first_name?.toLowerCase().includes(q) ||
      user.last_name?.toLowerCase().includes(q) ||
      user.company?.toLowerCase().includes(q) ||
      user.website?.toLowerCase().includes(q) ||
      user.phone?.toLowerCase().includes(q)
    );
  });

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
          <div className="mb-4 max-w-xs">
            <Input
              placeholder="Hledat uživatele..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">Avatar</TableHead>
                  <TableHead>Jméno</TableHead>
                  <TableHead>Příjmení</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Firma</TableHead>
                  <TableHead>Web</TableHead>
                  <TableHead>Telefon</TableHead>
                  <TableHead className="w-32">Role</TableHead>
                  <TableHead className="w-40">Registrován</TableHead>
                  <TableHead className="w-48 text-right">Akce</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center py-8 text-gray-500">
                      {search ? 'Žádní uživatelé neodpovídají hledání.' : 'Zatím nejsou v systému žádní uživatelé.'}
                    </TableCell>
                  </TableRow>
                )}
                {filteredUsers.map((user) => (
                  <TableRow key={user.id} className="hover:bg-gray-50 transition-colors">
                    <TableCell>
                      <Avatar className="h-8 w-8">
                        {user.avatar_url ? (
                          <AvatarImage src={user.avatar_url} alt={user.email} />
                        ) : (
                          <AvatarImage src={`https://api.dicebear.com/7.x/personas/svg?seed=${user.email}`} alt={user.email} />
                        )}
                        <AvatarFallback>{user.first_name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || "U"}</AvatarFallback>
                      </Avatar>
                    </TableCell>
                    <TableCell className="font-medium text-gray-900 max-w-xs truncate">{user.first_name}</TableCell>
                    <TableCell className="font-medium text-gray-900 max-w-xs truncate">{user.last_name}</TableCell>
                    <TableCell className="text-gray-900 max-w-xs truncate">{user.email}</TableCell>
                    <TableCell className="text-gray-700 max-w-xs truncate">{user.company}</TableCell>
                    <TableCell className="text-gray-700 max-w-xs truncate">
                      {user.website ? (
                        <a href={user.website} target="_blank" rel="noopener noreferrer" className="hover:underline text-blue-700">{user.website}</a>
                      ) : ''}
                    </TableCell>
                    <TableCell className="text-gray-700 max-w-xs truncate">{user.phone}</TableCell>
                    <TableCell>
                      <Badge variant={getRoleBadgeVariant(user.role)} className="flex items-center gap-1 w-fit">
                        {getRoleIcon(user.role)}
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-500">
                      {new Date(user.created_at).toLocaleDateString('cs-CZ')}
                    </TableCell>
                    <TableCell className="text-right">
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
        </CardContent>
      </Card>
    </div>
  );
};

export default UserManagement;
