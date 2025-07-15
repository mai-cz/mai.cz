import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Loader2, Copy, Check, Brain, Sparkles, MessageSquare, Eye, Zap, Edit3, 
  X, Database, File, LinkIcon, Type, Plus, FileText, Image, FileSpreadsheet,
  Upload, ArrowLeft, ArrowRight, Lightbulb, Calendar, Target, Trash2,
  Play
} from 'lucide-react';
import { toast } from './ui/use-toast';
import { supabase } from '../lib/supabase';
import { useErrorHandler } from '@/hooks/useErrorHandler';
import { commonThemeClasses, themeColors, modalClasses, getStatusIconClass } from '@/lib/theme-colors';

// Professional loading animation component
const AILoadingAnimation: React.FC<{ type: string; currentStep: number }> = ({ type, currentStep }) => {
  const steps = [
    { icon: Brain, text: "Analyzuji váš požadavek...", color: "text-blue-500" },
    { icon: Sparkles, text: "Aplikuji AI algoritmy...", color: "text-purple-500" },
    { icon: MessageSquare, text: "Generuji obsah...", color: "text-green-500" },
    { icon: Edit3, text: "Optimalizuji výsledek...", color: "text-orange-500" },
    { icon: Eye, text: "Finalizuji a kontroluji...", color: "text-cyan-500" }
  ];

  return (
    <div className={modalClasses.loadingContainer}>
      {/* Main loading animation */}
      <div className="relative">
        <div className="w-20 h-20 border-4 border-border rounded-full"></div>
        <div className="absolute top-0 left-0 w-20 h-20 border-4 border-primary rounded-full animate-spin border-t-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Zap className={`w-6 h-6 ${modalClasses.loadingSpinner} animate-pulse`} />
        </div>
      </div>

      {/* Progress steps */}
      <div className="space-y-3 w-full max-w-sm">
        {steps.map((step, index) => {
          const IconComponent = step.icon;
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          
          return (
            <div 
              key={index}
              className={`flex items-center space-x-3 p-2 rounded-lg transition-all duration-500 ${
                isActive 
                  ? `${modalClasses.statusInfo} scale-105` 
                  : isCompleted 
                    ? `${modalClasses.statusSuccess} opacity-60`
                    : `${modalClasses.section} opacity-40`
              }`}
            >
              <div className={`p-1.5 rounded-full ${
                isActive 
                  ? 'bg-blue-100 dark:bg-blue-900/30' 
                  : isCompleted 
                    ? 'bg-green-100 dark:bg-green-900/30' 
                    : 'bg-muted'
              }`}>
                <IconComponent className={`w-3 h-3 ${
                  isActive 
                    ? getStatusIconClass('info') 
                    : isCompleted 
                      ? getStatusIconClass('success') 
                      : modalClasses.contentMuted
                } ${isActive ? 'animate-pulse' : ''}`} />
              </div>
              <span className={`text-xs font-medium ${
                isActive 
                  ? modalClasses.contentText 
                  : isCompleted 
                    ? 'text-green-700 dark:text-green-300' 
                    : modalClasses.contentMuted
              }`}>
                {step.text}
              </span>
              {isCompleted && (
                <Check className="w-3 h-3 text-green-600 dark:text-green-400 ml-auto" />
              )}
            </div>
          );
        })}
      </div>

      {/* Type-specific message */}
      <div className="text-center space-y-2">
        <p className={`text-sm font-semibold ${modalClasses.contentText}`}>
          {type === 'email' && 'Připravuji profesionální emailovou odpověď'}
          {type === 'linkedin-post' && 'Vytvářím poutavý LinkedIn příspěvek'}
          {type === 'sms-message' && 'Sestavuji stručnou SMS zprávu'}
          {type === 'newsletter' && 'Designuji kreatativní newsletter'}
          {type === 'ad-image-generator' && 'Generuji reklamní obrázek pomocí AI'}
          {!['email', 'linkedin-post', 'sms-message', 'newsletter', 'ad-image-generator'].includes(type) && 'Generuji váš obsah pomocí AI'}
        </p>
        <p className={`text-xs ${modalClasses.contentMuted}`}>
          Využíváme nejmodernější AI modely pro optimální výsledky
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-sm">
        <div className={modalClasses.loadingProgressBg}>
          <div 
            className={modalClasses.loadingProgress}
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
        <p className={`text-xs ${modalClasses.contentMuted} mt-1 text-center`}>
          {Math.round(((currentStep + 1) / steps.length) * 100)}% dokončeno
        </p>
      </div>
    </div>
  );
};

interface QuickFunctionSlidePanelProps {
  type: 'facebook' | 'instagram' | 'twitter' | 'youtube' | 'tiktok' | 'blog' | 'product' | 'ads' | 'content-ideas' | 'email' | 'linkedin-post' | 'sms-message' | 'newsletter' | 'ad-image-generator' | 'video-transcription' | 'audio-transcription' | 'language-translation' | 'presentation-maker' | 'logo-generator' | 'audit-eshop' | 'analyza-produktu' | 'ai-chatbot' | 'eshop-newsletter' | 'faq-generator' | 'product-reviews-response' | 'return-exchange-email' | 'cross-sell-recommendations' | 'bazos-sbazar-ad' | 'facebook-marketplace' | 'pricing-negotiation' | 'photo-description-guide' | 'buyer-inquiry-responses' | 'facebook-instagram-ads' | 'google-ads-copy' | 'email-marketing-campaign' | 'influencer-outreach' | 'brand-messaging' | 'vehicle-listing' | 'technical-description' | 'pricing-estimation' | 'buyer-inquiry' | 'service-communication' | 'project-proposal' | 'freelancer-communication' | 'time-estimation' | 'invoicing' | 'portfolio-presentation' | 'business-plany' | 'investor-pitche' | 'financni-analyzy' | 'marketing-strategie' | 'team-komunikace' | 'text-summary' | 'essay-paper' | 'presentation' | 'study-plan' | 'property-listing' | 'property-presentation' | 'client-communication' | 'market-analysis' | 'email-follow-up';
  title: string;
  description: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  onContentGenerated?: () => void;
  preFilledData?: FormData;
}

interface FormData {
  [key: string]: string | boolean | File;
}

interface UserFile {
  id: string;
  name: string;
  path: string;
  size: number;
  type: string;
  created_at: string;
}

interface UserUrl {
  id: string;
  url: string;
  title?: string;
  created_at: string;
}

interface UserText {
  id: string;
  title?: string;
  content: string;
  created_at: string;
}

