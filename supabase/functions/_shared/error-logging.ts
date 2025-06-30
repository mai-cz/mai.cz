import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

interface ErrorLogData {
  level: 'info' | 'warning' | 'error' | 'critical';
  category: 'auth_error' | 'api_error' | 'user_action' | 'system_error';
  message: string;
  context: string;
  error_details?: any;
  stack_trace?: string;
  user_id?: string;
  user_role?: string;
  url?: string;
  user_agent?: string;
}

/**
 * Log error to database from edge function
 */
export async function logErrorToDatabase(errorData: ErrorLogData): Promise<void> {
  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    
    if (!supabaseUrl || !supabaseServiceKey) {
      console.error('Missing Supabase credentials for error logging');
      return;
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Prepare error details
    let errorDetailsFormatted: any = null;
    if (errorData.error_details) {
      try {
        // If it's an Error object, convert to plain object
        if (errorData.error_details instanceof Error) {
          errorDetailsFormatted = {
            name: errorData.error_details.name,
            message: errorData.error_details.message,
            stack: errorData.error_details.stack
          };
        } else if (typeof errorData.error_details === 'object') {
          errorDetailsFormatted = errorData.error_details;
        } else {
          errorDetailsFormatted = { value: errorData.error_details };
        }
      } catch (e) {
        errorDetailsFormatted = { serialization_error: 'Could not serialize error details' };
      }
    }

    const { error } = await supabase
      .from('error_logs')
      .insert({
        level: errorData.level,
        category: errorData.category,
        message: errorData.message,
        context: errorData.context,
        error_details: errorDetailsFormatted,
        stack_trace: errorData.stack_trace,
        user_id: errorData.user_id,
        user_role: errorData.user_role,
        url: errorData.url,
        user_agent: errorData.user_agent,
        created_at: new Date().toISOString()
      });

    if (error) {
      console.error('Failed to log error to database:', error);
    }
  } catch (e) {
    console.error('Error in logErrorToDatabase:', e);
  }
}

/**
 * Enhanced error response with logging
 */
export async function createErrorResponse(
  error: any,
  context: string,
  statusCode: number = 500,
  userFriendlyMessage?: string,
  userId?: string,
  userRole?: string,
  url?: string,
  userAgent?: string
): Promise<Response> {
  
  // Log to database
  await logErrorToDatabase({
    level: statusCode >= 500 ? 'error' : 'warning',
    category: statusCode === 401 || statusCode === 403 ? 'auth_error' : 'api_error',
    message: userFriendlyMessage || error?.message || 'Unknown error occurred',
    context,
    error_details: error,
    stack_trace: error instanceof Error ? error.stack : undefined,
    user_id: userId,
    user_role: userRole,
    url,
    user_agent: userAgent
  });

  // Also log to console for immediate debugging
  console.error(`[${context}] Error:`, error);

  return new Response(
    JSON.stringify({ 
      success: false, 
      error: userFriendlyMessage || error?.message || 'Nastala neočekávaná chyba'
    }),
    { 
      status: statusCode,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      }
    }
  );
} 