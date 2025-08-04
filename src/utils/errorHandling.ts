import { UserRole } from "@/hooks/useUserRoles";

interface ErrorMessageConfig {
  userMessage: string;
  adminMessage?: string;
  showTechnicalDetails?: boolean;
}

// Mapování běžných API chyb na user-friendly zprávy
const ERROR_MESSAGES: Record<string, ErrorMessageConfig> = {
  // Supabase errory
  'PGRST301': {
    userMessage: 'Nemáte oprávnění k této akci',
    adminMessage: 'Insufficient privileges (PGRST301)',
    showTechnicalDetails: true
  },
  'PGRST116': {
    userMessage: 'Požadovaná data nebyla nalezena',
    adminMessage: 'No rows found (PGRST116)',
    showTechnicalDetails: true
  },
  'PGRST202': {
    userMessage: 'Nastala chyba při ukládání dat',
    adminMessage: 'Missing or malformed Authorization header (PGRST202)',
    showTechnicalDetails: true
  },
  'PGRST106': {
    userMessage: 'Nastala chyba při ukládání dat',
    adminMessage: 'Schema cache can\'t be loaded (PGRST106)',
    showTechnicalDetails: true
  },
  '23505': {
    userMessage: 'Tato data již existují',
    adminMessage: 'Unique constraint violation (23505)',
    showTechnicalDetails: true
  },
  '23503': {
    userMessage: 'Nejdříve musíte smazat související data',
    adminMessage: 'Foreign key constraint violation (23503)',
    showTechnicalDetails: true
  },
  '23502': {
    userMessage: 'Vyplňte všechna povinná pole',
    adminMessage: 'Not null constraint violation (23502)',
    showTechnicalDetails: true
  },
  // Network errors
  'NetworkError': {
    userMessage: 'Problém s připojením k internetu. Zkuste to prosím později.',
    adminMessage: 'Network connection failed',
    showTechnicalDetails: true
  },
  'AbortError': {
    userMessage: 'Operace byla zrušena. Zkuste to prosím znovu.',
    adminMessage: 'Request was aborted',
    showTechnicalDetails: true
  },
  // Auth errors
  'invalid_grant': {
    userMessage: 'Neplatné přihlašovací údaje',
    adminMessage: 'Authentication failed - invalid grant',
    showTechnicalDetails: true
  },
  'access_denied': {
    userMessage: 'Přístup zamítnut',
    adminMessage: 'Access denied by authorization server',
    showTechnicalDetails: true
  },
  // General API errors
  '400': {
    userMessage: 'Neplatný požadavek. Zkontrolujte zadané údaje.',
    adminMessage: 'Bad Request (400)',
    showTechnicalDetails: true
  },
  '401': {
    userMessage: 'Nejste přihlášeni. Přihlaste se prosím znovu.',
    adminMessage: 'Unauthorized (401)',
    showTechnicalDetails: true
  },
  '403': {
    userMessage: 'Nemáte oprávnění k této akci',
    adminMessage: 'Forbidden (403)',
    showTechnicalDetails: true
  },
  '404': {
    userMessage: 'Požadovaná stránka nebo data nebyla nalezena',
    adminMessage: 'Not Found (404)',
    showTechnicalDetails: true
  },
  '406': {
    userMessage: 'Neplatný formát požadavku',
    adminMessage: 'Not Acceptable (406)',
    showTechnicalDetails: true
  },
  '429': {
    userMessage: 'Příliš mnoho požadavků. Zkuste to prosím za chvíli.',
    adminMessage: 'Rate limit exceeded (429)',
    showTechnicalDetails: true
  },
  '500': {
    userMessage: 'Nastala chyba na serveru. Zkuste to prosím později.',
    adminMessage: 'Internal Server Error (500)',
    showTechnicalDetails: true
  },
  '502': {
    userMessage: 'Server je dočasně nedostupný. Zkuste to prosím později.',
    adminMessage: 'Bad Gateway (502)',
    showTechnicalDetails: true
  },
  '503': {
    userMessage: 'Služba je dočasně nedostupná. Zkuste to prosím později.',
    adminMessage: 'Service Unavailable (503)',
    showTechnicalDetails: true
  }
};

// Fallback zprávy pro neznámé errory
const FALLBACK_MESSAGES: ErrorMessageConfig = {
  userMessage: 'Nastala neočekávaná chyba. Zkuste to prosím později.',
  adminMessage: 'Unknown error occurred',
  showTechnicalDetails: true
};