export const QuickFunctionSlidePanel: React.FC<QuickFunctionSlidePanelProps> = ({
  type,
  title,
  description,
  icon,
  isOpen,
  onClose,
  onContentGenerated,
  preFilledData
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({});
  const [selectedData, setSelectedData] = useState<string[]>([]);
  const [userFiles, setUserFiles] = useState<UserFile[]>([]);
  const [userUrls, setUserUrls] = useState<UserUrl[]>([]);
  const [userTexts, setUserTexts] = useState<UserText[]>([]);
  const [showDataSelector, setShowDataSelector] = useState(false);
  const navigate = useNavigate();
  const errorHandler = useErrorHandler();

  // Load user data when panel opens
  useEffect(() => {
    if (isOpen) {
      loadUserData();
      // Pre-fill form data if provided, otherwise clear form
      setFormData(preFilledData || {});
      setSelectedData([]);
      setLoadingStep(0);
    }
  }, [isOpen, preFilledData]);

  const loadUserData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Load files
      const { data: files } = await supabase.storage
        .from('user-files')
        .list(user.id, { limit: 100 });
      
      if (files) {
        const formattedFiles: UserFile[] = files.map(file => ({
          id: file.id || '',
          name: file.name.split('_').slice(1).join('_') || file.name,
          path: `${user.id}/${file.name}`,
          size: file.metadata?.size || 0,
          type: file.metadata?.mimetype || '',
          created_at: file.created_at || '',
        }));
        setUserFiles(formattedFiles);
      }

      // Load URLs
      const { data: urls } = await supabase
        .from('user_urls')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);
      
      if (urls) setUserUrls(urls);

      // Load texts
      const { data: texts } = await supabase
        .from('user_texts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);
      
      if (texts) setUserTexts(texts);

    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleInputChange = (field: string, value: string | boolean | File) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const saveToHistory = async (content: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { error } = await supabase
        .from('quick_function_history')
        .insert({
          user_id: session.user.id,
          function_type: type,
          function_title: title,
          input_data: { ...formData, selectedData },
          generated_content: content
        });

      if (error) {
        console.error('Error saving to history:', error);
      } else {
        // Log activity for quick function usage
        await logQuickFunctionActivity(content);
      }
    } catch (error) {
      console.error('Error saving to history:', error);
    }
  };

  const logQuickFunctionActivity = async (content: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const contentPreview = content.substring(0, 100) + (content.length > 100 ? '...' : '');
      
      const { error } = await supabase
        .from('user_activities')
        .insert({
          user_id: session.user.id,
          activity_type: 'quick_function',
          title: `Vygenerován obsah: ${title}`,
          description: `Využita rychlá funkce pro ${type}. Náhled: ${contentPreview}`,
          metadata: {
            function_type: type,
            function_title: title,
            input_data: formData,
            content_length: content.length
          }
        });

      if (error) {
        console.error('Error logging quick function activity:', error);
      }
    } catch (error) {
      console.error('Error logging quick function activity:', error);
    }
  };

  const simulateLoadingSteps = () => {
    const steps = [0, 1, 2, 3, 4];
    const stepDuration = 800;
    
    steps.forEach((step, index) => {
      setTimeout(() => {
        setLoadingStep(step);
      }, index * stepDuration);
    });
  };

  const generateContent = async () => {
    setIsGenerating(true);
    setLoadingStep(0);

    simulateLoadingSteps();

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        throw new Error('Uživatel není přihlášen');
      }

      // Prepare context from selected data
      let dataContext = '';
      if (selectedData.length > 0) {
        dataContext = `\n\nKontext z vybraných dat uživatele:\n${selectedData.join('\n')}`;
      }

      // Add data context to form data
      const enhancedFormData = {
        ...formData,
        dataContext
      };

      const response = await fetch(`https://rfqtmyzhzfibmtxuzgpl.supabase.co/functions/v1/quick-function-${type}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify(enhancedFormData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }

      const result = await response.json();
      
      if (result.success && result.content) {
        setTimeout(() => {
          saveToHistory(result.content);
          
          if (onContentGenerated) {
            onContentGenerated();
          }
          
          onClose();
          
          const resultId = Date.now().toString();
          const params = new URLSearchParams({
            content: result.content,
            title: title,
            type: type,
            id: resultId
          });
          
          navigate(`/quick-function-result/${resultId}?${params.toString()}`);
          
          toast({
            title: "Úspěch! 🎉",
            description: "Obsah byl vygenerován a přesměrování na stránku s výsledkem",
          });
        }, 4000);
      } else {
        throw new Error(result.error || 'Nepodařilo se vygenerovat obsah');
      }
    } catch (error) {
      errorHandler.handleError(error, { 
        context: 'generate_content',
        customTitle: 'Chyba při generování obsahu'
      });
    } finally {
      setTimeout(() => {
        setIsGenerating(false);
      }, 4200);
    }
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) return <Image className="h-4 w-4" />;
    if (fileType.includes('pdf')) return <FileText className="h-4 w-4" />;
    if (fileType.includes('sheet') || fileType.includes('excel')) return <FileSpreadsheet className="h-4 w-4" />;
    return <File className="h-4 w-4" />;
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const toggleDataSelection = (dataType: string, id: string, content: string) => {
    const dataKey = `${dataType}:${id}`;
    setSelectedData(prev => {
      const isSelected = prev.some(item => item.startsWith(dataKey));
      if (isSelected) {
        return prev.filter(item => !item.startsWith(dataKey));
      } else {
        const dataEntry = `${dataKey}:${content.substring(0, 200)}...`;
        return [...prev, dataEntry];
      }
    });
  };

  const renderFormFields = () => {
    switch (type) {
      case 'email':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="original_email" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Původní email <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="original_email"
                placeholder="Vložte text emailu, na který chcete odpovědět..."
                value={formData.original_email as string || ''}
                onChange={(e) => handleInputChange('original_email', e.target.value)}
                rows={4}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="response_tone" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Ton odpovědi</Label>
              <Select value={formData.response_tone as string || ''} onValueChange={(value) => handleInputChange('response_tone', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte ton" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Profesionální</SelectItem>
                  <SelectItem value="friendly">Přátelský</SelectItem>
                  <SelectItem value="formal">Formální</SelectItem>
                  <SelectItem value="brief">Stručný</SelectItem>
                  <SelectItem value="detailed">Detailní</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="key_points" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Klíčové body k zmínění</Label>
              <Textarea
                id="key_points"
                placeholder="Např. termín dodávky, cena, další kroky..."
                value={formData.key_points as string || ''}
                onChange={(e) => handleInputChange('key_points', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
          </div>
        );

      case 'linkedin-post':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Téma příspěvku <span className="text-red-500">*</span>
              </Label>
              <Input
                id="topic"
                placeholder="Např. leadership, technologie, osobní brand..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="post_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Typ příspěvku</Label>
              <Select value={formData.post_type as string || ''} onValueChange={(value) => handleInputChange('post_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="insight">Osobní náhled</SelectItem>
                  <SelectItem value="tip">Praktický tip</SelectItem>
                  <SelectItem value="story">Příběh/zkušenost</SelectItem>
                  <SelectItem value="question">Otázka pro engagement</SelectItem>
                  <SelectItem value="announcement">Oznámení</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. podnikatelé, HR manažeři, developeři..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                className="mt-2"
              />
            </div>
            <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
              <Switch
                id="include_hashtags"
                checked={formData.include_hashtags as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
              />
              <Label htmlFor="include_hashtags" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Přidat relevantní hashtags
              </Label>
            </div>
          </div>
        );

      case 'facebook':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Téma příspěvku <span className="text-red-500">*</span>
              </Label>
              <Input
                id="topic"
                placeholder="Např. nový produkt, událost, tip..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="tone" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Ton komunikace</Label>
              <Select value={formData.tone as string || ''} onValueChange={(value) => handleInputChange('tone', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte ton" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="friendly">Přátelský</SelectItem>
                  <SelectItem value="professional">Profesionální</SelectItem>
                  <SelectItem value="casual">Neformální</SelectItem>
                  <SelectItem value="humorous">Humorný</SelectItem>
                  <SelectItem value="inspirational">Inspirativní</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. mladí lidé, rodiče, profesionálové..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                className="mt-2"
              />
            </div>
            <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
              <Switch
                id="include_hashtags"
                checked={formData.include_hashtags as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
              />
              <Label htmlFor="include_hashtags" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Zahrnout hashtags
              </Label>
            </div>
          </div>
        );

      case 'instagram':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Téma postu <span className="text-red-500">*</span>
              </Label>
              <Input
                id="topic"
                placeholder="Např. lifestyle, móda, jídlo, cestování..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="style" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Styl</Label>
              <Select value={formData.style as string || ''} onValueChange={(value) => handleInputChange('style', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte styl" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="aesthetic">Estetický</SelectItem>
                  <SelectItem value="minimal">Minimalistický</SelectItem>
                  <SelectItem value="vibrant">Živý a barevný</SelectItem>
                  <SelectItem value="storytelling">Storytelling</SelectItem>
                  <SelectItem value="motivational">Motivační</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. mladá generace 18-35, ženy 25-40..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                className="mt-2"
              />
            </div>
            <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
              <Switch
                id="include_hashtags"
                checked={formData.include_hashtags as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
              />
              <Label htmlFor="include_hashtags" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Zahrnout populární hashtags
              </Label>
            </div>
          </div>
        );

      case 'sms-message':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="message_purpose" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Účel zprávy <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.message_purpose as string || ''} onValueChange={(value) => handleInputChange('message_purpose', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte účel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="appointment">Domluva schůzky</SelectItem>
                  <SelectItem value="reminder">Připomínka</SelectItem>
                  <SelectItem value="confirmation">Potvrzení</SelectItem>
                  <SelectItem value="follow_up">Follow-up</SelectItem>
                  <SelectItem value="invitation">Pozvánka</SelectItem>
                  <SelectItem value="update">Aktualizace</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="context" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Kontext/detaily</Label>
              <Textarea
                id="context"
                placeholder="Např. termín, místo, důležité informace..."
                value={formData.context as string || ''}
                onChange={(e) => handleInputChange('context', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="tone" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Ton zprávy</Label>
              <Select value={formData.tone as string || ''} onValueChange={(value) => handleInputChange('tone', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte ton" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="casual">Neformální</SelectItem>
                  <SelectItem value="professional">Profesionální</SelectItem>
                  <SelectItem value="friendly">Přátelský</SelectItem>
                  <SelectItem value="urgent">Naléhavý</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'newsletter':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Hlavní téma newsletteru <span className="text-red-500">*</span>
              </Label>
              <Input
                id="topic"
                placeholder="Např. měsíční update, produktové novinky..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="key_content" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Klíčový obsah</Label>
              <Textarea
                id="key_content"
                placeholder="Hlavní body, které chcete zahrnout..."
                value={formData.key_content as string || ''}
                onChange={(e) => handleInputChange('key_content', e.target.value)}
                rows={4}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="audience_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Typ publika</Label>
              <Select value={formData.audience_type as string || ''} onValueChange={(value) => handleInputChange('audience_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="customers">Zákazníci</SelectItem>
                  <SelectItem value="subscribers">Subscribers</SelectItem>
                  <SelectItem value="employees">Zaměstnanci</SelectItem>
                  <SelectItem value="partners">Partneři</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="call_to_action" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Call-to-action</Label>
              <Input
                id="call_to_action"
                placeholder="Např. navštivte web, koupit produkt, registrovat se..."
                value={formData.call_to_action as string || ''}
                onChange={(e) => handleInputChange('call_to_action', e.target.value)}
                className="mt-2"
              />
            </div>
            <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
              <Switch
                id="include_personalization"
                checked={formData.include_personalization as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_personalization', checked)}
              />
              <Label htmlFor="include_personalization" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Personalizované oslovení
              </Label>
            </div>
          </div>
        );

      case 'product':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="product_name" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Název produktu <span className="text-red-500">*</span>
              </Label>
              <Input
                id="product_name"
                placeholder="Např. iPhone 15 Pro, Nike Air Max..."
                value={formData.product_name as string || ''}
                onChange={(e) => handleInputChange('product_name', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="product_features" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Klíčové vlastnosti</Label>
              <Textarea
                id="product_features"
                placeholder="Hlavní vlastnosti a benefity produktu..."
                value={formData.product_features as string || ''}
                onChange={(e) => handleInputChange('product_features', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. mladí profesionálové, rodiče, sportovci..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                className="mt-2"
              />
            </div>
            <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
              <Switch
                id="include_seo"
                checked={formData.include_seo as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_seo', checked)}
              />
              <Label htmlFor="include_seo" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                SEO optimalizace
              </Label>
            </div>
          </div>
        );

      case 'ads':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="campaign_goal" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Cíl kampaně <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.campaign_goal as string || ''} onValueChange={(value) => handleInputChange('campaign_goal', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte cíl" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="awareness">Povědomí o značce</SelectItem>
                  <SelectItem value="traffic">Návštěvnost</SelectItem>
                  <SelectItem value="leads">Generování leadů</SelectItem>
                  <SelectItem value="sales">Prodeje</SelectItem>
                  <SelectItem value="app_install">Instalace aplikace</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="product_service" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Produkt/služba</Label>
              <Input
                id="product_service"
                placeholder="Co inzerujete..."
                value={formData.product_service as string || ''}
                onChange={(e) => handleInputChange('product_service', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Demografie, zájmy, chování..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="ad_platform" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Platforma</Label>
              <Select value={formData.ad_platform as string || ''} onValueChange={(value) => handleInputChange('ad_platform', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte platformu" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="google">Google Ads</SelectItem>
                  <SelectItem value="facebook">Facebook Ads</SelectItem>
                  <SelectItem value="instagram">Instagram Ads</SelectItem>
                  <SelectItem value="linkedin">LinkedIn Ads</SelectItem>
                  <SelectItem value="universal">Univerzální</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'blog':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Téma článku <span className="text-red-500">*</span>
              </Label>
              <Input
                id="topic"
                placeholder="Např. AI v marketingu, tipy pro produktivitu..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="keywords" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Klíčová slova</Label>
              <Input
                id="keywords"
                placeholder="Klíčová slova oddělená čárkami..."
                value={formData.keywords as string || ''}
                onChange={(e) => handleInputChange('keywords', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="article_length" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Délka článku</Label>
              <Select value={formData.article_length as string || ''} onValueChange={(value) => handleInputChange('article_length', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte délku" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">Krátký (500-800 slov)</SelectItem>
                  <SelectItem value="medium">Střední (800-1500 slov)</SelectItem>
                  <SelectItem value="long">Dlouhý (1500+ slov)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Pro koho článek píšete..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                className="mt-2"
              />
            </div>
            <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
              <Switch
                id="include_seo"
                checked={formData.include_seo as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_seo', checked)}
              />
              <Label htmlFor="include_seo" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                SEO optimalizace
              </Label>
            </div>
          </div>
        );

      case 'youtube':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="video_topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Téma videa <span className="text-red-500">*</span>
              </Label>
              <Input
                id="video_topic"
                placeholder="Např. tutorial, recenze, vlog..."
                value={formData.video_topic as string || ''}
                onChange={(e) => handleInputChange('video_topic', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="video_length" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Délka videa</Label>
              <Select value={formData.video_length as string || ''} onValueChange={(value) => handleInputChange('video_length', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte délku" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">Krátké (pod 5 minut)</SelectItem>
                  <SelectItem value="medium">Střední (5-15 minut)</SelectItem>
                  <SelectItem value="long">Dlouhé (15+ minut)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Věková skupina, zájmy..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="key_points" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hlavní body</Label>
              <Textarea
                id="key_points"
                placeholder="Klíčové body, které chcete ve videu pokrýt..."
                value={formData.key_points as string || ''}
                onChange={(e) => handleInputChange('key_points', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
              <Switch
                id="include_hooks"
                checked={formData.include_hooks as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_hooks', checked)}
              />
              <Label htmlFor="include_hooks" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Poutavé hooky a CTA
              </Label>
            </div>
          </div>
        );

      case 'tiktok':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="video_concept" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Koncept videa <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.video_concept as string || ''} onValueChange={(value) => handleInputChange('video_concept', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte koncept" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dance">Tanec</SelectItem>
                  <SelectItem value="comedy">Komedie</SelectItem>
                  <SelectItem value="tutorial">Tutorial</SelectItem>
                  <SelectItem value="transition">Přechod</SelectItem>
                  <SelectItem value="storytelling">Příběh</SelectItem>
                  <SelectItem value="trending">Aktuální trend</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="niche" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Niche/téma</Label>
              <Input
                id="niche"
                placeholder="Např. fitness, móda, tech, vaření..."
                value={formData.niche as string || ''}
                onChange={(e) => handleInputChange('niche', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Gen Z, mileniálové, teenageři..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="mood" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Nálada videa</Label>
              <Select value={formData.mood as string || ''} onValueChange={(value) => handleInputChange('mood', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte náladu" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="energetic">Energické</SelectItem>
                  <SelectItem value="chill">Klidné</SelectItem>
                  <SelectItem value="funny">Vtipné</SelectItem>
                  <SelectItem value="inspiring">Inspirativní</SelectItem>
                  <SelectItem value="trendy">Trendy</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
              <Switch
                id="include_hashtags"
                checked={formData.include_hashtags as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
              />
              <Label htmlFor="include_hashtags" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Trendy hashtags
              </Label>
            </div>
          </div>
        );

      case 'content-ideas':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="industry" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Odvětví/obor <span className="text-red-500">*</span>
              </Label>
              <Input
                id="industry"
                placeholder="Např. technologie, zdraví, finance..."
                value={formData.industry as string || ''}
                onChange={(e) => handleInputChange('industry', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="content_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Typ obsahu</Label>
              <Select value={formData.content_type as string || ''} onValueChange={(value) => handleInputChange('content_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="social_media">Sociální sítě</SelectItem>
                  <SelectItem value="blog">Blog články</SelectItem>
                  <SelectItem value="video">Video obsah</SelectItem>
                  <SelectItem value="email">Email marketing</SelectItem>
                  <SelectItem value="mixed">Smíšený obsah</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Demografické údaje, zájmy..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="goals" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cíle obsahu</Label>
              <Textarea
                id="goals"
                placeholder="Co chcete dosáhnout? Engagement, prodeje, povědomí..."
                value={formData.goals as string || ''}
                onChange={(e) => handleInputChange('goals', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="ideas_count" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Počet nápadů</Label>
              <Select value={formData.ideas_count as string || ''} onValueChange={(value) => handleInputChange('ideas_count', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Kolik nápadů?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10 nápadů</SelectItem>
                  <SelectItem value="20">20 nápadů</SelectItem>
                  <SelectItem value="30">30 nápadů (měsíc)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'ad-image-generator':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="product_name" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Produkt/Služba <span className="text-red-500">*</span>
              </Label>
              <Input
                id="product_name"
                placeholder="Např. online kurz, aplikace, služby..."
                value={formData.product_name as string || ''}
                onChange={(e) => handleInputChange('product_name', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="style" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Styl obrázku</Label>
              <Select value={formData.style as string || ''} onValueChange={(value) => handleInputChange('style', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte styl" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="moderní a přitažlivý">Moderní a přitažlivý</SelectItem>
                  <SelectItem value="profesionální">Profesionální</SelectItem>
                  <SelectItem value="minimalistický">Minimalistický</SelectItem>
                  <SelectItem value="kreativní a barevný">Kreativní a barevný</SelectItem>
                  <SelectItem value="elegantní">Elegantní</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Věk, zájmy, demografika..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="image_format" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Formát obrázku</Label>
              <Select value={formData.image_format as string || ''} onValueChange={(value) => handleInputChange('image_format', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte formát" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="landscape">Landscape (1344x768)</SelectItem>
                  <SelectItem value="square">Square (1024x1024)</SelectItem>
                  <SelectItem value="portrait">Portrait (768x1344)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="primary_color" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hlavní barva</Label>
              <Input
                id="primary_color"
                placeholder="Např. modrá, červená, #FF5733..."
                value={formData.primary_color as string || ''}
                onChange={(e) => handleInputChange('primary_color', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="call_to_action" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Call-to-action text</Label>
              <Input
                id="call_to_action"
                placeholder="Např. Koupit nyní, Zjistit více..."
                value={formData.call_to_action as string || ''}
                onChange={(e) => handleInputChange('call_to_action', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="primary_message" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hlavní zpráva</Label>
              <Textarea
                id="primary_message"
                placeholder="Hlavní text, který má být na obrázku..."
                value={formData.primary_message as string || ''}
                onChange={(e) => handleInputChange('primary_message', e.target.value)}
                rows={2}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="color_scheme" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Barevné schéma</Label>
              <Select value={formData.color_scheme as string || ''} onValueChange={(value) => handleInputChange('color_scheme', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Preferované barvy" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="blue_white">Modrá & bílá</SelectItem>
                  <SelectItem value="red_black">Červená & černá</SelectItem>
                  <SelectItem value="green_white">Zelená & bílá</SelectItem>
                  <SelectItem value="purple_gold">Fialová & zlatá</SelectItem>
                  <SelectItem value="brand_colors">Barvy mé značky</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'video-transcription':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="video_url" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                URL videa <span className="text-red-500">*</span>
              </Label>
              <Input
                id="video_url"
                placeholder="https://youtube.com/watch?v=... nebo https://vimeo.com/..."
                value={formData.video_url as string || ''}
                onChange={(e) => handleInputChange('video_url', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="language" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Jazyk videa</Label>
              <Select value={formData.language as string || ''} onValueChange={(value) => handleInputChange('language', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Jazyk mluvené řeči" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cs">Čeština</SelectItem>
                  <SelectItem value="en">Angličtina</SelectItem>
                  <SelectItem value="de">Němčina</SelectItem>
                  <SelectItem value="fr">Francouzština</SelectItem>
                  <SelectItem value="auto">Automatická detekce</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="include_timestamps"
                  checked={formData.include_timestamps as boolean || false}
                  onChange={(e) => handleInputChange('include_timestamps', e.target.checked)}
                  className="rounded"
                />
                <Label htmlFor="include_timestamps">Zahrnout časové značky</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="speaker_labels"
                  checked={formData.speaker_labels as boolean || false}
                  onChange={(e) => handleInputChange('speaker_labels', e.target.checked)}
                  className="rounded"
                />
                <Label htmlFor="speaker_labels">Rozlišovat řečníky</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="generate_summary"
                  checked={formData.generate_summary as boolean || false}
                  onChange={(e) => handleInputChange('generate_summary', e.target.checked)}
                  className="rounded"
                />
                <Label htmlFor="generate_summary">Generovat shrnutí</Label>
              </div>
            </div>
          </div>
        );

      case 'audio-transcription':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="audio_url" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Zvukový soubor/URL <span className="text-red-500">*</span>
              </Label>
              <Input
                id="audio_url"
                placeholder="URL nebo nahrajte soubor (MP3, WAV, M4A...)"
                value={formData.audio_url as string || ''}
                onChange={(e) => handleInputChange('audio_url', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="content_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Typ obsahu</Label>
              <Select value={formData.content_type as string || ''} onValueChange={(value) => handleInputChange('content_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Typ nahrávky" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="interview">Rozhovor</SelectItem>
                  <SelectItem value="meeting">Schůzka</SelectItem>
                  <SelectItem value="podcast">Podcast</SelectItem>
                  <SelectItem value="lecture">Přednáška</SelectItem>
                  <SelectItem value="phone_call">Telefonát</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="language" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Jazyk nahrávky</Label>
              <Select value={formData.language as string || ''} onValueChange={(value) => handleInputChange('language', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Jazyk mluvené řeči" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cs">Čeština</SelectItem>
                  <SelectItem value="en">Angličtina</SelectItem>
                  <SelectItem value="de">Němčina</SelectItem>
                  <SelectItem value="fr">Francouzština</SelectItem>
                  <SelectItem value="auto">Automatická detekce</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="include_timestamps"
                  checked={formData.include_timestamps as boolean || false}
                  onChange={(e) => handleInputChange('include_timestamps', e.target.checked)}
                  className="rounded"
                />
                <Label htmlFor="include_timestamps">Časové značky</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="speaker_labels"
                  checked={formData.speaker_labels as boolean || false}
                  onChange={(e) => handleInputChange('speaker_labels', e.target.checked)}
                  className="rounded"
                />
                <Label htmlFor="speaker_labels">Identifikace řečníků</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="clean_text"
                  checked={formData.clean_text as boolean || false}
                  onChange={(e) => handleInputChange('clean_text', e.target.checked)}
                  className="rounded"
                />
                <Label htmlFor="clean_text">Vyčištěný text (bez "ehm", "mmm")</Label>
              </div>
            </div>
          </div>
        );

      case 'language-translation':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="source_text" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Text k překladu <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="source_text"
                placeholder="Vložte text, který chcete přeložit..."
                value={formData.source_text as string || ''}
                onChange={(e) => handleInputChange('source_text', e.target.value)}
                rows={4}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="source_language" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Zdrojový jazyk</Label>
              <Select value={formData.source_language as string || ''} onValueChange={(value) => handleInputChange('source_language', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Jazyk originálu" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Automatická detekce</SelectItem>
                  <SelectItem value="cs">Čeština</SelectItem>
                  <SelectItem value="en">Angličtina</SelectItem>
                  <SelectItem value="de">Němčina</SelectItem>
                  <SelectItem value="fr">Francouzština</SelectItem>
                  <SelectItem value="es">Španělština</SelectItem>
                  <SelectItem value="it">Italština</SelectItem>
                  <SelectItem value="ru">Ruština</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_language" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Cílový jazyk <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.target_language as string || ''} onValueChange={(value) => handleInputChange('target_language', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Jazyk překladu" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cs">Čeština</SelectItem>
                  <SelectItem value="en">Angličtina</SelectItem>
                  <SelectItem value="de">Němčina</SelectItem>
                  <SelectItem value="fr">Francouzština</SelectItem>
                  <SelectItem value="es">Španělština</SelectItem>
                  <SelectItem value="it">Italština</SelectItem>
                  <SelectItem value="ru">Ruština</SelectItem>
                  <SelectItem value="ja">Japonština</SelectItem>
                  <SelectItem value="zh">Čínština</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="translation_style" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Styl překladu</Label>
              <Select value={formData.translation_style as string || ''} onValueChange={(value) => handleInputChange('translation_style', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Jak překládat" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="formal">Formální</SelectItem>
                  <SelectItem value="casual">Neformální</SelectItem>
                  <SelectItem value="business">Obchodní</SelectItem>
                  <SelectItem value="technical">Technický</SelectItem>
                  <SelectItem value="creative">Kreativní</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'presentation-maker':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="presentation_topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Téma prezentace <span className="text-red-500">*</span>
              </Label>
              <Input
                id="presentation_topic"
                placeholder="Např. Marketing strategie 2024, Nový produkt..."
                value={formData.presentation_topic as string || ''}
                onChange={(e) => handleInputChange('presentation_topic', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Publikum</Label>
              <Select value={formData.audience as string || ''} onValueChange={(value) => handleInputChange('audience', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Pro koho je prezentace" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="executives">Vedení společnosti</SelectItem>
                  <SelectItem value="team">Tým/kolegové</SelectItem>
                  <SelectItem value="clients">Klienti</SelectItem>
                  <SelectItem value="investors">Investoři</SelectItem>
                  <SelectItem value="students">Studenti</SelectItem>
                  <SelectItem value="general">Široká veřejnost</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="slide_count" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Počet slidů</Label>
              <Select value={formData.slide_count as string || ''} onValueChange={(value) => handleInputChange('slide_count', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Délka prezentace" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5-10">Krátká (5-10 slidů)</SelectItem>
                  <SelectItem value="10-15">Střední (10-15 slidů)</SelectItem>
                  <SelectItem value="15-25">Dlouhá (15-25 slidů)</SelectItem>
                  <SelectItem value="25+">Komplexní (25+ slidů)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="presentation_style" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Styl prezentace</Label>
              <Select value={formData.presentation_style as string || ''} onValueChange={(value) => handleInputChange('presentation_style', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vizuální styl" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Profesionální</SelectItem>
                  <SelectItem value="creative">Kreativní</SelectItem>
                  <SelectItem value="minimalist">Minimalistický</SelectItem>
                  <SelectItem value="corporate">Korporátní</SelectItem>
                  <SelectItem value="modern">Moderní</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="key_points" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Klíčové body</Label>
              <Textarea
                id="key_points"
                placeholder="Hlavní body, které chcete pokrýt..."
                value={formData.key_points as string || ''}
                onChange={(e) => handleInputChange('key_points', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
          </div>
        );

      case 'logo-generator':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="company_name" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Název společnosti <span className="text-red-500">*</span>
              </Label>
              <Input
                id="company_name"
                placeholder="Název vaší firmy nebo značky..."
                value={formData.company_name as string || ''}
                onChange={(e) => handleInputChange('company_name', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="industry" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Odvětví</Label>
              <Select value={formData.industry as string || ''} onValueChange={(value) => handleInputChange('industry', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Oblast podnikání" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">Technologie</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="healthcare">Zdravotnictví</SelectItem>
                  <SelectItem value="education">Vzdělávání</SelectItem>
                  <SelectItem value="retail">Maloobchod</SelectItem>
                  <SelectItem value="food">Stravování</SelectItem>
                  <SelectItem value="creative">Kreativní služby</SelectItem>
                  <SelectItem value="consulting">Poradenství</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="logo_style" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Styl loga</Label>
              <Select value={formData.logo_style as string || ''} onValueChange={(value) => handleInputChange('logo_style', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Preferovaný styl" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="minimalist">Minimalistický</SelectItem>
                  <SelectItem value="modern">Moderní</SelectItem>
                  <SelectItem value="classic">Klasický</SelectItem>
                  <SelectItem value="playful">Hravý</SelectItem>
                  <SelectItem value="elegant">Elegantní</SelectItem>
                  <SelectItem value="bold">Výrazný</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="colors" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Preferované barvy</Label>
              <Input
                id="colors"
                placeholder="Např. modrá, červená, zelená..."
                value={formData.colors as string || ''}
                onChange={(e) => handleInputChange('colors', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="logo_elements" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Prvky loga</Label>
              <Textarea
                id="logo_elements"
                placeholder="Co by mělo logo obsahovat? Symboly, ikony, specifické prvky..."
                value={formData.logo_elements as string || ''}
                onChange={(e) => handleInputChange('logo_elements', e.target.value)}
                rows={2}
                className="mt-2 resize-none"
              />
            </div>
          </div>
        );

      case 'audit-eshop':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="shop_url" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                URL e-shopu <span className="text-red-500">*</span>
              </Label>
              <Input
                id="shop_url"
                type="url"
                placeholder="https://www.vas-eshop.cz"
                value={formData.shop_url as string || ''}
                onChange={(e) => handleInputChange('shop_url', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="shop_category" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Kategorie e-shopu <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.shop_category as string || ''} onValueChange={(value) => handleInputChange('shop_category', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte kategorii" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fashion">Móda a oblečení</SelectItem>
                  <SelectItem value="electronics">Elektronika</SelectItem>
                  <SelectItem value="home_garden">Dům a zahrada</SelectItem>
                  <SelectItem value="beauty">Krása a kosmetika</SelectItem>
                  <SelectItem value="sports">Sport a fitness</SelectItem>
                  <SelectItem value="books_media">Knihy a média</SelectItem>
                  <SelectItem value="food_beverages">Potraviny a nápoje</SelectItem>
                  <SelectItem value="automotive">Auto-moto</SelectItem>
                  <SelectItem value="toys_kids">Hračky a děti</SelectItem>
                  <SelectItem value="jewelry">Šperky a hodinky</SelectItem>
                  <SelectItem value="general">Obecně/Mix kategorií</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="business_size" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Velikost podnikání <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.business_size as string || ''} onValueChange={(value) => handleInputChange('business_size', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte velikost" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="solo">Sólo podnikatel</SelectItem>
                  <SelectItem value="small_team">Malý tým (2-10 lidí)</SelectItem>
                  <SelectItem value="medium">Střední firma (11-50 lidí)</SelectItem>
                  <SelectItem value="large">Velká firma (50+ lidí)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="audit_focus" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Zaměření auditu
              </Label>
              <Textarea
                id="audit_focus"
                placeholder="Na co se chcete zaměřit? (např. UX, konverze, SEO...)"
                value={formData.audit_focus as string || ''}
                onChange={(e) => handleInputChange('audit_focus', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
          </div>
        );

      case 'analyza-produktu':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="product_input_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Způsob zadání produktu <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.product_input_type as string || ''} onValueChange={(value) => handleInputChange('product_input_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Jak chcete produkt zadat" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="url">URL produktu</SelectItem>
                  <SelectItem value="image">Nahrát obrázek</SelectItem>
                  <SelectItem value="description">Textový popis</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {formData.product_input_type === 'url' && (
              <div>
                <Label htmlFor="product_url" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                  URL produktu <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="product_url"
                  type="url"
                  placeholder="https://example.com/produkt"
                  value={formData.product_url as string || ''}
                  onChange={(e) => handleInputChange('product_url', e.target.value)}
                  className="mt-2"
                />
              </div>
            )}
            {formData.product_input_type === 'image' && (
              <div>
                <Label htmlFor="product_image" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                  Obrázek produktu <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="product_image"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      handleInputChange('product_image', file);
                    }
                  }}
                  className="mt-2"
                />
              </div>
            )}
            {formData.product_input_type === 'description' && (
              <div>
                <Label htmlFor="product_description" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                  Popis produktu <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="product_description"
                  placeholder="Popište produkt, který chcete analyzovat..."
                  value={formData.product_description as string || ''}
                  onChange={(e) => handleInputChange('product_description', e.target.value)}
                  rows={4}
                  className="mt-2 resize-none"
                />
              </div>
            )}
            <div>
              <Label htmlFor="analysis_purpose" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Účel analýzy <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.analysis_purpose as string || ''} onValueChange={(value) => handleInputChange('analysis_purpose', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte účel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="selling">Příprava k prodeji</SelectItem>
                  <SelectItem value="buying">Rozhodnutí o nákupu</SelectItem>
                  <SelectItem value="market_research">Výzkum trhu</SelectItem>
                  <SelectItem value="pricing">Stanovení ceny</SelectItem>
                  <SelectItem value="competition">Konkurenční analýza</SelectItem>
                  <SelectItem value="improvement">Vylepšení produktu</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_market" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Cílový trh
              </Label>
              <Input
                id="target_market"
                placeholder="Např. český trh, mladí lidé, B2B..."
                value={formData.target_market as string || ''}
                onChange={(e) => handleInputChange('target_market', e.target.value)}
                className="mt-2"
              />
            </div>
          </div>
        );

      case 'ai-chatbot':
        return (
          <div className="space-y-6">
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="text-amber-600 dark:text-amber-400">🚧</div>
                <h4 className="font-semibold text-amber-800 dark:text-amber-200">AI Chatbot - Připravuje se</h4>
              </div>
              <p className="text-sm text-amber-700 dark:text-amber-300 mb-3">
                Tato funkce je ve vývoji a bude brzy dostupná.
              </p>
              <div className="text-sm text-amber-600 dark:text-amber-400">
                <p className="font-medium mb-2">AI Chatbot bude umět:</p>
                <ul className="list-disc list-inside space-y-1 text-xs">
                  <li>Automaticky odpovídat na dotazy zákazníků</li>
                  <li>Pomáhat s výběrem produktů</li>
                  <li>Řešit reklamace a stížnosti</li>
                  <li>Poskytovat informace o objednávkách</li>
                  <li>Sbírat kontaktní údaje potenciálních zákazníků</li>
                </ul>
                <p className="mt-3 font-medium">Očekávaný termín spuštění: Q2 2024</p>
              </div>
            </div>
            <div>
              <Label htmlFor="contact_email" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Email pro informace o dostupnosti
              </Label>
              <Input
                id="contact_email"
                type="email"
                placeholder="vas@email.cz"
                value={formData.contact_email as string || ''}
                onChange={(e) => handleInputChange('contact_email', e.target.value)}
                className="mt-2"
              />
            </div>
          </div>
        );

      case 'eshop-newsletter':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="newsletter_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Typ newsletteru <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.newsletter_type as string || ''} onValueChange={(value) => handleInputChange('newsletter_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ newsletteru" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="product_launch">Představení nového produktu</SelectItem>
                  <SelectItem value="sale_promo">Akce a slevy</SelectItem>
                  <SelectItem value="seasonal">Sezónní nabídka</SelectItem>
                  <SelectItem value="abandoned_cart">Opuštěný košík</SelectItem>
                  <SelectItem value="back_in_stock">Produkt zpět na skladě</SelectItem>
                  <SelectItem value="monthly_roundup">Měsíční přehled</SelectItem>
                  <SelectItem value="loyalty_program">Věrnostní program</SelectItem>
                  <SelectItem value="educational">Edukaní obsah</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Cílová skupina <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.target_audience as string || ''} onValueChange={(value) => handleInputChange('target_audience', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte cílovou skupinu" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new_customers">Noví zákazníci</SelectItem>
                  <SelectItem value="existing_customers">Stávající zákazníci</SelectItem>
                  <SelectItem value="vip_customers">VIP zákazníci</SelectItem>
                  <SelectItem value="inactive_customers">Neaktivní zákazníci</SelectItem>
                  <SelectItem value="cart_abandoners">Opustili košík</SelectItem>
                  <SelectItem value="all_subscribers">Všichni odběratelé</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="products_to_feature" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Produkty k představení <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="products_to_feature"
                placeholder="Uveďte produkty, které chcete v newsletteru představit..."
                value={formData.products_to_feature as string || ''}
                onChange={(e) => handleInputChange('products_to_feature', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="special_offer" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Speciální nabídka
              </Label>
              <Textarea
                id="special_offer"
                placeholder="Popište akční nabídku, slevu nebo bonus..."
                value={formData.special_offer as string || ''}
                onChange={(e) => handleInputChange('special_offer', e.target.value)}
                rows={2}
                className="mt-2 resize-none"
              />
            </div>
          </div>
        );

      case 'faq-generator':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="product_category" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Kategorie produktů <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.product_category as string || ''} onValueChange={(value) => handleInputChange('product_category', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte kategorii" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="electronics">Elektronika</SelectItem>
                  <SelectItem value="clothing">Oblečení</SelectItem>
                  <SelectItem value="home_garden">Dům a zahrada</SelectItem>
                  <SelectItem value="beauty">Krása a kosmetika</SelectItem>
                  <SelectItem value="sports">Sport a volný čas</SelectItem>
                  <SelectItem value="books">Knihy</SelectItem>
                  <SelectItem value="food">Potraviny</SelectItem>
                  <SelectItem value="toys">Hračky</SelectItem>
                  <SelectItem value="automotive">Auto-moto</SelectItem>
                  <SelectItem value="jewelry">Šperky</SelectItem>
                  <SelectItem value="general">Obecné/Mix kategorií</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="business_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Typ obchodu <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.business_type as string || ''} onValueChange={(value) => handleInputChange('business_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="b2c">B2C (pro koncové zákazníky)</SelectItem>
                  <SelectItem value="b2b">B2B (pro firmy)</SelectItem>
                  <SelectItem value="mixed">Smíšené (B2C + B2B)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="shipping_info" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Informace o dopravě <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="shipping_info"
                placeholder="Popište vaše možnosti dopravy (Česká pošta, Zásilkovna, DPD...)..."
                value={formData.shipping_info as string || ''}
                onChange={(e) => handleInputChange('shipping_info', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="payment_methods" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Platební metody <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="payment_methods"
                placeholder="Uveďte dostupné platební metody (karta, převod, hotově...)..."
                value={formData.payment_methods as string || ''}
                onChange={(e) => handleInputChange('payment_methods', e.target.value)}
                rows={2}
                className="mt-2 resize-none"
              />
            </div>
          </div>
        );

      case 'product-reviews-response':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="review_text" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Text recenze <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="review_text"
                placeholder="Vložte zde text recenze, na kterou chcete odpovědět..."
                value={formData.review_text as string || ''}
                onChange={(e) => handleInputChange('review_text', e.target.value)}
                rows={4}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="review_rating" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Hodnocení recenze <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.review_rating as string || ''} onValueChange={(value) => handleInputChange('review_rating', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Počet hvězd" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">⭐⭐⭐⭐⭐ (5 hvězd)</SelectItem>
                  <SelectItem value="4">⭐⭐⭐⭐ (4 hvězdy)</SelectItem>
                  <SelectItem value="3">⭐⭐⭐ (3 hvězdy)</SelectItem>
                  <SelectItem value="2">⭐⭐ (2 hvězdy)</SelectItem>
                  <SelectItem value="1">⭐ (1 hvězda)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="response_tone" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Ton odpovědi <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.response_tone as string || ''} onValueChange={(value) => handleInputChange('response_tone', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte ton" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="grateful">Vděčný a pozitivní</SelectItem>
                  <SelectItem value="professional">Profesionální</SelectItem>
                  <SelectItem value="friendly">Přátelský</SelectItem>
                  <SelectItem value="apologetic">Omluvný (u negativních recenzí)</SelectItem>
                  <SelectItem value="constructive">Konstruktivní</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="specific_points" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Konkrétní body k zmínění
              </Label>
              <Textarea
                id="specific_points"
                placeholder="Co konkrétně chcete zmínit v odpovědi? (náprava problému, děkovné slova...)"
                value={formData.specific_points as string || ''}
                onChange={(e) => handleInputChange('specific_points', e.target.value)}
                rows={2}
                className="mt-2 resize-none"
              />
            </div>
          </div>
        );

      case 'return-exchange-email':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="request_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Typ požadavku <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.request_type as string || ''} onValueChange={(value) => handleInputChange('request_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="return">Vrácení zboží</SelectItem>
                  <SelectItem value="exchange">Výměna zboží</SelectItem>
                  <SelectItem value="refund">Žádost o refund</SelectItem>
                  <SelectItem value="damaged">Poškozené zboží</SelectItem>
                  <SelectItem value="wrong_item">Špatné zboží</SelectItem>
                  <SelectItem value="defective">Vadné zboží</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="customer_message" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Zpráva od zákazníka <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="customer_message"
                placeholder="Vložte původní zprávu od zákazníka s požadavkem na vrácení/výměnu..."
                value={formData.customer_message as string || ''}
                onChange={(e) => handleInputChange('customer_message', e.target.value)}
                rows={4}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="order_number" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Číslo objednávky
              </Label>
              <Input
                id="order_number"
                placeholder="Např. #2024001234"
                value={formData.order_number as string || ''}
                onChange={(e) => handleInputChange('order_number', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="resolution_offer" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Nabízené řešení
              </Label>
              <Textarea
                id="resolution_offer"
                placeholder="Jaké řešení nabízíte? (vrácení peněz, nové zboží, sleva...)"
                value={formData.resolution_offer as string || ''}
                onChange={(e) => handleInputChange('resolution_offer', e.target.value)}
                rows={2}
                className="mt-2 resize-none"
              />
            </div>
          </div>
        );

      case 'cross-sell-recommendations':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="main_product" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Hlavní produkt <span className="text-red-500">*</span>
              </Label>
              <Input
                id="main_product"
                placeholder="Název produktu, ke kterému hledáte doporučení..."
                value={formData.main_product as string || ''}
                onChange={(e) => handleInputChange('main_product', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="product_category" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Kategorie <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.product_category as string || ''} onValueChange={(value) => handleInputChange('product_category', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte kategorii" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="electronics">Elektronika</SelectItem>
                  <SelectItem value="clothing">Oblečení</SelectItem>
                  <SelectItem value="home_garden">Dům a zahrada</SelectItem>
                  <SelectItem value="beauty">Krása a kosmetika</SelectItem>
                  <SelectItem value="sports">Sport a volný čas</SelectItem>
                  <SelectItem value="food">Potraviny</SelectItem>
                  <SelectItem value="automotive">Auto-moto</SelectItem>
                  <SelectItem value="books">Knihy</SelectItem>
                  <SelectItem value="toys">Hračky</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_customer" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Typ zákazníka <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.target_customer as string || ''} onValueChange={(value) => handleInputChange('target_customer', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ zákazníka" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="budget_conscious">Šetřivý (hledá výhodné ceny)</SelectItem>
                  <SelectItem value="premium">Prémiový (chce kvalitu)</SelectItem>
                  <SelectItem value="convenience">Praktický (chce pohodlí)</SelectItem>
                  <SelectItem value="tech_savvy">Tech-savvy (zajímá se o novinky)</SelectItem>
                  <SelectItem value="family">Rodinný (nakupuje pro rodinu)</SelectItem>
                  <SelectItem value="professional">Profesionální (potřeby do práce)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="available_products" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Dostupné produkty
              </Label>
              <Textarea
                id="available_products"
                placeholder="Uveďte další produkty z vašeho sortimentu, které byste chtěli doporučit..."
                value={formData.available_products as string || ''}
                onChange={(e) => handleInputChange('available_products', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
          </div>
        );

      case 'bazos-sbazar-ad':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="item_name" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Název předmětu <span className="text-red-500">*</span>
              </Label>
              <Input
                id="item_name"
                placeholder="Např. iPhone 13 Pro 128GB Space Gray"
                value={formData.item_name as string || ''}
                onChange={(e) => handleInputChange('item_name', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="item_category" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Kategorie</Label>
              <Select value={formData.item_category as string || ''} onValueChange={(value) => handleInputChange('item_category', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte kategorii" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="electronics">Elektronika</SelectItem>
                  <SelectItem value="phones">Mobily a telefony</SelectItem>
                  <SelectItem value="computers">Počítače</SelectItem>
                  <SelectItem value="automotive">Auto a moto</SelectItem>
                  <SelectItem value="clothing">Oblečení</SelectItem>
                  <SelectItem value="home_garden">Dům a zahrada</SelectItem>
                  <SelectItem value="sports">Sport</SelectItem>
                  <SelectItem value="other">Ostatní</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="item_condition" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Stav</Label>
              <Select value={formData.item_condition as string || ''} onValueChange={(value) => handleInputChange('item_condition', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte stav" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">Nový</SelectItem>
                  <SelectItem value="like_new">Jako nový</SelectItem>
                  <SelectItem value="very_good">Velmi dobrý</SelectItem>
                  <SelectItem value="good">Dobrý</SelectItem>
                  <SelectItem value="fair">Uspokojivý</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="price" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cena</Label>
              <Input
                id="price"
                placeholder="15 000 Kč"
                value={formData.price as string || ''}
                onChange={(e) => handleInputChange('price', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="item_description" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Popis předmětu</Label>
              <Textarea
                id="item_description"
                placeholder="Detailní popis vlastností a stavu..."
                value={formData.item_description as string || ''}
                onChange={(e) => handleInputChange('item_description', e.target.value)}
                rows={4}
                className="mt-2 resize-none"
              />
            </div>
          </div>
        );

      case 'facebook-marketplace':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="item_title" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Název předmětu <span className="text-red-500">*</span>
              </Label>
              <Input
                id="item_title"
                placeholder="Samsung Galaxy S23 Ultra 256GB"
                value={formData.item_title as string || ''}
                onChange={(e) => handleInputChange('item_title', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="price" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cena</Label>
              <Input
                id="price"
                placeholder="18500 Kč"
                value={formData.price as string || ''}
                onChange={(e) => handleInputChange('price', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="item_condition" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Stav</Label>
              <Select value={formData.item_condition as string || ''} onValueChange={(value) => handleInputChange('item_condition', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte stav" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brand_new">Úplně nový</SelectItem>
                  <SelectItem value="like_new">Jako nový</SelectItem>
                  <SelectItem value="excellent">Výborný</SelectItem>
                  <SelectItem value="good">Dobrý</SelectItem>
                  <SelectItem value="fair">Průměrný</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="item_description" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Popis předmětu</Label>
              <Textarea
                id="item_description"
                placeholder="Popište předmět, specifikace, funkce..."
                value={formData.item_description as string || ''}
                onChange={(e) => handleInputChange('item_description', e.target.value)}
                rows={4}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="pickup_location" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Místo vyzvednutí</Label>
              <Input
                id="pickup_location"
                placeholder="Praha 6, Brno centrum..."
                value={formData.pickup_location as string || ''}
                onChange={(e) => handleInputChange('pickup_location', e.target.value)}
                className="mt-2"
              />
            </div>
          </div>
        );

      case 'pricing-negotiation':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="item_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Typ předmětu <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.item_type as string || ''} onValueChange={(value) => handleInputChange('item_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="electronics">Elektronika</SelectItem>
                  <SelectItem value="automotive">Auto/moto</SelectItem>
                  <SelectItem value="furniture">Nábytek</SelectItem>
                  <SelectItem value="clothing">Oblečení</SelectItem>
                  <SelectItem value="collectibles">Sběratelské předměty</SelectItem>
                  <SelectItem value="other">Ostatní</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="initial_price" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Počáteční cena</Label>
              <Input
                id="initial_price"
                placeholder="25 000 Kč"
                value={formData.initial_price as string || ''}
                onChange={(e) => handleInputChange('initial_price', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="target_price" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová cena</Label>
              <Input
                id="target_price"
                placeholder="20 000 Kč"
                value={formData.target_price as string || ''}
                onChange={(e) => handleInputChange('target_price', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="negotiation_strategy" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Strategie vyjednávání</Label>
              <Select value={formData.negotiation_strategy as string || ''} onValueChange={(value) => handleInputChange('negotiation_strategy', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte strategii" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gradual">Postupné snižování</SelectItem>
                  <SelectItem value="bundle">Balíčkové nabídky</SelectItem>
                  <SelectItem value="urgency">Časově omezené nabídky</SelectItem>
                  <SelectItem value="alternative">Alternativní řešení</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'photo-description-guide':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="item_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Typ předmětu <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.item_type as string || ''} onValueChange={(value) => handleInputChange('item_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="electronics">Elektronika (telefony, notebooky)</SelectItem>
                  <SelectItem value="clothing">Oblečení a doplňky</SelectItem>
                  <SelectItem value="furniture">Nábytek</SelectItem>
                  <SelectItem value="jewelry">Šperky a hodinky</SelectItem>
                  <SelectItem value="automotive">Auto/moto</SelectItem>
                  <SelectItem value="sports">Sportovní vybavení</SelectItem>
                  <SelectItem value="other">Ostatní</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="item_condition" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Stav předmětu</Label>
              <Select value={formData.item_condition as string || ''} onValueChange={(value) => handleInputChange('item_condition', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte stav" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">Nový v balení</SelectItem>
                  <SelectItem value="like_new">Jako nový</SelectItem>
                  <SelectItem value="excellent">Výborný</SelectItem>
                  <SelectItem value="good">Dobrý s mírnými známkami používání</SelectItem>
                  <SelectItem value="fair">Používaný s viditelnými vadami</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="key_features" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Klíčové vlastnosti k ukázání</Label>
              <Textarea
                id="key_features"
                placeholder="Originální balení, všechny porty, obrazovka..."
                value={formData.key_features as string || ''}
                onChange={(e) => handleInputChange('key_features', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="photo_platform" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Kde budete fotky používat</Label>
              <Select value={formData.photo_platform as string || ''} onValueChange={(value) => handleInputChange('photo_platform', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte platformu" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bazos">Bazos.cz</SelectItem>
                  <SelectItem value="facebook">Facebook Marketplace</SelectItem>
                  <SelectItem value="aukro">Aukro.cz</SelectItem>
                  <SelectItem value="multiple">Více platforem</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'buyer-inquiry-responses':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="inquiry_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Typ dotazu <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.inquiry_type as string || ''} onValueChange={(value) => handleInputChange('inquiry_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ dotazu" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price_negotiation">Vyjednávání ceny</SelectItem>
                  <SelectItem value="condition_question">Dotaz na stav</SelectItem>
                  <SelectItem value="technical_specs">Technické specifikace</SelectItem>
                  <SelectItem value="pickup_delivery">Vyzvednutí/dodání</SelectItem>
                  <SelectItem value="payment_methods">Způsoby platby</SelectItem>
                  <SelectItem value="warranty">Záruka</SelectItem>
                  <SelectItem value="lowball_offer">Nízká nabídka</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="buyer_message" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Zpráva od kupujícího</Label>
              <Textarea
                id="buyer_message"
                placeholder="Vložte zprávu od potenciálního kupujícího..."
                value={formData.buyer_message as string || ''}
                onChange={(e) => handleInputChange('buyer_message', e.target.value)}
                rows={4}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="response_tone" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Tón odpovědi</Label>
              <Select value={formData.response_tone as string || ''} onValueChange={(value) => handleInputChange('response_tone', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte tón" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="friendly">Přátelský</SelectItem>
                  <SelectItem value="professional">Profesionální</SelectItem>
                  <SelectItem value="firm">Stanovný</SelectItem>
                  <SelectItem value="helpful">Nápomocný</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'facebook-instagram-ads':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="campaign_objective" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Cíl kampaně <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.campaign_objective as string || ''} onValueChange={(value) => handleInputChange('campaign_objective', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte cíl" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brand_awareness">Povědomí o značce</SelectItem>
                  <SelectItem value="reach">Dosah</SelectItem>
                  <SelectItem value="traffic">Návštěvnost webu</SelectItem>
                  <SelectItem value="engagement">Zapojení</SelectItem>
                  <SelectItem value="lead_generation">Generování kontaktů</SelectItem>
                  <SelectItem value="conversions">Konverze</SelectItem>
                  <SelectItem value="sales">Prodeje</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Textarea
                id="target_audience"
                placeholder="Ženy 25-45 let, zájemkyně o fitness, Praha a okolí..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="product_service" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Produkt/služba</Label>
              <Textarea
                id="product_service"
                placeholder="Online kurz španělštiny pro začátečníky..."
                value={formData.product_service as string || ''}
                onChange={(e) => handleInputChange('product_service', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="unique_value_prop" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hlavní výhoda (USP)</Label>
              <Textarea
                id="unique_value_prop"
                placeholder="Naučte se španělsky za 30 dní díky AI personalizaci..."
                value={formData.unique_value_prop as string || ''}
                onChange={(e) => handleInputChange('unique_value_prop', e.target.value)}
                rows={2}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="ad_format" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Formát reklamy</Label>
              <Select value={formData.ad_format as string || ''} onValueChange={(value) => handleInputChange('ad_format', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte formát" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single_image">Jeden obrázek</SelectItem>
                  <SelectItem value="carousel">Karusel (více obrázků)</SelectItem>
                  <SelectItem value="video">Video</SelectItem>
                  <SelectItem value="stories">Stories</SelectItem>
                  <SelectItem value="reels">Reels</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'google-ads-copy':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="keyword" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Hlavní klíčové slovo <span className="text-red-500">*</span>
              </Label>
              <Input
                id="keyword"
                placeholder="online kurz angličtiny"
                value={formData.keyword as string || ''}
                onChange={(e) => handleInputChange('keyword', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="product_service" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Produkt/služba</Label>
              <Textarea
                id="product_service"
                placeholder="Online kurz angličtiny pro dospělé..."
                value={formData.product_service as string || ''}
                onChange={(e) => handleInputChange('product_service', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Dospělí 25-45 let, Praha"
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="unique_selling_point" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hlavní výhoda (USP)</Label>
              <Textarea
                id="unique_selling_point"
                placeholder="Naučte se anglicky za 3 měsíce..."
                value={formData.unique_selling_point as string || ''}
                onChange={(e) => handleInputChange('unique_selling_point', e.target.value)}
                rows={2}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="special_offer" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Speciální nabídka</Label>
              <Input
                id="special_offer"
                placeholder="50% sleva, první lekce zdarma"
                value={formData.special_offer as string || ''}
                onChange={(e) => handleInputChange('special_offer', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="ad_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Typ reklamy</Label>
              <Select value={formData.ad_type as string || ''} onValueChange={(value) => handleInputChange('ad_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="search">Vyhledávací reklama</SelectItem>
                  <SelectItem value="display">Display reklama</SelectItem>
                  <SelectItem value="shopping">Shopping reklama</SelectItem>
                  <SelectItem value="responsive">Responzivní reklama</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'email-marketing-campaign':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="campaign_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Typ kampaně <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.campaign_type as string || ''} onValueChange={(value) => handleInputChange('campaign_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="promotional">Promo kampaň</SelectItem>
                  <SelectItem value="newsletter">Newsletter</SelectItem>
                  <SelectItem value="welcome">Uvítací série</SelectItem>
                  <SelectItem value="abandoned_cart">Opuštěný košík</SelectItem>
                  <SelectItem value="product_launch">Spuštění produktu</SelectItem>
                  <SelectItem value="educational">Vzdělávací obsah</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Textarea
                id="target_audience"
                placeholder="Stávající zákazníci, noví subscriber, segmentace..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="main_message" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hlavní sdělení</Label>
              <Textarea
                id="main_message"
                placeholder="Klíčové sdělení kampaně..."
                value={formData.main_message as string || ''}
                onChange={(e) => handleInputChange('main_message', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="call_to_action" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Call-to-Action</Label>
              <Input
                id="call_to_action"
                placeholder="Koupit nyní, Registrovat se, Stáhnout..."
                value={formData.call_to_action as string || ''}
                onChange={(e) => handleInputChange('call_to_action', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="special_offer" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Speciální nabídka</Label>
              <Input
                id="special_offer"
                placeholder="Sleva, bonus, časově omezená akce..."
                value={formData.special_offer as string || ''}
                onChange={(e) => handleInputChange('special_offer', e.target.value)}
                className="mt-2"
              />
            </div>
          </div>
        );

      case 'influencer-outreach':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="influencer_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Typ influencera <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.influencer_type as string || ''} onValueChange={(value) => handleInputChange('influencer_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nano">Nano (1K-10K)</SelectItem>
                  <SelectItem value="micro">Micro (10K-100K)</SelectItem>
                  <SelectItem value="macro">Macro (100K-1M)</SelectItem>
                  <SelectItem value="mega">Mega (1M+)</SelectItem>
                  <SelectItem value="celebrity">Celebrity</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="niche_industry" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Niche/Odvětví</Label>
              <Input
                id="niche_industry"
                placeholder="Fashion, fitness, tech, lifestyle..."
                value={formData.niche_industry as string || ''}
                onChange={(e) => handleInputChange('niche_industry', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="collaboration_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Typ spolupráce</Label>
              <Select value={formData.collaboration_type as string || ''} onValueChange={(value) => handleInputChange('collaboration_type', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sponsored_post">Sponzorovaný příspěvek</SelectItem>
                  <SelectItem value="product_review">Recenze produktu</SelectItem>
                  <SelectItem value="brand_ambassador">Brand ambasador</SelectItem>
                  <SelectItem value="giveaway">Soutěž/Giveaway</SelectItem>
                  <SelectItem value="event_promotion">Promoce události</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="brand_product" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Značka/Produkt</Label>
              <Textarea
                id="brand_product"
                placeholder="Popis vaší značky a produktu..."
                value={formData.brand_product as string || ''}
                onChange={(e) => handleInputChange('brand_product', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="value_proposition" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hodnota pro influencera</Label>
              <Textarea
                id="value_proposition"
                placeholder="Co nabízíte - odměna, produkty, dlouhodobá spolupráce..."
                value={formData.value_proposition as string || ''}
                onChange={(e) => handleInputChange('value_proposition', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
          </div>
        );

      case 'brand-messaging':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="brand_name" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Název značky <span className="text-red-500">*</span>
              </Label>
              <Input
                id="brand_name"
                placeholder="Název vaší značky"
                value={formData.brand_name as string || ''}
                onChange={(e) => handleInputChange('brand_name', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="industry_sector" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Odvětví/Sektor</Label>
              <Input
                id="industry_sector"
                placeholder="E-commerce, SaaS, zdraví, finance..."
                value={formData.industry_sector as string || ''}
                onChange={(e) => handleInputChange('industry_sector', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
              <Textarea
                id="target_audience"
                placeholder="Detailní popis cílové skupiny - demografie, potřeby, bolesti..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="brand_values" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hodnoty značky</Label>
              <Textarea
                id="brand_values"
                placeholder="Klíčové hodnoty, mise, vize značky..."
                value={formData.brand_values as string || ''}
                onChange={(e) => handleInputChange('brand_values', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
            </div>
            <div>
              <Label htmlFor="brand_personality" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Osobnost značky</Label>
              <Select value={formData.brand_personality as string || ''} onValueChange={(value) => handleInputChange('brand_personality', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Vyberte osobnost" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Profesionální</SelectItem>
                  <SelectItem value="friendly">Přátelská</SelectItem>
                  <SelectItem value="innovative">Inovativní</SelectItem>
                  <SelectItem value="trustworthy">Důvěryhodná</SelectItem>
                  <SelectItem value="bold">Odvážná</SelectItem>
                  <SelectItem value="caring">Pečující</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="unique_value_prop" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Jedinečná hodnota</Label>
              <Textarea
                id="unique_value_prop"
                placeholder="Co vás odlišuje od konkurence..."
                value={formData.unique_value_prop as string || ''}
                onChange={(e) => handleInputChange('unique_value_prop', e.target.value)}
                rows={2}
                className="mt-2 resize-none"
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Téma <span className="text-red-500">*</span>
              </Label>
              <Input
                id="topic"
                placeholder="Zadejte téma..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
                className="mt-2"
              />
            </div>
          </div>
        );
    }
  };

  const hasRequiredFields = () => {
    switch (type) {
      case 'email':
        return formData.original_email;
      case 'linkedin-post':
      case 'facebook':
      case 'instagram':
      case 'newsletter':
      case 'blog':
        return formData.topic;
      case 'sms-message':
        return formData.message_purpose;
      case 'product':
        return formData.product_name;
      case 'ads':
        return formData.campaign_goal;
      case 'youtube':
        return formData.video_topic;
      case 'tiktok':
        return formData.video_concept;
      case 'content-ideas':
        return formData.industry;
      case 'ad-image-generator':
        return formData.product_name;
      case 'video-transcription':
        return formData.video_url;
      case 'audio-transcription':
        return formData.audio_url;
      case 'language-translation':
        return formData.source_text && formData.target_language;
      case 'presentation-maker':
        return formData.presentation_topic;
      case 'logo-generator':
        return formData.company_name;
      case 'audit-eshop':
        return formData.shop_url && formData.shop_category && formData.business_size;
      case 'analyza-produktu':
        const hasInput = formData.product_input_type && (
          (formData.product_input_type === 'url' && formData.product_url) ||
          (formData.product_input_type === 'image' && formData.product_image) ||
          (formData.product_input_type === 'description' && formData.product_description)
        );
        return hasInput && formData.analysis_purpose;
      case 'ai-chatbot':
        return true; // Jen placeholder funkce, nepotřebuje validaci
      case 'eshop-newsletter':
        return formData.newsletter_type && formData.target_audience && formData.products_to_feature;
      case 'faq-generator':
        return formData.product_category && formData.business_type && formData.shipping_info && formData.payment_methods;
      case 'product-reviews-response':
        return formData.review_text && formData.review_rating && formData.response_tone;
      case 'return-exchange-email':
        return formData.request_type && formData.customer_message;
      case 'cross-sell-recommendations':
        return formData.main_product && formData.product_category && formData.target_customer;
      case 'bazos-sbazar-ad':
        return formData.item_name;
      case 'facebook-marketplace':
        return formData.item_title;
      case 'pricing-negotiation':
        return formData.item_type;
      case 'photo-description-guide':
        return formData.item_type;
      case 'buyer-inquiry-responses':
        return formData.inquiry_type;
      case 'facebook-instagram-ads':
        return formData.campaign_objective;
      case 'google-ads-copy':
        return formData.keyword;
      case 'email-marketing-campaign':
        return formData.campaign_type;
      case 'influencer-outreach':
        return formData.influencer_type;
      case 'brand-messaging':
        return formData.brand_name;
      default:
        return formData.topic;
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${isOpen ? '' : 'pointer-events-none'}`}>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      
      {/* Slide Panel */}
      <div className={`relative w-full max-w-6xl max-h-[90vh] ${modalClasses.panel} transition-all duration-500 ease-in-out ${
        isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        {isGenerating ? (
          <div className="h-full">
            <AILoadingAnimation type={type} currentStep={loadingStep} />
          </div>
        ) : (
          <div className="flex h-full max-h-[calc(90vh-2rem)]">
            {/* Left side - Form */}
            <div className="flex-1 flex flex-col border-r border-border">
              {/* Header */}
              <div className={`${modalClasses.header} rounded-tl-2xl`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                                        <div className="p-3 bg-muted/50 border-border rounded-xl shadow-sm border">
                        {icon}
                      </div>
                      <div>
                        <h2 className={modalClasses.headerTitle}>{title}</h2>
                        <p className={modalClasses.headerSubtitle}>{description}</p>
                                              <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center gap-1 px-2 py-1 bg-blue-100 dark:bg-blue-900/50 rounded-md">
                            <Sparkles className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                            <span className={`text-xs text-blue-700 dark:text-blue-300 font-medium`}>AI Powered</span>
                          </div>
                          <div className="flex items-center gap-1 px-2 py-1 bg-green-100 dark:bg-green-900/50 rounded-md">
                            <Zap className="h-3 w-3 text-green-600 dark:text-green-400" />
                            <span className="text-xs text-green-700 dark:text-green-300 font-medium">Rychlé</span>
                          </div>
                        </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    className={`${modalClasses.headerClose} h-9 w-9`}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Content - Scrollable */}
              <div className={`${modalClasses.content} overflow-y-auto`}>
                <div className="p-6 space-y-8">
                  {/* Form Fields */}
                  <div className={modalClasses.section}>
                      <div className="flex items-center gap-2 mb-6">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Edit3 className={`h-4 w-4 ${getStatusIconClass('info')}`} />
                          </div>
                        <h3 className={modalClasses.sectionTitle}>Základní nastavení</h3>
                      </div>
                    <div className="space-y-6">
                      {renderFormFields()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className={`${modalClasses.footer} rounded-bl-2xl`}>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={onClose}
                    className={`${modalClasses.buttonSecondary} flex-1 h-12`}
                  >
                    Zrušit
                  </Button>
                  <Button 
                    onClick={generateContent}
                    disabled={isGenerating || !hasRequiredFields()}
                    className={`${modalClasses.buttonPrimary} flex-1 h-12 shadow-lg hover:shadow-xl transition-all duration-200`}
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Generuji...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 mr-2" />
                        Vygenerovat obsah
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>

            {/* Right side - Data Integration */}
            <div className={`${modalClasses.sidebar} w-80 flex flex-col rounded-tr-2xl`}>
              {/* Data Integration Section */}
              <div className={`${modalClasses.header} border-b rounded-tr-2xl`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`${modalClasses.sidebarTitle} flex items-center gap-2`}>
                    <Database className={`h-5 w-5 ${getStatusIconClass('info')}`} />
                    Vaše data
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowDataSelector(!showDataSelector)}
                    className={`${modalClasses.buttonSecondary} flex items-center gap-2 h-9 px-3`}
                  >
                    <Plus className="h-4 w-4" />
                    {selectedData.length > 0 ? `Vybráno ${selectedData.length}` : 'Přidat'}
                  </Button>
                </div>
                
                {selectedData.length > 0 && (
                  <div className="mb-4">
                    <p className={`text-xs ${modalClasses.contentMuted} mb-2 font-medium`}>Vybraná data:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedData.map((item, index) => {
                        const [dataType, id] = item.split(':');
                        return (
                          <Badge 
                            key={index} 
                            variant="secondary" 
                            className={`flex items-center gap-1 ${modalClasses.statusInfo} hover:opacity-80 transition-colors`}
                          >
                            {dataType === 'file' && <File className="h-3 w-3" />}
                            {dataType === 'url' && <LinkIcon className="h-3 w-3" />}
                            {dataType === 'text' && <Type className="h-3 w-3" />}
                            <span className="text-xs">{dataType}</span>
                            <button
                              onClick={() => {
                                setSelectedData(prev => prev.filter((_, i) => i !== index));
                              }}
                              className="ml-1 hover:text-destructive transition-colors"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Scrollable data section */}
              <div className="flex-1 overflow-y-auto p-6">
                {showDataSelector && (
                  <Card className={modalClasses.sidebarSection}>
                    <CardHeader className="pb-3">
                      <CardTitle className={`${modalClasses.sectionTitle} text-sm`}>
                        Vyberte data k použití v generování obsahu
                      </CardTitle>
                      <CardDescription className={modalClasses.sidebarSubtitle}>
                        Vybraná data pomohou AI vytvořit relevantnější obsah
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Files */}
                      {userFiles.length > 0 && (
                        <div>
                          <h4 className={`${modalClasses.sectionTitle} text-sm mb-2 flex items-center gap-2`}>
                            <File className={`h-4 w-4 ${getStatusIconClass('info')}`} />
                            Soubory ({userFiles.length})
                          </h4>
                          <div className="space-y-1 max-h-32 overflow-y-auto">
                            {userFiles.slice(0, 5).map((file) => {
                              const dataKey = `file:${file.id}`;
                              const isSelected = selectedData.some(item => item.startsWith(dataKey));
                              return (
                                <div
                                  key={file.id}
                                  className={`flex items-center gap-2 rounded cursor-pointer transition-colors ${
                                    isSelected ? modalClasses.sidebarItemSelected : modalClasses.sidebarItem
                                  }`}
                                  onClick={() => toggleDataSelection('file', file.id, file.name)}
                                >
                                  {getFileIcon(file.type)}
                                  <div className="flex-1 min-w-0">
                                    <div className="text-xs font-medium truncate">{file.name}</div>
                                    <div className={`text-xs ${commonThemeClasses.textMuted}`}>{formatFileSize(file.size)}</div>
                                  </div>
                                  {isSelected && <Check className="h-4 w-4 text-primary" />}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* URLs */}
                      {userUrls.length > 0 && (
                        <div>
                          <h4 className={`${modalClasses.sectionTitle} text-sm mb-2 flex items-center gap-2`}>
                            <LinkIcon className={`h-4 w-4 ${getStatusIconClass('info')}`} />
                            URL adresy ({userUrls.length})
                          </h4>
                          <div className="space-y-1 max-h-32 overflow-y-auto">
                            {userUrls.slice(0, 5).map((url) => {
                              const dataKey = `url:${url.id}`;
                              const isSelected = selectedData.some(item => item.startsWith(dataKey));
                              return (
                                <div
                                  key={url.id}
                                  className={`flex items-center gap-2 rounded cursor-pointer transition-colors ${
                                    isSelected ? modalClasses.sidebarItemSelected : modalClasses.sidebarItem
                                  }`}
                                  onClick={() => toggleDataSelection('url', url.id, url.url)}
                                >
                                  <LinkIcon className="h-4 w-4" />
                                  <div className="flex-1 min-w-0">
                                    <div className="text-xs font-medium truncate">{url.title || url.url}</div>
                                    <div className={`text-xs ${commonThemeClasses.textMuted} truncate`}>{url.url}</div>
                                  </div>
                                  {isSelected && <Check className="h-4 w-4 text-primary" />}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Texts */}
                      {userTexts.length > 0 && (
                        <div>
                          <h4 className={`${modalClasses.sectionTitle} text-sm mb-2 flex items-center gap-2`}>
                            <Type className={`h-4 w-4 ${getStatusIconClass('info')}`} />
                            Texty ({userTexts.length})
                          </h4>
                          <div className="space-y-1 max-h-32 overflow-y-auto">
                            {userTexts.slice(0, 5).map((text) => {
                              const dataKey = `text:${text.id}`;
                              const isSelected = selectedData.some(item => item.startsWith(dataKey));
                              return (
                                <div
                                  key={text.id}
                                  className={`flex items-center gap-2 rounded cursor-pointer transition-colors ${
                                    isSelected ? modalClasses.sidebarItemSelected : modalClasses.sidebarItem
                                  }`}
                                  onClick={() => toggleDataSelection('text', text.id, text.content)}
                                >
                                  <Type className="h-4 w-4" />
                                  <div className="flex-1 min-w-0">
                                    <div className="text-xs font-medium truncate">{text.title || 'Bez názvu'}</div>
                                    <div className={`text-xs ${commonThemeClasses.textMuted} truncate`}>{text.content}</div>
                                  </div>
                                  {isSelected && <Check className="h-4 w-4 text-primary" />}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {userFiles.length === 0 && userUrls.length === 0 && userTexts.length === 0 && (
                        <div className="text-center py-4">
                          <Database className={`h-8 w-8 ${commonThemeClasses.textMuted} mx-auto mb-2`} />
                          <p className={`text-sm ${commonThemeClasses.textMuted}`}>Zatím nemáte žádná data</p>
                          <p className={`text-xs ${commonThemeClasses.textMuted}`}>Nahrajte soubory, URL nebo texty pro lepší výsledky</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}

                {!showDataSelector && (
                  <div className="text-center py-8">
                    <Database className={`h-12 w-12 ${commonThemeClasses.textMuted} mx-auto mb-4`} />
                    <p className={`text-sm ${commonThemeClasses.textMuted} mb-2`}>Vylepšte výsledky pomocí vašich dat</p>
                    <p className={`text-xs ${commonThemeClasses.textMuted}`}>
                      Klikněte na "Vybrat data" pro použití nahraných souborů, URL nebo textů
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}; 