import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { 
  Loader2, Copy, Check, Brain, Sparkles, MessageSquare, Eye, Zap, Edit3, 
  ArrowLeft, ArrowRight
} from 'lucide-react';
import { toast } from './ui/use-toast';
import { supabase } from '../lib/supabase';
import { logErrorToDatabase } from '@/utils/errorLogging';

import { commonThemeClasses, themeColors } from '@/lib/theme-colors';

// Import registry and components
import { getFunctionById } from './quick-functions/registry';
import { FormFieldRenderer } from './quick-functions/components/FormFieldRenderer';
import { QuickFunction, FormData } from './quick-functions/types';

// Professional loading animation component - kompaktní verze
const AILoadingAnimation: React.FC<{ functionData: QuickFunction; currentStep: number }> = ({ functionData, currentStep }) => {
  const steps = [
    { icon: Brain, text: "Analyzuji požadavek...", color: "text-blue-500" },
    { icon: Sparkles, text: "Aplikuji AI algoritmy...", color: "text-purple-500" },
    { icon: MessageSquare, text: "Generuji obsah...", color: "text-green-500" },
    { icon: Edit3, text: "Optimalizuji výsledek...", color: "text-orange-500" },
    { icon: Eye, text: "Finalizuji...", color: "text-cyan-500" }
  ];

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      {/* Main loading animation - menší */}
      <div className="relative">
        <div className="w-16 h-16 border-3 border-muted rounded-full"></div>
        <div className="absolute top-0 left-0 w-16 h-16 border-3 border-blue-500 rounded-full animate-spin border-t-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Zap className="w-6 h-6 text-blue-500 animate-pulse" />
        </div>
      </div>

      {/* Progress steps - kompaktnější */}
      <div className="space-y-2 w-full max-w-xs">
        {steps.map((step, index) => {
          const IconComponent = step.icon;
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          
          return (
            <div 
              key={index}
              className={`flex items-center space-x-2 p-2 rounded-lg transition-all duration-300 ${
                isActive 
                  ? 'bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800' 
                  : isCompleted 
                    ? 'bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 opacity-60'
                    : 'bg-muted/50 border border-border opacity-40'
              }`}
            >
              <div className={`p-1 rounded-full ${
                isActive 
                  ? 'bg-blue-100 dark:bg-blue-900/50' 
                  : isCompleted 
                    ? 'bg-green-100 dark:bg-green-900/50' 
                    : 'bg-muted'
              }`}>
                <IconComponent className={`w-3 h-3 ${
                  isActive 
                    ? step.color 
                    : isCompleted 
                      ? 'text-green-600' 
                      : 'text-gray-400'
                } ${isActive ? 'animate-pulse' : ''}`} />
              </div>
              <span className={`text-xs font-medium ${
                isActive 
                  ? 'text-blue-900 dark:text-blue-100' 
                  : isCompleted 
                    ? 'text-green-700 dark:text-green-300' 
                    : 'text-muted-foreground'
              }`}>
                {step.text}
              </span>
              {isCompleted && (
                <Check className="w-3 h-3 text-green-600 ml-auto" />
              )}
            </div>
          );
        })}
      </div>

      {/* Function-specific message - kompaktnější */}
      <div className="text-center space-y-1">
        <p className="text-sm font-semibold text-foreground">
          {functionData.title}
        </p>
        <p className="text-xs text-muted-foreground leading-tight">
          {functionData.description}
        </p>
      </div>

      {/* Progress bar - menší */}
      <div className="w-full max-w-xs">
        <div className="bg-muted rounded-full h-1.5">
          <div 
            className="bg-blue-500 h-1.5 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
        <p className="text-xs text-muted-foreground mt-1 text-center">
          {Math.round(((currentStep + 1) / steps.length) * 100)}% dokončeno
        </p>
      </div>
    </div>
  );
};

interface QuickFunctionModalRefactoredProps {
  functionId: string;
  children: React.ReactNode;
  onContentGenerated?: () => void;
}