export interface ProcessedError {
  title: string;
  description: string;
  variant: 'destructive' | 'error';
  technicalDetails?: string;
}

/**
 * Zpracuje error a vrátí user-friendly zprávu podle role uživatele
 */
export function processError(
  error: any, 
  userRole: UserRole | null = 'user', 
  context?: string
): ProcessedError {
  const isAdmin = userRole === 'admin';
  
  // Pokud je error undefined/null
  if (!error) {
    return {
      title: isAdmin ? 'Unknown Error' : 'Nastala chyba',
      description: isAdmin ? 'Error object is null or undefined' : FALLBACK_MESSAGES.userMessage,
      variant: 'destructive'
    };
  }

  // Získání error kódu a zprávy
  let errorCode = '';
  let originalMessage = '';
  let technicalDetails = '';

  if (typeof error === 'string') {
    originalMessage = error;
    technicalDetails = error;
  } else if (error instanceof Error) {
    originalMessage = error.message;
    errorCode = (error as any).code || '';
    technicalDetails = `${error.name}: ${error.message}`;
    if (error.stack && isAdmin) {
      technicalDetails += `\n\nStack trace:\n${error.stack}`;
    }
  } else if (typeof error === 'object') {
    // Supabase error format
    errorCode = error.code || error.status || error.error_code || '';
    originalMessage = error.message || error.error_description || error.details || '';
    
    if (isAdmin) {
      technicalDetails = JSON.stringify(error, null, 2);
    } else {
      technicalDetails = originalMessage;
    }
  }

  // Hledání vhodné zprávy podle error kódu
  let config = ERROR_MESSAGES[errorCode] || ERROR_MESSAGES[originalMessage];
  
  // Pokud nenajdeme přesný kód, zkusíme hledat podle části zprávy
  if (!config) {
    const messageKey = Object.keys(ERROR_MESSAGES).find(key => 
      originalMessage.toLowerCase().includes(key.toLowerCase()) ||
      errorCode.toLowerCase().includes(key.toLowerCase())
    );
    config = messageKey ? ERROR_MESSAGES[messageKey] : FALLBACK_MESSAGES;
  }

  const result: ProcessedError = {
    title: isAdmin ? (config.adminMessage || config.userMessage) : 'Nastala chyba',
    description: isAdmin ? (config.adminMessage || originalMessage || config.userMessage) : config.userMessage,
    variant: 'destructive'
  };

  // Přidání technických detailů pro adminy
  if (isAdmin && config.showTechnicalDetails && technicalDetails) {
    result.technicalDetails = technicalDetails;
    if (context) {
      result.technicalDetails = `Context: ${context}\n\n${result.technicalDetails}`;
    }
  }

  return result;
}

/**
 * Vrátí krátkou user-friendly zprávu pro notifikace
 */
export function getSimpleErrorMessage(error: any, userRole: UserRole | null = 'user'): string {
  const processed = processError(error, userRole);
  return processed.description;
}

/**
 * Kontroluje, zda je error kritický (vyžaduje okamžitou pozornost)
 */
export function isCriticalError(error: any): boolean {
  if (!error) return false;
  
  const errorCode = error.code || error.status || '';
  const message = error.message || '';
  
  // Kritické chyby - problémy s autentifikací, oprávněními, nebo serverem
  const criticalCodes = ['401', '403', '500', '502', '503', 'PGRST202'];
  const criticalMessages = ['network', 'timeout', 'connection', 'server', 'authentication'];
  
  return criticalCodes.includes(errorCode) || 
         criticalMessages.some(keyword => 
           message.toLowerCase().includes(keyword)
         );
}

/**
 * Formátuje error pro konzoli s různými úrovněmi detailu
 */
export function logError(error: any, context: string, userRole: UserRole | null = 'user'): void {
  const isAdmin = userRole === 'admin';
  const timestamp = new Date().toISOString();
  
  if (isAdmin) {
    console.group(`🚨 Error in ${context} [${timestamp}]`);
    console.error('Full error object:', error);
    console.error('Error details:', {
      code: error?.code,
      message: error?.message,
      details: error?.details,
      hint: error?.hint,
      stack: error?.stack
    });
    console.groupEnd();
  } else {
    console.warn(`⚠️ Error in ${context}: ${getSimpleErrorMessage(error, userRole)}`);
  }
} 