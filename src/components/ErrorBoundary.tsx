import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';
import { processError } from '@/utils/errorHandling';
import { UserRole } from '@/hooks/useUserRoles';

interface Props {
  children: ReactNode;
  userRole?: UserRole | null;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

/**
 * Error Boundary component s user-friendly error handlingem
 * Zachycuje JavaScript errory kdekoliv v komponentovém stromu
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    // Aktualizace state, aby se zobrazil fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Logování chyby pro debugging
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    this.setState({
      error,
      errorInfo
    });

    // Pro produkci můžeme přidat reporting do external service
    if (process.env.NODE_ENV === 'production') {
      // Zde by bylo volání error reporting služby
      // např. Sentry, LogRocket, atd.
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined, errorInfo: undefined });
  };

  handleGoHome = () => {
    window.location.href = '/dashboard';
  };

  render() {
    if (this.state.hasError) {
      // Pokud je poskytnut custom fallback, použij ho
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const { userRole = 'user' } = this.props;
      const isAdmin = userRole === 'admin';
      const processedError = processError(
        this.state.error, 
        userRole, 
        'react_error_boundary'
      );

      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
          <Card className="max-w-lg w-full">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <CardTitle className="text-xl text-gray-900">
                {processedError.title}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <p className="text-gray-600 text-center leading-relaxed">
                {processedError.description}
              </p>

              {/* Pouze pro běžné uživatele - motivační zpráva */}
              {!isAdmin && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    💡 <strong>Tip:</strong> Zkuste obnovit stránku nebo se vraťte na hlavní stránku. 
                    Pokud problém přetrvává, kontaktujte náš tým podpory.
                  </p>
                </div>
              )}

              {/* Pro administrátory - technické detaily */}
              {isAdmin && processedError.technicalDetails && (
                <details className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <summary className="text-sm font-medium text-gray-700 cursor-pointer">
                    🔧 Technické detaily (admin only)
                  </summary>
                  <div className="mt-3 space-y-2">
                    <pre className="text-xs bg-gray-800 text-green-400 p-3 rounded overflow-auto max-h-32">
                      {processedError.technicalDetails}
                    </pre>
                    {this.state.errorInfo && (
                      <pre className="text-xs bg-gray-800 text-yellow-400 p-3 rounded overflow-auto max-h-32">
                        {this.state.errorInfo.componentStack}
                      </pre>
                    )}
                  </div>
                </details>
              )}

              {/* Akční tlačítka */}
              <div className="flex gap-3 pt-4">
                <Button 
                  onClick={this.handleRetry}
                  className="flex-1 flex items-center gap-2"
                  variant="outline"
                >
                  <RefreshCw className="w-4 h-4" />
                  Zkusit znovu
                </Button>
                <Button 
                  onClick={this.handleGoHome}
                  className="flex-1 flex items-center gap-2"
                >
                  <Home className="w-4 h-4" />
                  Domů
                </Button>
              </div>

              {/* Kontaktní informace pro uživatele */}
              {!isAdmin && (
                <div className="text-center text-sm text-gray-500 pt-2 border-t">
                  Potřebujete pomoc? 
                  <a 
                    href="mailto:support@mai.cz" 
                    className="text-blue-600 hover:text-blue-700 ml-1"
                  >
                    Kontaktujte podporu
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * HOC pro snadné obalení komponent s ErrorBoundary
 */
export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  userRole?: UserRole | null
) {
  return function WrappedComponent(props: P) {
    return (
      <ErrorBoundary userRole={userRole}>
        <Component {...props} />
      </ErrorBoundary>
    );
  };
}

/**
 * Hook pro manuální triggering error boundary
 */
export function useErrorBoundary() {
  return (error: Error) => {
    throw error;
  };
} 