export const QuickFunctionModalRefactored: React.FC<QuickFunctionModalRefactoredProps> = ({
  functionId,
  children,
  onContentGenerated
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [generatedContent, setGeneratedContent] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [formData, setFormData] = useState<FormData>({});
  const [showResult, setShowResult] = useState(false);
  const navigate = useNavigate();

  // Get function from registry
  const functionData = getFunctionById(functionId);

  // Reset state when modal opens
  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) {
      setGeneratedContent('');
      setFormData({});
      setIsCopied(false);
      setShowResult(false);
      setLoadingStep(0);
    }
  };

  const handleInputChange = (fieldId: string, value: string | boolean | File | number) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedContent);
      setIsCopied(true);
      toast({
        title: "Zkopírováno!",
        description: "Obsah byl zkopírován do schránky",
      });
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Chyba",
        description: "Nepodařilo se zkopírovat obsah",
        variant: "destructive"
      });
    }
  };

  const saveToHistory = async (content: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session || !functionData) return;

      const { error } = await supabase
        .from('quick_function_history')
        .insert({
          user_id: session.user.id,
          function_type: functionData.id,
          function_title: functionData.title,
          input_data: formData,
          generated_content: content
        });

      if (error) {
        console.error('Error saving to history:', error);
        await logErrorToDatabase({
          level: 'warning',
          category: 'api_error',
          message: 'Failed to save quick function to history',
          context: 'QuickFunctionModalRefactored.saveToHistory',
          error_details: error
        });
      }
    } catch (error) {
      console.error('Error saving to history:', error);
      await logErrorToDatabase({
        level: 'error',
        category: 'system_error',
        message: 'Unexpected error saving quick function to history',
        context: 'QuickFunctionModalRefactored.saveToHistory.catch',
        error_details: error
      });
    }
  };

  const simulateLoadingSteps = () => {
    const totalSteps = 5;
    const stepDuration = 800;
    
    for (let i = 0; i < totalSteps; i++) {
      setTimeout(() => {
        setLoadingStep(i);
      }, i * stepDuration);
    }
  };

  const generateContent = async () => {
    if (!functionData) {
      toast({
        title: "Chyba",
        description: "Funkce nebyla nalezena",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsGenerating(true);
      setLoadingStep(0);
      simulateLoadingSteps();

      // Generate prompt using function's generatePrompt method
      const prompt = functionData.generatePrompt(formData);

      const response = await fetch('/api/openai/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt,
          max_tokens: 1500,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate content');
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content || data.content || 'Nepodařilo se vygenerovat obsah.';
      
      setGeneratedContent(content);
      setShowResult(true);
      
      // Save to history
      await saveToHistory(content);
      
      // Log activity
      await logQuickFunctionActivity(content);

      toast({
        title: "Hotovo!",
        description: `${functionData.title} byl úspěšně vygenerován`,
      });

      if (onContentGenerated) {
        onContentGenerated();
      }

    } catch (error) {
      console.error('Error generating content:', error);
      await logErrorToDatabase({
        level: 'error',
        category: 'api_error',
        message: 'Failed to generate content in quick function',
        context: 'QuickFunctionModalRefactored.generateContent',
        error_details: error,
        user_id: undefined // Will be filled by logErrorToDatabase if user is available
      });
      toast({
        title: "Chyba při generování",
        description: "Zkuste to prosím znovu za chvíli",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const logQuickFunctionActivity = async (content: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session || !functionData) return;

      const { error } = await supabase
        .from('user_activities')
        .insert({
          user_id: session.user.id,
          activity_type: 'quick_function_usage',
          title: `Použití rychlé funkce: ${functionData.title}`,
          description: `Uživatel vygeneroval obsah pomocí ${functionData.title}`,
          metadata: {
            function_type: functionData.id,
            function_title: functionData.title,
            input_data: formData,
            content_length: content.length,
            tier: functionData.tier,
            category: functionData.category
          }
        });

      if (error) {
        console.error('Error logging quick function activity:', error);
        await logErrorToDatabase({
          level: 'warning',
          category: 'api_error',
          message: 'Failed to log quick function activity',
          context: 'QuickFunctionModalRefactored.logQuickFunctionActivity',
          error_details: error
        });
      }
    } catch (error) {
      console.error('Error logging quick function activity:', error);
      await logErrorToDatabase({
        level: 'error',
        category: 'system_error',
        message: 'Unexpected error logging quick function activity',
        context: 'QuickFunctionModalRefactored.logQuickFunctionActivity.catch',
        error_details: error
      });
    }
  };

  const hasRequiredFields = (): boolean => {
    if (!functionData) return false;
    
    const requiredFields = functionData.formFields.filter(field => field.required);
    return requiredFields.every(field => {
      const value = formData[field.id];
      return value !== undefined && value !== '' && value !== false;
    });
  };

  const goToResults = () => {
    const params = new URLSearchParams({
      type: functionData?.id || '',
      content: generatedContent,
      inputData: JSON.stringify(formData)
    });
    
    navigate(`/quick-function-result?${params.toString()}`);
    setIsOpen(false);
  };

  if (!functionData) {
    return (
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          {children}
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Funkce nenalezena</DialogTitle>
            <DialogDescription>
              Požadovaná funkce nebyla nalezena v registru.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="w-[90vw] max-w-2xl h-[80vh] max-h-[700px] p-0 overflow-hidden flex flex-col bg-background dark:bg-background backdrop-blur-md border border-border shadow-2xl">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-muted/50 via-background to-muted/30 rounded-lg"></div>
        <DialogHeader className="relative z-10 p-6 pb-4 border-b border-border shrink-0">
          <DialogTitle className="flex items-center gap-2 text-foreground text-lg">
            {functionData.icon}
            {functionData.title}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm">
            {functionData.description}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-hidden relative z-10">
          {isGenerating ? (
            <div className="h-full flex items-center justify-center p-6">
              <AILoadingAnimation functionData={functionData} currentStep={loadingStep} />
            </div>
          ) : showResult ? (
            // Results view - kompaktní zobrazení výsledků
            <div className="h-full flex flex-col p-6 space-y-4">
              <div className="flex items-center justify-between shrink-0">
                <h3 className={`text-base font-semibold ${commonThemeClasses.headingPrimary}`}>
                  Vygenerovaný obsah
                </h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowResult(false)}
                  className="flex items-center gap-2 h-8"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Zpět
                </Button>
              </div>

              <Card className="flex-1 overflow-hidden bg-card border-border shadow-lg backdrop-blur-sm">
                <CardContent className="p-4 h-full flex flex-col">
                  <div className="text-muted-foreground text-xs mb-3 shrink-0">
                    Výsledek pro: {functionData.title}
                  </div>
                  <div className="flex-1 overflow-y-auto bg-background p-3 rounded-lg border border-border shadow-inner">
                    <div className="whitespace-pre-wrap text-foreground leading-relaxed text-sm">
                      {generatedContent}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-2 shrink-0">
                <Button onClick={copyToClipboard} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white shadow-lg h-9 text-sm">
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 mr-2" />
                      Zkopírováno!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 mr-2" />
                      Kopírovat
                    </>
                  )}
                </Button>
                
                <Button variant="outline" onClick={goToResults} className="flex-1 shadow-lg h-9 text-sm">
                  <ArrowRight className="h-3.5 w-3.5 mr-2" />
                  Detaily
                </Button>
              </div>
            </div>
          ) : (
            // Form view - kompaktní formulář
            <div className="h-full overflow-y-auto p-6 space-y-4">
              {/* Function Info - kompaktnější */}
              <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800 shadow-md backdrop-blur-sm">
                <CardContent className="p-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-lg shrink-0">
                      {functionData.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-blue-900 dark:text-blue-100 text-sm truncate">
                          {functionData.title}
                        </h3>
                        <span className="text-xs px-1.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 font-medium border border-blue-200 dark:border-blue-700 shrink-0">
                          {functionData.badge}
                        </span>
                      </div>
                      <p className="text-xs text-blue-800 dark:text-blue-200 leading-tight">
                        {functionData.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Dynamic Form Fields - kompaktnější */}
              <Card className="bg-card border-border shadow-md backdrop-blur-sm">
                <CardContent className="p-4">
                  <h3 className="text-base font-semibold text-foreground mb-3">
                    Vyplňte údaje
                  </h3>
                  
                  <div className="space-y-3">
                    {functionData.formFields.map((field) => (
                      <FormFieldRenderer
                        key={field.id}
                        field={field}
                        value={formData[field.id] || ''}
                        onChange={handleInputChange}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Generate Button - fixní pozice */}
              <div className="pt-3 border-t border-border">
                <Button 
                  onClick={generateContent}
                  disabled={!hasRequiredFields()}
                  className="w-full shadow-lg bg-blue-600 hover:bg-blue-700 text-white h-10"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generuji...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Vygenerovat
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}; 