import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, Search, Trash2, Database, AlertTriangle, Info, AlertCircle, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabase';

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
      // Build Supabase query with filters
      let query = supabase
        .from('error_logs')
        .select('*');

      // Apply level filter
      if (levelFilter !== 'all') {
        query = query.eq('level', levelFilter);
      }

      // Apply category filter
      if (categoryFilter !== 'all') {
        query = query.eq('category', categoryFilter);
      }

      // Apply search filter
      if (searchTerm.trim()) {
        query = query.or(`message.ilike.%${searchTerm.trim()}%,context.ilike.%${searchTerm.trim()}%,user_id.ilike.%${searchTerm.trim()}%`);
      }

      // Order and limit
      query = query.order('created_at', { ascending: false }).limit(100);

      const { data, error } = await query;

      if (error) {
        console.error('Supabase error fetching error logs:', error);
        toast({
          title: "Chyba načítání",
          description: "Nepodařilo se načíst error logy z databáze.",
          variant: "destructive",
        });
        setErrorLogs([]);
        return;
      }

      setErrorLogs(data || []);
    } catch (err) {
      console.error('Error fetching error logs:', err);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst error logy.",
        variant: "destructive",
      });
      setErrorLogs([]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearOldLogs = async () => {
    try {
      // Calculate date 30 days ago
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      // Use Supabase client to delete old logs
      const { error } = await supabase
        .from('error_logs')
        .delete()
        .lt('created_at', thirtyDaysAgo.toISOString());

      if (error) {
        console.error('Supabase error clearing old logs:', error);
        toast({
          title: "Chyba",
          description: "Nepodařilo se smazat staré logy.",
          variant: "destructive",
        });
        return;
      }
      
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
        <h2 className="text-2xl font-bold text-foreground">Error Logy</h2>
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
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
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
              <div className="w-4 h-4 border-2 border-border border-t-blue-600 rounded-full animate-spin" />
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {errorLogs.length === 0 && !isLoading ? (
            <div className="text-center py-12">
              <Database className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Žádné error logy
              </h3>
              <p className="text-gray-500">
                Nebyly nalezeny žádné error logy odpovídající zadaným filtrům.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {errorLogs.map((log) => (
                <div key={log.id} className="border rounded-lg p-4 hover:bg-accent/50">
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
                        <h4 className="font-medium text-foreground mb-1">
                          {log.message}
                        </h4>

                        {/* Context */}
                        {log.context && (
                          <p className="text-sm text-muted-foreground mb-2">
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
                          <div className="bg-muted rounded p-2 mb-2">
                            <p className="text-xs font-mono text-foreground">
                              {JSON.stringify(log.error_details, null, 2)}
                            </p>
                          </div>
                        )}

                        {/* Stack Trace */}
                        {log.stack_trace && (
                          <details className="mb-2">
                            <summary className="text-sm text-muted-foreground cursor-pointer hover:text-gray-800">
                              📋 Stack trace
                            </summary>
                            <pre className="text-xs bg-muted p-2 rounded mt-1 overflow-x-auto">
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