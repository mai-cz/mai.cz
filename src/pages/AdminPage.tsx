import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useUserRoles } from "@/hooks/useUserRoles";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UserManagement from "@/components/admin/UserManagement";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Users, BarChart3 } from "lucide-react";

interface AdminStats {
  totalUsers: number;
  totalAdmins: number;
  newUsersToday: number;
}

const AdminPage = () => {
  const { isAdmin, isLoading } = useUserRoles();
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalAdmins: 0,
    newUsersToday: 0,
  });
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  useEffect(() => {
    if (isAdmin) {
      fetchStats();
    }
  }, [isAdmin]);

  const fetchStats = async () => {
    try {
      setIsLoadingStats(true);

      // Get all users with their roles
      const { data: usersData, error: usersError } = await supabase
        .from('user_roles')
        .select('*')
        .order('created_at', { ascending: false });

      if (usersError) throw usersError;

      // Get total users count
      const { count: totalUsers, error: totalUsersError } = await supabase
        .from('user_roles')
        .select('*', { count: 'exact', head: true });

      if (totalUsersError) throw totalUsersError;

      // Get total admins count
      const totalAdmins = usersData?.filter(user => user.role === 'admin').length || 0;

      // Get new users today
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const newUsersToday = usersData?.filter(user => 
        new Date(user.created_at || '') >= today
      ).length || 0;

      setStats({
        totalUsers: totalUsers || 0,
        totalAdmins: totalAdmins,
        newUsersToday: newUsersToday,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setIsLoadingStats(false);
    }
  };

  // Zobrazení načítání
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple mx-auto mb-4" />
            <p className="text-gray-600">Ověřuji oprávnění...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Přesměrování pokud není admin
  if (!isAdmin) {
    console.log('User is not admin, redirecting to home');
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="container py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold flex items-center gap-3 mb-2">
              <Shield className="h-8 w-8 text-agent-purple" />
              Administrace
            </h1>
            <p className="text-gray-600">
              Správa uživatelů a systémových nastavení
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Celkem uživatelů
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {isLoadingStats ? (
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
                  ) : (
                    stats.totalUsers
                  )}
                </div>
                <p className="text-xs text-gray-500">Registrovaní uživatelé</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Administrátoři
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {isLoadingStats ? (
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
                  ) : (
                    stats.totalAdmins
                  )}
                </div>
                <p className="text-xs text-gray-500">Uživatelé s admin rolí</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Aktivita
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {isLoadingStats ? (
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
                  ) : (
                    stats.newUsersToday
                  )}
                </div>
                <p className="text-xs text-gray-500">Nové registrace dnes</p>
              </CardContent>
            </Card>
          </div>

          <UserManagement />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminPage;
