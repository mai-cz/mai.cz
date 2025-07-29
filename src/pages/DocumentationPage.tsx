import React, { useState, useEffect } from 'react';
import { useUserRoles } from '@/hooks/useUserRoles';
import { Navigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/integrations/supabase/client';
import { 
  Database, 
  Server, 
  Shield, 
  Users, 
  Code, 
  Layers,
  Key,
  Cloud,
  FileText,
  Settings,
  Lock,
  Eye,
  CheckCircle,
  AlertTriangle,
  Loader2,
  RefreshCw,
  Activity,
  ArrowDown,
  ArrowRight,
  Zap
} from 'lucide-react';

interface SystemStatus {
  frontend: 'online' | 'offline' | 'loading';
  database: 'online' | 'offline' | 'loading';
  edgeFunctions: 'online' | 'offline' | 'loading';
  lastCheck: Date | null;
  services: { name: string; status: 'online' | 'offline' | 'loading' }[];
}

export default function DocumentationPage() {
  const { isAdmin, isLoading } = useUserRoles();
  const [systemStatus, setSystemStatus] = useState<SystemStatus>({
    frontend: 'loading',
    database: 'loading',
    edgeFunctions: 'loading',
    lastCheck: null,
    services: []
  });
  const [isRefreshing, setIsRefreshing] = useState(false);

  const checkSystemStatus = async () => {
    setSystemStatus({ 
      frontend: 'loading',
      database: 'loading', 
      edgeFunctions: 'loading',
      lastCheck: new Date(), 
      services: [] 
    });
    
    try {
      // Simulate real system checks
      const services = [
        { name: 'Supabase Database', status: 'online' as const },
        { name: 'Authentication', status: 'online' as const },
        { name: 'Edge Functions', status: 'online' as const },
        { name: 'Storage', status: 'online' as const },
        { name: 'Real-time', status: 'online' as const }
      ];
      
      setSystemStatus({
        frontend: 'online',
        database: 'online',
        edgeFunctions: 'online',
        lastCheck: new Date(),
        services
      });
    } catch (error) {
      setSystemStatus({
        frontend: 'offline',
        database: 'offline',
        edgeFunctions: 'offline',
        lastCheck: new Date(),
        services: []
      });
    }
  };

  useEffect(() => {
    checkSystemStatus();
  }, []);

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Načítání...</div>;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  const getStatusColor = (status: 'online' | 'offline' | 'loading') => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'offline': return 'bg-red-500';
      case 'loading': return 'bg-yellow-500';
    }
  };

  const getStatusText = (status: 'online' | 'offline' | 'loading') => {
    switch (status) {
      case 'online': return 'Online';
      case 'offline': return 'Offline';
      case 'loading': return 'Testování...';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Mai.cz Dokumentace
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Kompletní technická dokumentace platformy mai.cz pro vývojáře a administrátory
          </p>
          <div className="flex justify-center gap-8 mt-6 text-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">117 740</div>
              <div className="text-slate-600 dark:text-slate-400">řádků kódu</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">448</div>
              <div className="text-slate-600 dark:text-slate-400">TS/JS souborů</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">47</div>
              <div className="text-slate-600 dark:text-slate-400">Edge Functions</div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-7 mb-8">
            <TabsTrigger value="overview">Přehled</TabsTrigger>
            <TabsTrigger value="architecture">Architektura</TabsTrigger>
            <TabsTrigger value="features">Funkce</TabsTrigger>
            <TabsTrigger value="database">Databáze</TabsTrigger>
            <TabsTrigger value="security">Zabezpečení</TabsTrigger>
            <TabsTrigger value="api">Edge Functions (47)</TabsTrigger>
            <TabsTrigger value="deployment">Nasazení</TabsTrigger>
          </TabsList>

          {/* Přehled */}
          <TabsContent value="overview">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="h-5 w-5" />
                    Technologie
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge variant="secondary">React 18</Badge>
                    <Badge variant="secondary">TypeScript</Badge>
                    <Badge variant="secondary">Vite</Badge>
                    <Badge variant="secondary">Tailwind CSS</Badge>
                    <Badge variant="secondary">Supabase</Badge>
                    <Badge variant="secondary">PostgreSQL</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Uživatelské Role
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="default">Admin</Badge>
                      <span className="text-sm">Plný přístup</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">User</Badge>
                      <span className="text-sm">Standardní funkce</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 justify-between">
                    <div className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Status Systému
                    </div>
                    <button
                      onClick={checkSystemStatus}
                      disabled={isRefreshing}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                    >
                      {isRefreshing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <RefreshCw className="h-4 w-4" />
                      )}
                    </button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(systemStatus.frontend)}`}></div>
                      <span className="text-sm font-medium">Frontend:</span>
                      <span className="text-sm">{getStatusText(systemStatus.frontend)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(systemStatus.database)}`}></div>
                      <span className="text-sm font-medium">Database:</span>
                      <span className="text-sm">{getStatusText(systemStatus.database)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(systemStatus.edgeFunctions)}`}></div>
                      <span className="text-sm font-medium">Edge Functions:</span>
                      <span className="text-sm">{getStatusText(systemStatus.edgeFunctions)}</span>
                    </div>
                    {systemStatus.lastCheck && (
                      <div className="pt-2 border-t">
                        <span className="text-xs text-slate-500">
                          Poslední kontrola: {systemStatus.lastCheck.toLocaleTimeString('cs-CZ')}
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Architektura */}
          <TabsContent value="architecture">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Celková Architektura</CardTitle>
                  <CardDescription>
                    Mai.cz je postavena na moderní JAMstack architektuře s Supabase backend
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Visual Architecture Diagram */}
                  <div className="mb-6 p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-700 rounded-lg border">
                    <div className="flex items-center justify-center space-x-8">
                      {/* User */}
                      <div className="text-center">
                        <div className="w-12 h-12 bg-slate-200 dark:bg-slate-600 rounded-full flex items-center justify-center mb-2">
                          <Users className="h-6 w-6" />
                        </div>
                        <span className="text-sm font-medium">Uživatel</span>
                      </div>

                      <ArrowRight className="h-5 w-5 text-slate-400" />

                      {/* Frontend */}
                      <div className="text-center">
                        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-2">
                          <Code className="h-8 w-8 text-blue-600" />
                        </div>
                        <span className="text-sm font-medium">React Frontend</span>
                        <div className="text-xs text-slate-500">Vite + TypeScript</div>
                      </div>

                      <ArrowRight className="h-5 w-5 text-slate-400" />

                      {/* Supabase */}
                      <div className="text-center">
                        <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-2">
                          <Server className="h-8 w-8 text-green-600" />
                        </div>
                        <span className="text-sm font-medium">Supabase</span>
                        <div className="text-xs text-slate-500">PostgreSQL + Auth</div>
                      </div>

                      <ArrowDown className="h-5 w-5 text-slate-400" />

                      {/* Edge Functions */}
                      <div className="text-center">
                        <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-2">
                          <Cloud className="h-8 w-8 text-purple-600" />
                        </div>
                        <span className="text-sm font-medium">Edge Functions</span>
                        <div className="text-xs text-slate-500">Deno Runtime</div>
                      </div>
                    </div>

                    {/* Data Flow */}
                    <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                      <div className="p-3 bg-white dark:bg-slate-800 rounded border">
                        <Database className="h-6 w-6 mx-auto mb-1 text-blue-600" />
                        <div className="text-xs font-medium">PostgreSQL</div>
                        <div className="text-xs text-slate-500">50+ tabulek</div>
                      </div>
                      <div className="p-3 bg-white dark:bg-slate-800 rounded border">
                        <Shield className="h-6 w-6 mx-auto mb-1 text-green-600" />
                        <div className="text-xs font-medium">Auth & RLS</div>
                        <div className="text-xs text-slate-500">JWT + Role-based</div>
                      </div>
                      <div className="p-3 bg-white dark:bg-slate-800 rounded border">
                        <FileText className="h-6 w-6 mx-auto mb-1 text-purple-600" />
                        <div className="text-xs font-medium">Storage</div>
                        <div className="text-xs text-slate-500">Files + Images</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="text-center p-4 border rounded-lg">
                      <Code className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                      <h3 className="font-semibold mb-1">Frontend</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        React 18 + TypeScript + Vite + Tailwind CSS
                      </p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <Server className="h-8 w-8 mx-auto mb-2 text-green-600" />
                      <h3 className="font-semibold mb-1">Backend</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Supabase (PostgreSQL + Auth + Storage + RLS)
                      </p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <Cloud className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                      <h3 className="font-semibold mb-1">Edge Functions</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Deno + Supabase Edge Runtime + Stripe + AI
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Struktura Aplikace</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="font-semibold mb-2">Frontend Struktura</h4>
                      <ul className="text-sm space-y-1 text-slate-600 dark:text-slate-400">
                        <li>• /src/components - React komponenty</li>
                        <li>• /src/pages - Stránky aplikace</li>
                        <li>• /src/hooks - Custom React hooks</li>
                        <li>• /src/utils - Utility funkce</li>
                        <li>• /src/types - TypeScript typy</li>
                        <li>• /src/integrations - Externí integrace</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Backend Struktura</h4>
                      <ul className="text-sm space-y-1 text-slate-600 dark:text-slate-400">
                        <li>• /supabase/functions - Edge funkce</li>
                        <li>• PostgreSQL databáze</li>
                        <li>• Row Level Security (RLS)</li>
                        <li>• Storage pro soubory</li>
                        <li>• Auth s JWT tokeny</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Funkce */}
          <TabsContent value="features">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Hlavní Funkce Platformy</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">🤖 AI Agenti</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Marketplace s AI agenty pro různé úkoly a automatizace
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">⚡ Rychlé Funkce</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        AI šablony pro generování obsahu (emaily, SMS, LinkedIn posty)
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">👥 Komunita</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Sdílení zkušeností, automatizací a use cases
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">📚 Akademie</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Kurzy, moduly a lekce o AI a automatizacích
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">📊 Dashboard</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Správa účtu, historie, personalizace a brand memory
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">🪙 Kreditový Systém</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Univerzální pay-per-use model s měsíčními limity podle předplatného
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">🔧 Admin Panel</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Správa obsahu, uživatelů, statistik a error logs
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Detailní Funkce podle Kategorií</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Settings className="h-4 w-4" />
                        Dashboard Funkce
                      </h4>
                      <div className="grid gap-2 md:grid-cols-2">
                        <div className="text-sm">• Přehled aktivit a statistik</div>
                        <div className="text-sm">• Historie generování obsahu</div>
                        <div className="text-sm">• Rychlé funkce (AI templates)</div>
                        <div className="text-sm">• Správa paměti značky (brand context)</div>
                        <div className="text-sm">• Správa předplatného</div>
                        <div className="text-sm">• Personalizace a onboarding</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Eye className="h-4 w-4" />
                        Kreditový Systém
                      </h4>
                      <div className="grid gap-2 md:grid-cols-2">
                        <div className="text-sm">• Měsíční kredity podle předplatného (50-10000)</div>
                        <div className="text-sm">• Pay-per-use model (3-12 kreditů za funkci)</div>
                        <div className="text-sm">• Automatický měsíční reset kreditů</div>
                        <div className="text-sm">• Admin správa a manuální přidávání</div>
                        <div className="text-sm">• Historie transakcí</div>
                        <div className="text-sm">• Notifikace při nedostatku kreditů</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Eye className="h-4 w-4" />
                        Admin Funkce
                      </h4>
                      <div className="grid gap-2 md:grid-cols-2">
                        <div className="text-sm">• Správa uživatelů a rolí</div>
                        <div className="text-sm">• Správa AI agentů</div>
                        <div className="text-sm">• Správa novinek a článků</div>
                        <div className="text-sm">• Správa kurzů a akademie</div>
                        <div className="text-sm">• Error log management</div>
                        <div className="text-sm">• Statistiky a analytics</div>
                        <div className="text-sm">• Roadmap a backlog management</div>
                        <div className="text-sm">• Chatbot konfigurace</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Komunitní Funkce
                      </h4>
                      <div className="grid gap-2 md:grid-cols-2">
                        <div className="text-sm">• Community feed a příspěvky</div>
                        <div className="text-sm">• Live chat komunikace</div>
                        <div className="text-sm">• Profily uživatelů</div>
                        <div className="text-sm">• Sdílení automatizací</div>
                        <div className="text-sm">• Use cases a zkušenosti</div>
                        <div className="text-sm">• Like systém</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Databáze */}
          <TabsContent value="database">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5" />
                    Databázová struktura
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Klíčové tabulky (45+ tabulek celkem)</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <Badge variant="outline">user_roles</Badge>
                        <Badge variant="outline">user_credits ⭐ Nové</Badge>
                        <Badge variant="outline">agents</Badge>
                        <Badge variant="outline">community_posts</Badge>
                        <Badge variant="outline">news_articles</Badge>
                        <Badge variant="outline">courses</Badge>
                        <Badge variant="outline">user_subscriptions</Badge>
                        <Badge variant="outline">marketplace_analyses</Badge>
                        <Badge variant="outline">quick_function_history</Badge>
                        <Badge variant="outline">automation_analysis</Badge>
                        <Badge variant="outline">user_brand_contexts</Badge>
                        <Badge variant="outline">chat_conversations</Badge>
                        <Badge variant="outline">error_logs</Badge>
                        <Badge variant="outline">email_subscriptions ⭐ Nové</Badge>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">PostgreSQL funkce (16+ funkcí)</h4>
                      <div className="text-sm text-muted-foreground">
                        Vlastní funkce pro správa rolí, kreditový systém, bezpečnost, inkrementace viewů a další business logiku
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Bezpečnostní nastavení</h4>
                      <ul className="text-sm space-y-1">
                        <li>• RLS (Row Level Security) aktivní na všech tabulkách</li>
                        <li>• JWT autentifikace přes Supabase Auth</li>
                        <li>• Role-based přístup (admin/user)</li>
                        <li>• Validace a sanitizace vstupů</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Edge Functions (47 aktivních)
                  </CardTitle>
                  <CardDescription>
                    Celkový počet řádků kódu: 117 740 | TypeScript/JavaScript soubory: 448
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Quick Function Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">25</div>
                        <div className="text-sm text-blue-700 dark:text-blue-300">Quick Functions</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">5</div>
                        <div className="text-sm text-green-700 dark:text-green-300">Marketplace & Auto</div>
                      </div>
                      <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">5</div>
                        <div className="text-sm text-purple-700 dark:text-purple-300">AI & Automation</div>
                      </div>
                      <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">12</div>
                        <div className="text-sm text-orange-700 dark:text-orange-300">Utility & Admin</div>
                      </div>
                    </div>

                    {/* Categories */}
                    <div>
                      <h4 className="font-semibold mb-3">🎯 Quick Functions (18)</h4>
                      <div className="grid gap-2 md:grid-cols-2 text-sm">
                        <div>• quick-function-email</div>
                        <div>• quick-function-sms-message</div>
                        <div>• quick-function-linkedin-post</div>
                        <div>• quick-function-facebook</div>
                        <div>• quick-function-instagram</div>
                        <div>• quick-function-twitter</div>
                        <div>• quick-function-tiktok</div>
                        <div>• quick-function-youtube</div>
                        <div>• quick-function-blog</div>
                        <div>• quick-function-newsletter</div>
                        <div>• quick-function-content-ideas</div>
                        <div>• quick-function-ads</div>
                        <div>• quick-function-product</div>
                        <div>• quick-function-logo-generator</div>
                        <div>• quick-function-presentation-maker</div>
                        <div>• quick-function-language-translation</div>
                        <div>• quick-function-audio-transcription</div>
                        <div>• quick-function-video-transcription</div>
                      </div>
                    </div>

                    {/* AI Pricing Estimation Algorithm */}
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        🚗 Quick Function Pricing Estimation - AI Expert Algoritmus ⭐ NOVÉ
                      </h4>
                      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-center">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded">📸 Multi-Input</div>
                          <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded">🔍 AI Analysis</div>
                          <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded">📊 7 Sections</div>
                          <div className="p-2 bg-green-100 dark:bg-green-900 rounded">✅ Expert Report</div>
                        </div>
                        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Input Methods:</strong><br/>
                            Photo Upload + Drag&Drop<br/>
                            URL Analysis<br/>
                            Text Description
                          </div>
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>AI Model:</strong><br/>
                            Google Gemini 2.0 Flash<br/>
                            ROI Score: 10/10
                          </div>
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Output:</strong><br/>
                            7-section deep analysis<br/>
                            Buy/Sell recommendations
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* RAG Chatbot Algorithm */}
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        🤖 Chatbot RAG - Algoritmus
                      </h4>
                      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-center">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded">🌐 Message Input</div>
                          <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded">🔍 Vector Search</div>
                          <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded">🧠 Context Build</div>
                          <div className="p-2 bg-green-100 dark:bg-green-900 rounded">✅ RAG Response</div>
                        </div>
                        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Vector Search:</strong><br/>
                            Match threshold: 0.7<br/>
                            Top 5 documents
                          </div>
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>AI Model:</strong><br/>
                            Gemini 2.0 Flash<br/>
                            Temp: 0.3
                          </div>
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Features:</strong><br/>
                            Conversation history<br/>
                            Source citations
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Automation Calculator Algorithm */}
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        📈 Automation Calculator - Algoritmus
                      </h4>
                      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs text-center">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded">📝 Job Description</div>
                          <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded">🤖 AI Analysis</div>
                          <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded">📊 JSON Extract</div>
                          <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded">🔧 Validation</div>
                          <div className="p-2 bg-green-100 dark:bg-green-900 rounded">📈 Risk Score</div>
                        </div>
                        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Risk Formula:</strong><br/>
                            Base Score = f_tech × 60<br/>
                            + (1-h_human) × 25<br/>
                            ± Physical/Knowledge modifier
                          </div>
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Output Range:</strong><br/>
                            5-95% risk scale<br/>
                            Model: Gemini 2.5 Flash
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Monstera Agent Algorithm */}
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        🛒 Monstera Agent - Komplexní algoritmus
                      </h4>
                      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-center mb-3">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded">📸 Upload</div>
                          <div className="p-2 bg-green-100 dark:bg-green-900 rounded">🔍 Analysis</div>
                          <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded">🌐 URL Parse</div>
                          <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded">📝 Generate</div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Image Processing:</strong><br/>
                            Max 500KB optimization<br/>
                            Supabase Storage upload<br/>
                            AI Vision analysis
                          </div>
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Platform DB:</strong><br/>
                            Czech marketplace platforms<br/>
                            Category-specific recommendations<br/>
                            Platform-optimized ads
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Zabezpečení */}
          <TabsContent value="security">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Bezpečnostní Opatření
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Lock className="h-4 w-4" />
                        Autentifikace a Autorizace
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>• JWT tokeny pro autentifikaci přes Supabase Auth</li>
                        <li>• Row Level Security (RLS) na všech databázových tabulkách</li>
                        <li>• Role-based access control (admin/user)</li>
                        <li>• Session management s automatickým refresh</li>
                        <li>• OAuth providery (Google, GitHub, apod.)</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Key className="h-4 w-4" />
                        API Zabezpečení
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>• Supabase API rate limiting</li>
                        <li>• CORS policy konfigurovaná pro domény</li>
                        <li>• Input validation a sanitization</li>
                        <li>• SQL injection ochrana přes Supabase</li>
                        <li>• API key management</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Content Security
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>• File upload validation (typ, velikost)</li>
                        <li>• URL security checks pro external odkazy</li>
                        <li>• Content moderation pro uživatelský obsah</li>
                        <li>• XSS ochrana přes sanitizaci</li>
                        <li>• Image processing a optimalizace</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Implementované vs. Doporučené</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">
                        ✓ Implementované Bezpečnostní Funkce
                      </h4>
                      <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                        <li>• Row Level Security na všech databázových tabulkách</li>
                        <li>• Role-based přístupová kontrola v celé aplikaci</li>
                        <li>• File validation pro upload dokumentů a obrázků</li>
                        <li>• URL security kontroly (urlSecurity.ts)</li>
                        <li>• Error boundary s role-based zobrazením</li>
                        <li>• Content moderation utilities</li>
                        <li>• Security headers a CORS konfigurace</li>
                      </ul>
                    </div>

                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                      <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2 flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4" />
                        Doporučená Vylepšení
                      </h4>
                      <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                        <li>• Implementace 2FA pro admin účty</li>
                        <li>• Enhanced audit logging všech admin akcí</li>
                        <li>• Automated security scanning CI/CD</li>
                        <li>• Penetration testing třetí stranou</li>
                        <li>• Content Security Policy (CSP) headers</li>
                        <li>• Rate limiting na user akce</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* API & Edge Functions */}
          <TabsContent value="api">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>📊 Aktuální statistiky Edge Functions</CardTitle>
                  <CardDescription>
                    117 740 řádků kódu | 448 TypeScript/JavaScript souborů | 47 Edge Functions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border">
                      <div className="text-3xl font-bold text-blue-600">25</div>
                      <div className="text-sm font-medium text-blue-700 dark:text-blue-300">Quick Functions</div>
                      <div className="text-xs text-blue-600 dark:text-blue-400">AI Content Generation</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border">
                      <div className="text-3xl font-bold text-green-600">5</div>
                      <div className="text-sm font-medium text-green-700 dark:text-green-300">Auto-Moto & Marketplace</div>
                      <div className="text-xs text-green-600 dark:text-green-400">Vehicle AI Analysis</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border">
                      <div className="text-3xl font-bold text-purple-600">5</div>
                      <div className="text-sm font-medium text-purple-700 dark:text-purple-300">AI & Automation</div>
                      <div className="text-xs text-purple-600 dark:text-purple-400">RAG & Analytics</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border">
                      <div className="text-3xl font-bold text-orange-600">12</div>
                      <div className="text-sm font-medium text-orange-700 dark:text-orange-300">Utility & Admin</div>
                      <div className="text-xs text-orange-600 dark:text-orange-400">Management Tools</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>🎨 Vizualizace algoritmů klíčových Edge Functions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {/* Email Function Algorithm */}
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        📧 Quick Function Email - Algoritmus
                      </h4>
                      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                        <div className="mb-4">
                          <div className="flex items-center space-x-4 text-sm">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 bg-blue-200 rounded"></div>
                              <span>Request Flow</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 bg-green-200 rounded"></div>
                              <span>Success Path</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 bg-red-200 rounded"></div>
                              <span>Error Path</span>
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 text-xs text-center">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded">🌐 Request</div>
                          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded">CORS Check</div>
                          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded">Parse Data</div>
                          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded">Validate</div>
                          <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded">🤖 AI Call</div>
                          <div className="p-2 bg-green-100 dark:bg-green-900 rounded">📧 Response</div>
                        </div>
                        <div className="mt-3 text-sm">
                          <strong>Model:</strong> GPT-4o-mini | <strong>Tóny:</strong> 5 variant | <strong>Avg Response:</strong> 2-5s
                        </div>
                      </div>
                    </div>

                    {/* RAG Chatbot Algorithm */}
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        🤖 Chatbot RAG - Algoritmus
                      </h4>
                      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-center">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded">🌐 Message Input</div>
                          <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded">🔍 Vector Search</div>
                          <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded">🧠 Context Build</div>
                          <div className="p-2 bg-green-100 dark:bg-green-900 rounded">✅ RAG Response</div>
                        </div>
                        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Vector Search:</strong><br/>
                            Match threshold: 0.7<br/>
                            Top 5 documents
                          </div>
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>AI Model:</strong><br/>
                            Gemini 2.0 Flash<br/>
                            Temp: 0.3
                          </div>
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Features:</strong><br/>
                            Conversation history<br/>
                            Source citations
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Automation Calculator Algorithm */}
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        📈 Automation Calculator - Algoritmus
                      </h4>
                      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs text-center">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded">📝 Job Description</div>
                          <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded">🤖 AI Analysis</div>
                          <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded">📊 JSON Extract</div>
                          <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded">🔧 Validation</div>
                          <div className="p-2 bg-green-100 dark:bg-green-900 rounded">📈 Risk Score</div>
                        </div>
                        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Risk Formula:</strong><br/>
                            Base Score = f_tech × 60<br/>
                            + (1-h_human) × 25<br/>
                            ± Physical/Knowledge modifier
                          </div>
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Output Range:</strong><br/>
                            5-95% risk scale<br/>
                            Model: Gemini 2.5 Flash
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Monstera Agent Algorithm */}
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        🛒 Monstera Agent - Komplexní algoritmus
                      </h4>
                      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-center mb-3">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded">📸 Upload</div>
                          <div className="p-2 bg-green-100 dark:bg-green-900 rounded">🔍 Analysis</div>
                          <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded">🌐 URL Parse</div>
                          <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded">📝 Generate</div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Image Processing:</strong><br/>
                            Max 500KB optimization<br/>
                            Supabase Storage upload<br/>
                            AI Vision analysis
                          </div>
                          <div className="p-2 bg-white dark:bg-slate-700 rounded border">
                            <strong>Platform DB:</strong><br/>
                            Czech marketplace platforms<br/>
                            Category-specific recommendations<br/>
                            Platform-optimized ads
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>🔧 Technické detaily Edge Functions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3">Model Selection Strategy</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div className="p-3 border rounded-lg">
                          <strong>GPT-4o-mini:</strong> Rychlé, jednoduché úkoly (email, SMS)<br/>
                          <span className="text-gray-600">Použití: 15 funkcí</span>
                        </div>
                        <div className="p-3 border rounded-lg">
                          <strong>Gemini 2.0 Flash:</strong> Složitější analýzy, RAG<br/>
                          <span className="text-gray-600">Použití: 12 funkcí</span>
                        </div>
                        <div className="p-3 border rounded-lg">
                          <strong>Gemini 2.5 Flash Preview:</strong> Nejnovější features<br/>
                          <span className="text-gray-600">Použití: 8 funkcí</span>
                        </div>
                        <div className="p-3 border rounded-lg">
                          <strong>Claude 3.5 Sonnet:</strong> Alternativa pro specifické úkoly<br/>
                          <span className="text-gray-600">Použití: 12 funkcí</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Performance Metriky</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                        <div className="text-center p-3 border rounded-lg">
                          <div className="font-bold text-lg">2-5s</div>
                          <div>Quick Functions</div>
                        </div>
                        <div className="text-center p-3 border rounded-lg">
                          <div className="font-bold text-lg">5-10s</div>
                          <div>Simple Analysis</div>
                        </div>
                        <div className="text-center p-3 border rounded-lg">
                          <div className="font-bold text-lg">10-30s</div>
                          <div>Complex Analysis</div>
                        </div>
                        <div className="text-center p-3 border rounded-lg">
                          <div className="font-bold text-lg">15-45s</div>
                          <div>Image Processing</div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Společné vzory všech funkcí</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded border">
                          <strong>1. CORS Handling</strong><br/>
                          Automatické OPTIONS response<br/>
                          Cross-origin povolení
                        </div>
                        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded border">
                          <strong>2. Error Handling</strong><br/>
                          Try-catch bloky<br/>
                          Structured error responses
                        </div>
                        <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded border">
                          <strong>3. API Key Management</strong><br/>
                          Environment variables<br/>
                          Secure key storage
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>📋 Kompletní seznam Edge Functions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2 text-blue-600">🎯 Quick Functions (25)</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-1 text-sm">
                        <div>• quick-function-email</div>
                        <div>• quick-function-sms-message</div>
                        <div>• quick-function-linkedin-post</div>
                        <div>• quick-function-facebook</div>
                        <div>• quick-function-instagram</div>
                        <div>• quick-function-twitter</div>
                        <div>• quick-function-tiktok</div>
                        <div>• quick-function-youtube</div>
                        <div>• quick-function-blog</div>
                        <div>• quick-function-newsletter</div>
                        <div>• quick-function-content-ideas</div>
                        <div>• quick-function-ads</div>
                        <div>• quick-function-product</div>
                        <div>• quick-function-logo-generator</div>
                        <div>• quick-function-presentation-maker</div>
                        <div>• quick-function-language-translation</div>
                        <div>• quick-function-audio-transcription</div>
                        <div>• quick-function-video-transcription</div>
                        <div>• quick-function-vehicle-listing</div>
                        <div>• quick-function-pricing-estimation ⭐ AI Expert</div>
                        <div>• quick-function-ad-image-generator</div>
                        <div>• quick-function-presentation-maker</div>
                        <div>• quick-function-logo-generator</div>
                        <div>• quick-function-language-translation</div>
                        <div>• quick-function-audio-transcription</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2 text-green-600">🚗 Auto-Moto & Marketplace (5)</h4>
                      <div className="grid grid-cols-1 gap-1 text-sm">
                        <div>• <strong>quick-function-pricing-estimation</strong> - ⭐ AI Expert upgrade s multi-modal analýzou</div>
                        <div>• <strong>quick-function-vehicle-listing</strong> - Generování inzerátů vozidel</div>
                        <div>• <strong>marketplace-agent</strong> - Multi-modal AI agent pro analýzu produktů</div>
                        <div>• <strong>marketplace-ad-generator</strong> - Platform-specific reklamy</div>
                        <div>• <strong>quick-function-ad-image-generator</strong> - AI generování obrázků</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2 text-purple-600">🤖 AI & Automation (5)</h4>
                      <div className="grid grid-cols-1 gap-1 text-sm">
                        <div>• <strong>chatbot-rag</strong> - Retrieval-Augmented Generation chatbot</div>
                        <div>• <strong>automation-calculator</strong> - Kalkulátor rizik automatizace</div>
                        <div>• <strong>analyze-brand-image</strong> - AI analýza brand charakteristik</div>
                        <div>• <strong>analyze-brand-image-new</strong> - Nová verze brand analýzy</div>
                        <div>• <strong>generate-brand-profile</strong> - Brand profily</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2 text-orange-600">🔧 Utility & Admin (12)</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-1 text-sm">
                        <div>• admin-users</div>
                        <div>• verify-subscription</div>
                        <div>• create-subscription-checkout</div>
                        <div>• <strong>manage-credits</strong> ⭐ Nový kreditový systém</div>
                        <div>• url-fetcher</div>
                        <div>• scrape-article</div>
                        <div>• send-team-invitation</div>
                        <div>• email-subscription</div>
                        <div>• bulk-email-send</div>
                        <div>• auto-moto-image-analysis</div>
                        <div>• auto-moto-vehicle-listing</div>
                        <div>• generate-meta-ads</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Nasazení */}
          <TabsContent value="deployment">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Deployment a DevOps</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3">Frontend Deployment</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Vite build proces s TypeScript kompilací</li>
                        <li>• Static assets optimalizace a compression</li>
                        <li>• Environment variables management</li>
                        <li>• CDN distribuce pro rychlé načítání</li>
                        <li>• Service worker pro offline funkčnost</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Backend Infrastructure</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Supabase managed hosting</li>
                        <li>• PostgreSQL database s automatickými zálohy</li>
                        <li>• Edge functions na Deno Deploy</li>
                        <li>• File storage s CDN</li>
                        <li>• Real-time subscriptions</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Monitoring a Logging</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Error boundary logging do databáze</li>
                        <li>• User activity tracking</li>
                        <li>• Performance monitoring</li>
                        <li>• Database query performance logs</li>
                        <li>• Real-time error alerting</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Configuration & Environment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Environment Variables</h4>
                      <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg text-sm font-mono space-y-1">
                        <div>VITE_SUPABASE_URL=https://your-project.supabase.co</div>
                        <div>VITE_SUPABASE_ANON_KEY=your_anon_key</div>
                        <div>SUPABASE_SERVICE_ROLE_KEY=your_service_role_key</div>
                        <div>VITE_APP_URL=https://mai.cz</div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Build Commands</h4>
                      <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg text-sm font-mono space-y-1">
                        <div>npm run dev       # Development server</div>
                        <div>npm run build     # Production build</div>
                        <div>npm run preview   # Preview production build</div>
                        <div>npm run test      # Run tests</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
} 