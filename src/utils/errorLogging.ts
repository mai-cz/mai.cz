import { supabase } from '@/integrations/supabase/client';
import { UserRole } from '@/hooks/useUserRoles';

export type ErrorLogLevel = 'info' | 'warning' | 'error' | 'critical';
export type ErrorCategory = 'user_action' | 'api_error' | 'system_error' | 'auth_error' | 'validation_error';

interface ErrorLogEntry {
  level: ErrorLogLevel;
  category: ErrorCategory;
  message: string;
  context?: string;
  user_id?: string;
  user_role?: UserRole;
  error_details?: any;
  stack_trace?: string;
  url?: string;
  user_agent?: string;
  timestamp?: string;
}

interface StoredErrorLog extends ErrorLogEntry {
  id: string;
  created_at: string;
}

/**
 * Zaloguje chybu do databáze pro admin přehled
 */
export async function logErrorToDatabase(errorEntry: ErrorLogEntry): Promise<void> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    const { error } = await supabase.rpc('log_error', {
      level: errorEntry.level,
      category: errorEntry.category,
      message: errorEntry.message,
      context: errorEntry.context,
      user_id: errorEntry.user_id || user?.id,
      user_role: errorEntry.user_role || 'user',
      error_details: errorEntry.error_details ? JSON.stringify(errorEntry.error_details) : null,
      stack_trace: errorEntry.stack_trace,
      url: errorEntry.url || window.location.href,
      user_agent: errorEntry.user_agent || navigator.userAgent,
      created_at: new Date().toISOString()
    });

    if (error) {
      console.error('Failed to log error to database:', error);
    }
  } catch (err) {
    console.error('Error logging to database:', err);
  }
}

/**
 * Získá chyby z databáze pro admin přehled
 */
export async function getErrorLogsFromDatabase(
  limit = 100,
  category?: ErrorCategory,
  level?: ErrorLogLevel,
  startDate?: Date,
  endDate?: Date
): Promise<StoredErrorLog[]> {
  try {
    const { data, error } = await supabase.rpc('get_error_logs', {
      limit_count: limit,
      category_filter: category || null,
      level_filter: level || null,
      start_date: startDate?.toISOString() || null,
      end_date: endDate?.toISOString() || null
    });

    if (error) {
      console.error('Error fetching error logs:', error);
      return [];
    }

    return (data || []) as StoredErrorLog[];
  } catch (err) {
    console.error('Error fetching error logs:', err);
    return [];
  }
}

/**
 * Smaže staré error logy (starší než X dní)
 */
export async function cleanupOldErrorLogs(daysToKeep = 30): Promise<number> {
  try {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

    const { data, error } = await supabase.rpc('cleanup_old_error_logs', {
      cutoff_date: cutoffDate.toISOString()
    });

    if (error) {
      console.error('Error cleaning up old logs:', error);
      return 0;
    }

    return data || 0;
  } catch (err) {
    console.error('Error in cleanup:', err);
    return 0;
  }
}

/**
 * Rozšířená verze processError funkce s databázovým logováním
 */
export async function logAndProcessError(
  error: any,
  userRole: UserRole | null = 'user',
  context?: string,
  category: ErrorCategory = 'system_error'
): Promise<void> {
  // Určení error level
  let level: ErrorLogLevel = 'error';
  
  if (error?.code) {
    const criticalCodes = ['500', '502', '503', 'PGRST202'];
    const warningCodes = ['400', '404', '429'];
    
    if (criticalCodes.includes(error.code)) {
      level = 'critical';
    } else if (warningCodes.includes(error.code)) {
      level = 'warning';
    }
  }

  // Příprava error details
  let errorDetails: any = {};
  let stackTrace: string | undefined;
  let message = 'Unknown error';

  if (typeof error === 'string') {
    message = error;
  } else if (error instanceof Error) {
    message = error.message;
    stackTrace = error.stack;
    errorDetails = {
      name: error.name,
      message: error.message
    };
  } else if (typeof error === 'object') {
    message = error.message || error.error_description || 'Object error';
    errorDetails = error;
  }

  // Logování do databáze
  await logErrorToDatabase({
    level,
    category,
    message,
    context,
    user_role: userRole,
    error_details: errorDetails,
    stack_trace: stackTrace
  });
}

/**
 * Helper funkce pro kategorizaci chyb podle kontextu
 */
export function categorizeErrorByContext(context: string): ErrorCategory {
  const contextMap: Record<string, ErrorCategory> = {
    'login': 'auth_error',
    'register': 'auth_error',
    'auth': 'auth_error',
    'api_call': 'api_error',
    'validation': 'validation_error',
    'form_submit': 'validation_error',
    'user_action': 'user_action',
    'save_user_data': 'user_action',
    'delete_user_data': 'user_action',
    'generate_content': 'api_error',
    'upload_file': 'user_action'
  };

  for (const [key, category] of Object.entries(contextMap)) {
    if (context.toLowerCase().includes(key)) {
      return category;
    }
  }

  return 'system_error';
}

/**
 * Získá statistiky chyb pro admin dashboard
 */
export async function getErrorStatistics(days = 7): Promise<{
  totalErrors: number;
  errorsByLevel: Record<ErrorLogLevel, number>;
  errorsByCategory: Record<ErrorCategory, number>;
  errorsTrend: Array<{ date: string; count: number }>;
}> {
  try {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const { data, error } = await supabase.rpc('get_error_statistics', {
      start_date: startDate.toISOString(),
      days_count: days
    });

    if (error) {
      console.error('Error fetching error statistics:', error);
      return getDefaultErrorStatistics();
    }

    // Parse JSON response
    const stats = typeof data === 'string' ? JSON.parse(data) : data;
    
    return {
      totalErrors: stats.totalErrors || 0,
      errorsByLevel: {
        info: stats.errorsByLevel?.info || 0,
        warning: stats.errorsByLevel?.warning || 0,
        error: stats.errorsByLevel?.error || 0,
        critical: stats.errorsByLevel?.critical || 0,
      },
      errorsByCategory: {
        user_action: stats.errorsByCategory?.user_action || 0,
        api_error: stats.errorsByCategory?.api_error || 0,
        system_error: stats.errorsByCategory?.system_error || 0,
        auth_error: stats.errorsByCategory?.auth_error || 0,
        validation_error: stats.errorsByCategory?.validation_error || 0,
      },
      errorsTrend: stats.errorsTrend || []
    };
  } catch (err) {
    console.error('Error getting error statistics:', err);
    return getDefaultErrorStatistics();
  }
}

function getDefaultErrorStatistics() {
  return {
    totalErrors: 0,
    errorsByLevel: { info: 0, warning: 0, error: 0, critical: 0 },
    errorsByCategory: { 
      user_action: 0, 
      api_error: 0, 
      system_error: 0, 
      auth_error: 0, 
      validation_error: 0 
    },
    errorsTrend: []
  };
} 