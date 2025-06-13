import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, Search, Trash2, Database, AlertTriangle, Info, AlertCircle, XCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface ErrorLog {
  id: string;
  level: 'info' | 'warning' | 'error' | 'critical';
  category: 'user_action' | 'api_error' | 'system_error' | 'auth_error' | 'validation_error';
  message: string;
  context?: string;
  user_id?: string;
  user_role?: 'admin' | 'user';
  error_details?: any;
  stack_trace?: string;
  url?: string;
  user_agent?: string;
  created_at: string;
}

export function ErrorLogsManagement() {
  const [errorLogs, setErrorLogs] = useState<ErrorLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const { toast } = useToast();

  const fetchErrorLogs = async () => {
    setIsLoading(true);
    try {
      // Simulace načítání a zobrazení mock dat pro demonstraci
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Mock data pro demonstraci error logů
      const mockLogs: ErrorLog[] = [
        {
          id: '1',
          level: 'error',
          category: 'api_error',
          message: 'Failed to fetch user data from Supabase',
          context: 'UserManagement component',
          user_id: 'user123',
          user_role: 'user',
          error_details: { code: 'PGRST116', details: 'The result contains 0 rows' },
          stack_trace: 'Error: PGRST116\n    at fetchUserData (UserManagement.tsx:45)',
          url: '/admin',
          user_agent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
          created_at: new Date().toISOString()
        },
        {
          id: '2',
          level: 'warning',
          category: 'user_action',
          message: 'User attempted to access restricted content',
          context: 'Course access validation',
          user_id: 'user456',
          user_role: 'user',
          url: '/akademie/premium-course',
          created_at: new Date(Date.now() - 3600000).toISOString()
        },
        {
          id: '3',
          level: 'critical',
          category: 'system_error',
          message: 'Database connection timeout',
          context: 'Supabase client initialization',
          error_details: { timeout: 30000, retries: 3 },
          stack_trace: 'TimeoutError: Connection timeout\n    at supabase.connect()',
          created_at: new Date(Date.now() - 7200000).toISOString()
        },
        {
          id: '4',
          level: 'info',
          category: 'user_action',
          message: 'User successfully completed onboarding',
          context: 'Onboarding wizard',
          user_id: 'user789',
          user_role: 'user',
          url: '/onboarding',
          created_at: new Date(Date.now() - 10800000).toISOString()
        },
        {
          id: '5',
          level: 'error',
          category: 'validation_error',
          message: 'Invalid email format in registration form',
          context: 'User registration',
          user_id: 'user999',
          user_role: 'user',
          error_details: { field: 'email', value: 'invalid-email' },
          url: '/registrace',
          created_at: new Date(Date.now() - 14400000).toISOString()
        }
      ];

      // Filtrování podle úrovně
      let filteredLogs = mockLogs;
      if (levelFilter !== 'all') {
        filteredLogs = filteredLogs.filter(log => log.level === levelFilter);
      }

      // Filtrování podle kategorie
      if (categoryFilter !== 'all') {
        filteredLogs = filteredLogs.filter(log => log.category === categoryFilter);
      }

      // Filtrování podle vyhledávacího termínu
      if (searchTerm) {
        filteredLogs = filteredLogs.filter(log => 
          log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
          log.context?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          log.user_id?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      setErrorLogs(filteredLogs);
    } catch (err) {
      console.error('Error fetching error logs:', err);
      setErrorLogs([]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearOldLogs = async () => {
    try {
      // Simulace mazání starých logů
      await new Promise(resolve => setTimeout(resolve, 500));
      
      toast({
        title: "Úspěch",
        description: "Staré error logy byly úspěšně smazány.",
      });
      fetchErrorLogs(); // Refresh the list
    } catch (err) {
      console.error('Error clearing old logs:', err);
      toast({
        title: "Chyba",
        description: "Nepodařilo se smazat staré logy.",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchErrorLogs();
  }, [levelFilter, categoryFilter, searchTerm]);

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('cs-CZ');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Error Logy</h2>
        <div className="flex gap-2">
          <Button
            onClick={fetchErrorLogs}
            variant="outline"
            size="sm"
            disabled={isLoading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Obnovit
          </Button>
          <Button
            onClick={clearOldLogs}
            variant="outline"
            size="sm"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Smazat staré (30+ dní)
          </Button>
        </div>
      </div>

      {/* Filtry */}
      <div className="flex gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Hledat v chybách..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={levelFilter} onValueChange={setLevelFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Úroveň" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Všechny úrovně</SelectItem>
            <SelectItem value="info">Info</SelectItem>
            <SelectItem value="warning">Warning</SelectItem>
            <SelectItem value="error">Error</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
          </SelectContent>
        </Select>

        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Kategorie" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Všechny kategorie</SelectItem>
            <SelectItem value="user_action">Uživatelské akce</SelectItem>
            <SelectItem value="api_error">API chyby</SelectItem>
            <SelectItem value="system_error">Systémové chyby</SelectItem>
            <SelectItem value="auth_error">Auth chyby</SelectItem>
            <SelectItem value="validation_error">Validační chyby</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Seznam error logů */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Error Logy ({errorLogs.length})</span>
            {isLoading && (
              <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {errorLogs.length === 0 && !isLoading ? (
            <div className="text-center py-12">
              <Database className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Žádné error logy
              </h3>
              <p className="text-gray-500">
                Nebyly nalezeny žádné error logy odpovídající zadaným filtrům.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {errorLogs.map((log) => (
                <div key={log.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      {/* Level Icon */}
                      <div className="flex-shrink-0 mt-1">
                        {log.level === 'critical' && <XCircle className="h-5 w-5 text-red-600" />}
                        {log.level === 'error' && <AlertCircle className="h-5 w-5 text-red-500" />}
                        {log.level === 'warning' && <AlertTriangle className="h-5 w-5 text-yellow-500" />}
                        {log.level === 'info' && <Info className="h-5 w-5 text-blue-500" />}
                      </div>

                      <div className="flex-1 min-w-0">
                        {/* Header */}
                        <div className="flex items-center gap-2 mb-2">
                          <Badge 
                            variant="outline" 
                            className={`
                              ${log.level === 'critical' ? 'border-red-600 text-red-600' : ''}
                              ${log.level === 'error' ? 'border-red-500 text-red-500' : ''}
                              ${log.level === 'warning' ? 'border-yellow-500 text-yellow-600' : ''}
                              ${log.level === 'info' ? 'border-blue-500 text-blue-600' : ''}
                            `}
                          >
                            {log.level.toUpperCase()}
                          </Badge>
                          <Badge variant="secondary">
                            {log.category.replace('_', ' ')}
                          </Badge>
                          {log.user_id && (
                            <Badge variant="outline" className="text-xs">
                              {log.user_role === 'admin' ? '👑' : '👤'} {log.user_id.slice(0, 8)}...
                            </Badge>
                          )}
                        </div>

                        {/* Message */}
                        <h4 className="font-medium text-gray-900 mb-1">
                          {log.message}
                        </h4>

                        {/* Context */}
                        {log.context && (
                          <p className="text-sm text-gray-600 mb-2">
                            📍 {log.context}
                          </p>
                        )}

                        {/* URL */}
                        {log.url && (
                          <p className="text-sm text-gray-500 mb-2">
                            🔗 {log.url}
                          </p>
                        )}

                        {/* Error Details */}
                        {log.error_details && (
                          <div className="bg-gray-100 rounded p-2 mb-2">
                            <p className="text-xs font-mono text-gray-700">
                              {JSON.stringify(log.error_details, null, 2)}
                            </p>
                          </div>
                        )}

                        {/* Stack Trace */}
                        {log.stack_trace && (
                          <details className="mb-2">
                            <summary className="text-sm text-gray-600 cursor-pointer hover:text-gray-800">
                              📋 Stack trace
                            </summary>
                            <pre className="text-xs bg-gray-100 p-2 rounded mt-1 overflow-x-auto">
                              {log.stack_trace}
                            </pre>
                          </details>
                        )}
                      </div>
                    </div>

                    {/* Timestamp */}
                    <div className="flex-shrink-0 text-right">
                      <p className="text-xs text-gray-500">
                        {formatDateTime(log.created_at)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 