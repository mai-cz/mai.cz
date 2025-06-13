import { useToast } from "@/hooks/use-toast";
import { useUserRoles } from "@/hooks/useUserRoles";
import { processError, logError, isCriticalError, ProcessedError } from "@/utils/errorHandling";

export interface UseErrorHandlerOptions {
  /**
   * Kontext pro logování (např. "file_upload", "user_login")
   */
  context?: string;
  /**
   * Zda zobrazit toast notifikaci
   */
  showToast?: boolean;
  /**
   * Vlastní title pro toast
   */
  customTitle?: string;
  /**
   * Zda logovat error do konzole
   */
  logToConsole?: boolean;
  /**
   * Callback pro vlastní zpracování chyby
   */
  onError?: (error: ProcessedError) => void;
}

/**
 * Custom hook pro user-friendly error handling
 * Automaticky detekuje uživatelskou roli a zobrazuje odpovídající zprávy
 */
export function useErrorHandler(options: UseErrorHandlerOptions = {}) {
  const { toast } = useToast();
  const { userRole } = useUserRoles();
  
  const {
    context = 'unknown',
    showToast = true,
    customTitle,
    logToConsole = true,
    onError
  } = options;

  /**
   * Hlavní funkce pro zpracování chyb
   */
  const handleError = (error: any, overrideOptions?: Partial<UseErrorHandlerOptions>) => {
    const finalOptions = { ...options, ...overrideOptions };
    
    // Logování chyby
    if (finalOptions.logToConsole !== false) {
      logError(error, finalOptions.context || context, userRole);
    }

    // Zpracování chyby
    const processedError = processError(error, userRole, finalOptions.context || context);
    
    // Volání custom callback
    if (finalOptions.onError || onError) {
      (finalOptions.onError || onError)?.(processedError);
    }

    // Zobrazení toast notifikace
    if (finalOptions.showToast !== false && showToast !== false) {
      const toastData: any = {
        title: finalOptions.customTitle || customTitle || processedError.title,
        description: processedError.description,
        variant: processedError.variant
      };

      // Pro adminy přidáme technické detaily do toast pokud jsou dostupné
      if (userRole === 'admin' && processedError.technicalDetails && processedError.technicalDetails.length < 200) {
        toastData.description += `\n\nTechnické detaily:\n${processedError.technicalDetails}`;
      }

      toast(toastData);
    }

    // Pro kritické chyby můžeme přidat speciální logiku
    if (isCriticalError(error)) {
      console.error('🚨 Critical error detected:', error);
      
      // Můžeme přidat reporting, redirection, atd.
      if (userRole === 'admin') {
        console.info('💡 Admin tip: Check server logs and network connectivity');
      }
    }

    return processedError;
  };

  /**
   * Wrapper pro async operace s automatickým error handlingem
   */
  const wrapAsync = <T>(
    asyncFn: () => Promise<T>, 
    errorOptions?: Partial<UseErrorHandlerOptions>
  ) => {
    return async (): Promise<T | null> => {
      try {
        return await asyncFn();
      } catch (error) {
        handleError(error, errorOptions);
        return null;
      }
    };
  };

  /**
   * Wrapper pro sync operace s automatickým error handlingem
   */
  const wrapSync = <T>(
    syncFn: () => T, 
    errorOptions?: Partial<UseErrorHandlerOptions>
  ) => {
    return (): T | null => {
      try {
        return syncFn();
      } catch (error) {
        handleError(error, errorOptions);
        return null;
      }
    };
  };

  /**
   * Zobrazí success zprávu (pro konzistentní UX)
   */
  const showSuccess = (title: string, description?: string) => {
    toast({
      title,
      description,
      variant: undefined // default (green)
    });
  };

  /**
   * Zobrazí warning zprávu
   */
  const showWarning = (title: string, description?: string) => {
    toast({
      title,
      description,
      variant: "default" // použije warning styling pokud je dostupný
    });
  };

  /**
   * Rychlé zobrazení chyby bez plného zpracování
   */
  const showQuickError = (message: string, title?: string) => {
    toast({
      title: title || (userRole === 'admin' ? 'Error' : 'Nastala chyba'),
      description: message,
      variant: 'destructive'
    });
  };

  return {
    handleError,
    wrapAsync,
    wrapSync,
    showSuccess,
    showWarning,
    showQuickError,
    userRole,
    isAdmin: userRole === 'admin'
  };
} 