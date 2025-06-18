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

import { commonThemeClasses, themeColors } from '@/lib/theme-colors';

// Import registry and components
import { getFunctionById } from './quick-functions/registry';
import { FormFieldRenderer } from './quick-functions/components/FormFieldRenderer';
import { QuickFunction, FormData } from './quick-functions/types';

// Professional loading animation component
const AILoadingAnimation: React.FC<{ functionData: QuickFunction; currentStep: number }> = ({ functionData, currentStep }) => {
  const steps = [
    { icon: Brain, text: "Analyzuji váš požadavek...", color: "text-blue-500" },
    { icon: Sparkles, text: "Aplikuji AI algoritmy...", color: "text-purple-500" },
    { icon: MessageSquare, text: "Generuji obsah...", color: "text-green-500" },
    { icon: Edit3, text: "Optimalizuji výsledek...", color: "text-orange-500" },
    { icon: Eye, text: "Finalizuji a kontroluji...", color: "text-cyan-500" }
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-8 p-8">
      {/* Main loading animation */}
      <div className="relative">
        <div className="w-24 h-24 border-4 border-gray-200 rounded-full"></div>
        <div className="absolute top-0 left-0 w-24 h-24 border-4 border-blue-500 rounded-full animate-spin border-t-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Zap className="w-8 h-8 text-blue-500 animate-pulse" />
        </div>
      </div>

      {/* Progress steps */}
      <div className="space-y-4 w-full max-w-sm">
        {steps.map((step, index) => {
          const IconComponent = step.icon;
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          
          return (
            <div 
              key={index}
              className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-500 ${
                isActive 
                  ? 'bg-blue-50 border border-blue-200 scale-105' 
                  : isCompleted 
                    ? 'bg-green-50 border border-green-200 opacity-60'
                    : 'bg-gray-50 border border-gray-200 opacity-40'
              }`}
            >
              <div className={`p-2 rounded-full ${
                isActive 
                  ? 'bg-blue-100' 
                  : isCompleted 
                    ? 'bg-green-100' 
                    : 'bg-gray-100'
              }`}>
                <IconComponent className={`w-4 h-4 ${
                  isActive 
                    ? step.color 
                    : isCompleted 
                      ? 'text-green-600' 
                      : 'text-gray-400'
                } ${isActive ? 'animate-pulse' : ''}`} />
              </div>
              <span className={`text-sm font-medium ${
                isActive 
                  ? 'text-blue-900' 
                  : isCompleted 
                    ? 'text-green-700' 
                    : 'text-gray-500'
              }`}>
                {step.text}
              </span>
              {isCompleted && (
                <Check className="w-4 h-4 text-green-600 ml-auto" />
              )}
            </div>
          );
        })}
      </div>

      {/* Function-specific message */}
      <div className="text-center space-y-2">
        <p className="text-lg font-semibold text-gray-800">
          Generuji: {functionData.title}
        </p>
        <p className="text-sm text-gray-600">
          {functionData.description}
        </p>
        <p className="text-xs text-gray-500 mt-2">
          Využíváme nejmodernější AI modely pro optimální výsledky
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-sm">
        <div className="bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-500 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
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
      }
    } catch (error) {
      console.error('Error saving to history:', error);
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
      }
    } catch (error) {
      console.error('Error logging quick function activity:', error);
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
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-200 dark:bg-gray-300 backdrop-blur-md border-4 border-gray-400 dark:border-gray-900 shadow-2xl dark:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.9)] ring-2 ring-gray-400 dark:ring-gray-600">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 dark:from-gray-200 dark:via-gray-300 dark:to-gray-400 rounded-lg"></div>
        <div className="absolute inset-0 -z-20 bg-gray-200 dark:bg-gray-300 rounded-lg"></div>
        <DialogHeader className="relative z-10">
          <DialogTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-900">
            {functionData.icon}
            {functionData.title}
          </DialogTitle>
          <DialogDescription className="text-gray-600 dark:text-gray-700">
            {functionData.description}
          </DialogDescription>
        </DialogHeader>

        {isGenerating ? (
          <div className="relative z-10">
            <AILoadingAnimation functionData={functionData} currentStep={loadingStep} />
          </div>
        ) : showResult ? (
          // Results view
          <div className="space-y-6 relative z-10">
            <div className="flex items-center justify-between">
              <h3 className={`text-lg font-semibold ${commonThemeClasses.headingPrimary}`}>
                Vygenerovaný obsah
              </h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowResult(false)}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Zpět na úpravu
              </Button>
            </div>

            <Card className="bg-gray-100 dark:bg-gray-200 border-gray-400 dark:border-gray-600 shadow-lg dark:shadow-xl backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="text-gray-700 dark:text-gray-800 text-sm">
                    Výsledek pro: {functionData.title}
                  </div>
                  <div className="whitespace-pre-wrap text-gray-900 dark:text-gray-900 leading-relaxed bg-white dark:bg-white p-4 rounded-lg border border-gray-400 dark:border-gray-500 shadow-inner">
                    {generatedContent}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button onClick={copyToClipboard} className="flex-1 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white shadow-lg">
                {isCopied ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Zkopírováno!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-2" />
                    Kopírovat
                  </>
                )}
              </Button>
              
              <Button variant="outline" onClick={goToResults} className="flex-1 border-gray-500 dark:border-gray-600 text-gray-700 dark:text-gray-800 hover:bg-gray-50 dark:hover:bg-gray-100 bg-gray-50 dark:bg-gray-100 shadow-lg">
                <ArrowRight className="h-4 w-4 mr-2" />
                Zobrazit detaily
              </Button>
            </div>
          </div>
        ) : (
          // Form view
          <div className="space-y-6 relative z-10">
            {/* Function Info */}
            <Card className="bg-blue-100 dark:bg-blue-200 border-blue-400 dark:border-blue-500 shadow-md dark:shadow-lg backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-300 dark:bg-blue-300 text-blue-800 dark:text-blue-900 rounded-lg">
                    {functionData.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-blue-900 dark:text-blue-900">
                        {functionData.title}
                      </h3>
                      <span className="text-xs px-2 py-1 rounded-full bg-blue-300 dark:bg-blue-300 text-blue-900 dark:text-blue-900 font-medium border border-blue-400 dark:border-blue-500">
                        {functionData.badge}
                      </span>
                    </div>
                    <p className="text-sm text-blue-800 dark:text-blue-900 mt-1">
                      {functionData.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dynamic Form Fields */}
            <Card className="bg-gray-100 dark:bg-gray-200 border-gray-400 dark:border-gray-600 shadow-md dark:shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-900">
                    Vyplňte údaje
                  </h3>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {functionData.formFields.map((field) => (
                      <FormFieldRenderer
                        key={field.id}
                        field={field}
                        value={formData[field.id] || ''}
                        onChange={handleInputChange}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Generate Button */}
            <div className="flex justify-end pt-4 border-t border-gray-400 dark:border-gray-600">
              <Button 
                onClick={generateContent}
                disabled={!hasRequiredFields()}
                className="min-w-[150px] shadow-lg dark:shadow-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white border border-blue-500 dark:border-blue-500"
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
      </DialogContent>
    </Dialog>
  );
}; 