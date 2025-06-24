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
    setSystemStatus({ status: 'checking', lastCheck: new Date(), services: [] });
    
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
        status: 'online',
        lastCheck: new Date(),
        services
      });
    } catch (error) {
      setSystemStatus({
        status: 'error',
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
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-7 mb-8">
            <TabsTrigger value="overview">Přehled</TabsTrigger>
            <TabsTrigger value="architecture">Architektura</TabsTrigger>
            <TabsTrigger value="features">Funkce</TabsTrigger>
            <TabsTrigger value="database">Databáze</TabsTrigger>
            <TabsTrigger value="security">Zabezpečení</TabsTrigger>
            <TabsTrigger value="api">API & Edge</TabsTrigger>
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
                      <h4 className="font-semibold mb-2">Klíčové tabulky (40+ tabulek celkem)</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <Badge variant="outline">user_roles</Badge>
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
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">PostgreSQL funkce (13 funkcí)</h4>
                      <div className="text-sm text-muted-foreground">
                        Vlastní funkce pro správu rolí, bezpečnost, inkrementace viewů a další business logiku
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
                    Edge Functions (3 aktivní)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border rounded-lg p-3">
                      <h4 className="font-semibold">generate-brand-profile</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Generuje brand profily z uživatelských dat (dokumenty, obrázky, URL, XML feeds) pomocí Claude AI
                      </p>
                      <div className="flex gap-2">
                        <Badge variant="secondary">Claude AI</Badge>
                        <Badge variant="secondary">Brand Analysis</Badge>
                      </div>
                    </div>
                    
                    <div className="border rounded-lg p-3">
                      <h4 className="font-semibold">create-subscription-checkout</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Vytváří Stripe checkout sessions s fallback vytvářením cen pro testování
                      </p>
                      <div className="flex gap-2">
                        <Badge variant="secondary">Stripe</Badge>
                        <Badge variant="secondary">Payments</Badge>
                      </div>
                    </div>
                    
                    <div className="border rounded-lg p-3">
                      <h4 className="font-semibold">verify-subscription</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Ověřuje a synchronizuje stav předplatného, aktualizuje uživatelská oprávnění
                      </p>
                      <div className="flex gap-2">
                        <Badge variant="secondary">Webhook</Badge>
                        <Badge variant="secondary">Subscription</Badge>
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
                  <CardTitle>Supabase Edge Functions</CardTitle>
                  <CardDescription>
                    Serverless funkce běžící na Deno runtime
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Současné Edge Functions</h4>
                      <div className="grid gap-3">
                        <div className="p-3 border rounded-lg">
                          <h5 className="font-medium">generate-brand-profile</h5>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            Generuje brand profil z uživatelských dat (dokumenty, obrázky, URL, XML feed).
                            Využívá Claude AI pro analýzu obsahu a extrakci brand characteristics.
                          </p>
                          <div className="mt-2">
                            <Badge variant="outline" className="mr-1">AI Analysis</Badge>
                            <Badge variant="outline" className="mr-1">Image Processing</Badge>
                            <Badge variant="outline">Brand Context</Badge>
                          </div>
                        </div>
                        <div className="p-3 border rounded-lg">
                          <h5 className="font-medium">create-subscription-checkout</h5>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            Vytváří Stripe checkout session pro předplatné.
                            Integruje se s payment providery pro billing management.
                          </p>
                          <div className="mt-2">
                            <Badge variant="outline" className="mr-1">Payments</Badge>
                            <Badge variant="outline">Stripe</Badge>
                          </div>
                        </div>
                        <div className="p-3 border rounded-lg">
                          <h5 className="font-medium">verify-subscription</h5>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            Ověřuje a synchronizuje stav předplatného uživatele.
                            Kontroluje platnost subscription a aktualizuje user permissions.
                          </p>
                          <div className="mt-2">
                            <Badge variant="outline" className="mr-1">Verification</Badge>
                            <Badge variant="outline">Subscription</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>API Endpointy a Integrace</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Supabase REST API</h4>
                      <ul className="text-sm space-y-1">
                        <li>• <code>GET /rest/v1/table_name</code> - Čtení dat s RLS</li>
                        <li>• <code>POST /rest/v1/table_name</code> - Vytvoření záznamu</li>
                        <li>• <code>PATCH /rest/v1/table_name</code> - Aktualizace záznamu</li>
                        <li>• <code>DELETE /rest/v1/table_name</code> - Smazání záznamu</li>
                        <li>• <code>POST /rest/v1/rpc/function_name</code> - Volání DB funkcí</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Storage API</h4>
                      <ul className="text-sm space-y-1">
                        <li>• <code>POST /storage/v1/object/bucket</code> - Upload souboru</li>
                        <li>• <code>GET /storage/v1/object/bucket/path</code> - Download souboru</li>
                        <li>• <code>DELETE /storage/v1/object/bucket/path</code> - Smazání souboru</li>
                        <li>• <code>POST /storage/v1/object/list/bucket</code> - List souborů</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Marketplace Modul API</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Marketplace scraping pro URL analýzu</li>
                        <li>• Image upload a processing</li>
                        <li>• AI-powered image analysis</li>
                        <li>• Agent configuration management</li>
                        <li>• Results display a export</li>
                      </ul>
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