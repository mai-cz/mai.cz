import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Switch } from './ui/switch';
import { Loader2, Copy, Check, Brain, Sparkles, MessageSquare, Eye, Zap, Edit3 } from 'lucide-react';
import { toast } from './ui/use-toast';
import { supabase } from '../lib/supabase';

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

      {/* Type-specific message */}
      <div className="text-center space-y-2">
        <p className="text-lg font-semibold text-gray-800">
          {type === 'email' && 'Připravuji profesionální emailovou odpověď'}
          {type === 'linkedin-post' && 'Vytvářím poutavý LinkedIn příspěvek'}
          {type === 'sms-message' && 'Sestavuji stručnou SMS zprávu'}
          {type === 'newsletter' && 'Designuji kreatativní newsletter'}
          {!['email', 'linkedin-post', 'sms-message', 'newsletter'].includes(type) && 'Generuji váš obsah pomocí AI'}
        </p>
        <p className="text-sm text-gray-600">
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

interface QuickFunctionModalProps {
  type: 'facebook' | 'instagram' | 'twitter' | 'youtube' | 'tiktok' | 'blog' | 'product' | 'ads' | 'content-ideas' | 'email' | 'linkedin-post' | 'sms-message' | 'newsletter';
  title: string;
  description: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  onContentGenerated?: () => void;
}

interface FormData {
  [key: string]: string | boolean;
}

export const QuickFunctionModal: React.FC<QuickFunctionModalProps> = ({
  type,
  title,
  description,
  icon,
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

  // Reset stavu při otevření modalu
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

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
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
      if (!session) return;

      const { error } = await supabase
        .from('quick_function_history')
        .insert({
          user_id: session.user.id,
          function_type: type,
          function_title: title,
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
    const steps = [0, 1, 2, 3, 4];
    const stepDuration = 800; // 800ms per step
    
    steps.forEach((step, index) => {
      setTimeout(() => {
        setLoadingStep(step);
      }, index * stepDuration);
    });
  };

  const generateContent = async () => {
    setIsGenerating(true);
    setGeneratedContent('');
    setShowResult(false);
    setLoadingStep(0);

    // Start loading animation
    simulateLoadingSteps();

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        throw new Error('Uživatel není přihlášen');
      }

      console.log('Generuji obsah pro:', type);
      console.log('Form data:', formData);

      const response = await fetch(`https://rfqtmyzhzfibmtxuzgpl.supabase.co/functions/v1/quick-function-${type}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify(formData),
      });

      console.log('Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Response error:', errorText);
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }

      const result = await response.json();
      console.log('Response result:', result);
      
      if (result.success && result.content) {
        console.log('Setting content:', result.content.substring(0, 100) + '...');
        
        // Wait for loading animation to complete (4 seconds)
        setTimeout(() => {
          // Uložit do historie
          saveToHistory(result.content);
          
          // Callback pro refresh historie
          if (onContentGenerated) {
            onContentGenerated();
          }
          
          // Close modal and redirect to result page
          setIsOpen(false);
          
          // Prepare data for the result page
          const resultId = Date.now().toString();
          const params = new URLSearchParams({
            content: result.content,
            title: title,
            type: type,
            id: resultId
          });
          
          // Navigate to result page
          navigate(`/quick-function-result/${resultId}?${params.toString()}`);
          
          toast({
            title: "Úspěch! 🎉",
            description: "Obsah byl vygenerován a přesměrování na stránku s výsledkem",
          });
        }, 4000);
      } else {
        console.error('Invalid result:', result);
        throw new Error(result.error || 'Nepodařilo se vygenerovat obsah - nevalidní odpověď');
      }
    } catch (error) {
      console.error('Error generating content:', error);
      toast({
        title: "Chyba",
        description: error instanceof Error ? error.message : "Nepodařilo se vygenerovat obsah",
        variant: "destructive"
      });
    } finally {
      // Keep generating state until animation completes
      setTimeout(() => {
        setIsGenerating(false);
      }, 4200);
    }
  };

  const renderFormFields = () => {
    switch (type) {
      case 'facebook':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="topic">Téma příspěvku *</Label>
              <Input
                id="topic"
                placeholder="Např. nový produkt, událost, tip..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="tone">Ton komunikace</Label>
              <Select value={formData.tone as string || ''} onValueChange={(value) => handleInputChange('tone', value)}>
                <SelectTrigger>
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
              <Label htmlFor="target_audience">Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. mladí lidé, rodiče, profesionálové..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="include_hashtags"
                checked={formData.include_hashtags as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
              />
              <Label htmlFor="include_hashtags">Zahrnout hashtags</Label>
            </div>
          </div>
        );

      case 'instagram':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="topic">Téma postu *</Label>
              <Input
                id="topic"
                placeholder="Např. lifestyle, móda, jídlo, cestování..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="style">Styl</Label>
              <Select value={formData.style as string || ''} onValueChange={(value) => handleInputChange('style', value)}>
                <SelectTrigger>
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
              <Label htmlFor="target_audience">Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. mladá generace 18-35, ženy 25-40..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="include_hashtags"
                checked={formData.include_hashtags as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
              />
              <Label htmlFor="include_hashtags">Zahrnout populární hashtags</Label>
            </div>
          </div>
        );

      case 'twitter':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="topic">Téma tweetu *</Label>
              <Input
                id="topic"
                placeholder="Např. technologie, názor, novinky..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="tone">Ton komunikace</Label>
              <Select value={formData.tone as string || ''} onValueChange={(value) => handleInputChange('tone', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte ton" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Profesionální</SelectItem>
                  <SelectItem value="witty">Vtipný</SelectItem>
                  <SelectItem value="informative">Informativní</SelectItem>
                  <SelectItem value="provocative">Provokativní</SelectItem>
                  <SelectItem value="supportive">Podpůrný</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="thread_length">Formát</Label>
              <Select value={formData.thread_length as string || ''} onValueChange={(value) => handleInputChange('thread_length', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte formát" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Jeden tweet</SelectItem>
                  <SelectItem value="thread">Twitter thread</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="include_hashtags"
                checked={formData.include_hashtags as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
              />
              <Label htmlFor="include_hashtags">Zahrnout hashtags</Label>
            </div>
          </div>
        );

      case 'youtube':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="topic">Téma videa *</Label>
              <Input
                id="topic"
                placeholder="Např. tutoriál, review, vlog..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="video_length">Délka videa</Label>
              <Select value={formData.video_length as string || ''} onValueChange={(value) => handleInputChange('video_length', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte délku" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">Krátké (3-5 min)</SelectItem>
                  <SelectItem value="medium">Střední (5-10 min)</SelectItem>
                  <SelectItem value="long">Dlouhé (10-20 min)</SelectItem>
                  <SelectItem value="very-long">Velmi dlouhé (20+ min)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience">Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. začátečníci, pokročilí, děti..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="include_seo"
                checked={formData.include_seo as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_seo', checked)}
              />
              <Label htmlFor="include_seo">SEO optimalizace</Label>
            </div>
          </div>
        );

      case 'tiktok':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="topic">Téma videa *</Label>
              <Input
                id="topic"
                placeholder="Např. tanec, komedia, edukace, lifestyle..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="trend_type">Typ trendu</Label>
              <Select value={formData.trend_type as string || ''} onValueChange={(value) => handleInputChange('trend_type', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="funny">Zábavný</SelectItem>
                  <SelectItem value="educational">Edukační</SelectItem>
                  <SelectItem value="dance">Tanec</SelectItem>
                  <SelectItem value="lifestyle">Lifestyle</SelectItem>
                  <SelectItem value="challenge">Challenge</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience">Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. Gen Z, millennials, široká veřejnost..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="video_style">Styl videa</Label>
              <Select value={formData.video_style as string || ''} onValueChange={(value) => handleInputChange('video_style', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte styl" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fast">Rychlý a dynamický</SelectItem>
                  <SelectItem value="smooth">Plynulý a estetický</SelectItem>
                  <SelectItem value="raw">Autentický a surový</SelectItem>
                  <SelectItem value="cinematic">Filmový</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'blog':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="topic">Téma článku *</Label>
              <Input
                id="topic"
                placeholder="Např. průvodce, analýza, návod..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="keywords">Klíčová slova</Label>
              <Input
                id="keywords"
                placeholder="Např. SEO, marketing, technologie..."
                value={formData.keywords as string || ''}
                onChange={(e) => handleInputChange('keywords', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="article_length">Délka článku</Label>
              <Select value={formData.article_length as string || ''} onValueChange={(value) => handleInputChange('article_length', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte délku" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">Krátký (500-1000 slov)</SelectItem>
                  <SelectItem value="medium">Střední (1000-2000 slov)</SelectItem>
                  <SelectItem value="long">Dlouhý (2000-3000 slov)</SelectItem>
                  <SelectItem value="comprehensive">Komprehenzivní (3000+ slov)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience">Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. začátečníci, odborníci, podnikatelé..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="seo_focus">SEO fokus</Label>
              <Select value={formData.seo_focus as string || ''} onValueChange={(value) => handleInputChange('seo_focus', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte úroveň" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Nízký</SelectItem>
                  <SelectItem value="medium">Střední</SelectItem>
                  <SelectItem value="high">Vysoký</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'product':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="product_name">Název produktu *</Label>
              <Input
                id="product_name"
                placeholder="Např. iPhone 15, Nike Air Max..."
                value={formData.product_name as string || ''}
                onChange={(e) => handleInputChange('product_name', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="product_features">Hlavní vlastnosti</Label>
              <Textarea
                id="product_features"
                placeholder="Např. vodotěsný, rychlá baterie, elegantní design..."
                value={formData.product_features as string || ''}
                onChange={(e) => handleInputChange('product_features', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="target_audience">Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. mladí profesionálové, sportovci, rodiny..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="price_range">Cenová kategorie</Label>
              <Select value={formData.price_range as string || ''} onValueChange={(value) => handleInputChange('price_range', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte kategorii" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="budget">Rozpočtová</SelectItem>
                  <SelectItem value="mid">Střední</SelectItem>
                  <SelectItem value="premium">Prémiová</SelectItem>
                  <SelectItem value="luxury">Luxusní</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="unique_selling_points">Unikátní přednosti</Label>
              <Textarea
                id="unique_selling_points"
                placeholder="Co dělá váš produkt výjimečný..."
                value={formData.unique_selling_points as string || ''}
                onChange={(e) => handleInputChange('unique_selling_points', e.target.value)}
              />
            </div>
          </div>
        );

      case 'ads':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="product_service">Produkt/Služba *</Label>
              <Input
                id="product_service"
                placeholder="Např. online kurz, aplikace, služby..."
                value={formData.product_service as string || ''}
                onChange={(e) => handleInputChange('product_service', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="ad_platform">Reklamní platforma</Label>
              <Select value={formData.ad_platform as string || ''} onValueChange={(value) => handleInputChange('ad_platform', value)}>
                <SelectTrigger>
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
            <div>
              <Label htmlFor="target_audience">Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. podnikatelé 25-45, studenti, rodiče..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="budget_range">Rozpočet</Label>
              <Select value={formData.budget_range as string || ''} onValueChange={(value) => handleInputChange('budget_range', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte rozpočet" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Malý (do 10k Kč/měsíc)</SelectItem>
                  <SelectItem value="medium">Střední (10-50k Kč/měsíc)</SelectItem>
                  <SelectItem value="large">Velký (50k+ Kč/měsíc)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="campaign_goal">Cíl kampaně</Label>
              <Select value={formData.campaign_goal as string || ''} onValueChange={(value) => handleInputChange('campaign_goal', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte cíl" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="awareness">Povědomí o značce</SelectItem>
                  <SelectItem value="traffic">Návštěvnost webu</SelectItem>
                  <SelectItem value="leads">Generování leadů</SelectItem>
                  <SelectItem value="sales">Prodeje</SelectItem>
                  <SelectItem value="app_installs">Instalace aplikace</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'content-ideas':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="brand_niche">Oblast/Niche *</Label>
              <Input
                id="brand_niche"
                placeholder="Např. fitness, technologie, móda, jídlo..."
                value={formData.brand_niche as string || ''}
                onChange={(e) => handleInputChange('brand_niche', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="content_type">Typ obsahu</Label>
              <Select value={formData.content_type as string || ''} onValueChange={(value) => handleInputChange('content_type', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="social">Social media</SelectItem>
                  <SelectItem value="blog">Blog články</SelectItem>
                  <SelectItem value="video">Video obsah</SelectItem>
                  <SelectItem value="mixed">Mix všeho</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="time_period">Časové období</Label>
              <Select value={formData.time_period as string || ''} onValueChange={(value) => handleInputChange('time_period', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte období" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">1 týden</SelectItem>
                  <SelectItem value="month">1 měsíc</SelectItem>
                  <SelectItem value="quarter">3 měsíce</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience">Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. mladí lidé, podnikatelé, mamy..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="brand_voice">Brand voice</Label>
              <Select value={formData.brand_voice as string || ''} onValueChange={(value) => handleInputChange('brand_voice', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte styl" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Profesionální</SelectItem>
                  <SelectItem value="casual">Neformální</SelectItem>
                  <SelectItem value="funny">Vtipný</SelectItem>
                  <SelectItem value="inspiring">Inspirativní</SelectItem>
                  <SelectItem value="educational">Edukační</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'email':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="original_email">Původní email *</Label>
              <Textarea
                id="original_email"
                placeholder="Vložte text emailu, na který chcete odpovědět..."
                value={formData.original_email as string || ''}
                onChange={(e) => handleInputChange('original_email', e.target.value)}
                rows={4}
              />
            </div>
            <div>
              <Label htmlFor="response_tone">Ton odpovědi</Label>
              <Select value={formData.response_tone as string || ''} onValueChange={(value) => handleInputChange('response_tone', value)}>
                <SelectTrigger>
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
              <Label htmlFor="key_points">Klíčové body k zmínění</Label>
              <Textarea
                id="key_points"
                placeholder="Např. termín dodávky, cena, další kroky..."
                value={formData.key_points as string || ''}
                onChange={(e) => handleInputChange('key_points', e.target.value)}
                rows={3}
              />
            </div>
          </div>
        );

      case 'linkedin-post':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="topic">Téma příspěvku *</Label>
              <Input
                id="topic"
                placeholder="Např. leadership, technologie, osobní brand..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="post_type">Typ příspěvku</Label>
              <Select value={formData.post_type as string || ''} onValueChange={(value) => handleInputChange('post_type', value)}>
                <SelectTrigger>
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
              <Label htmlFor="target_audience">Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. podnikatelé, HR manažeři, developeři..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="include_hashtags"
                checked={formData.include_hashtags as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
              />
              <Label htmlFor="include_hashtags">Přidat relevantní hashtags</Label>
            </div>
          </div>
        );

      case 'sms-message':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="message_purpose">Účel zprávy *</Label>
              <Select value={formData.message_purpose as string || ''} onValueChange={(value) => handleInputChange('message_purpose', value)}>
                <SelectTrigger>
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
              <Label htmlFor="context">Kontext/detaily</Label>
              <Textarea
                id="context"
                placeholder="Např. termín, místo, důležité informace..."
                value={formData.context as string || ''}
                onChange={(e) => handleInputChange('context', e.target.value)}
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="tone">Ton zprávy</Label>
              <Select value={formData.tone as string || ''} onValueChange={(value) => handleInputChange('tone', value)}>
                <SelectTrigger>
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
          <div className="space-y-4">
            <div>
              <Label htmlFor="topic">Hlavní téma newsletteru *</Label>
              <Input
                id="topic"
                placeholder="Např. měsíční update, produktové novinky..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="key_content">Klíčový obsah</Label>
              <Textarea
                id="key_content"
                placeholder="Hlavní body, které chcete zahrnout..."
                value={formData.key_content as string || ''}
                onChange={(e) => handleInputChange('key_content', e.target.value)}
                rows={4}
              />
            </div>
            <div>
              <Label htmlFor="audience_type">Typ publika</Label>
              <Select value={formData.audience_type as string || ''} onValueChange={(value) => handleInputChange('audience_type', value)}>
                <SelectTrigger>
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
              <Label htmlFor="call_to_action">Call-to-action</Label>
              <Input
                id="call_to_action"
                placeholder="Např. navštivte web, koupit produkt, registrovat se..."
                value={formData.call_to_action as string || ''}
                onChange={(e) => handleInputChange('call_to_action', e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="include_personalization"
                checked={formData.include_personalization as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_personalization', checked)}
              />
              <Label htmlFor="include_personalization">Personalizované oslovení</Label>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const hasRequiredFields = () => {
    switch (type) {
      case 'facebook':
      case 'instagram':
      case 'twitter':
      case 'youtube':
      case 'tiktok':
      case 'blog':
      case 'linkedin-post':
        return formData.topic;
      case 'product':
        return formData.product_name;
      case 'ads':
        return formData.product_service;
      case 'content-ideas':
        return formData.brand_niche;
      case 'email':
        return formData.original_email;
      case 'sms-message':
        return formData.message_purpose;
      case 'newsletter':
        return formData.topic;
      default:
        return true;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {icon}
            {title}
          </DialogTitle>
          <DialogDescription>
            {description}
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form Column */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Nastavení</h3>
            {renderFormFields()}
            
            <Button 
              onClick={generateContent}
              disabled={isGenerating || !hasRequiredFields()}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Generuji obsah...
                </>
              ) : (
                'Vygenerovat obsah'
              )}
            </Button>
          </div>

          {/* Result Column */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Výsledek</h3>
              {showResult && generatedContent && (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyToClipboard}
                    className="flex items-center gap-2"
                  >
                    {isCopied ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    {isCopied ? 'Zkopírováno' : 'Kopírovat'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setShowResult(false);
                      setGeneratedContent('');
                      setFormData({});
                    }}
                    className="flex items-center gap-2"
                  >
                    <Edit3 className="h-4 w-4" />
                    Nový obsah
                  </Button>
                </div>
              )}
            </div>
            
            <Card className="min-h-[400px]">
              <CardContent className="p-4">
                {isGenerating ? (
                  <AILoadingAnimation type={type} currentStep={loadingStep} />
                ) : showResult ? (
                  <div className="space-y-4">
                    {/* Success header */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                      <div className="flex items-center gap-2">
                        <Check className="h-5 w-5 text-green-600" />
                        <span className="font-medium text-green-800">Obsah úspěšně vygenerován!</span>
                      </div>
                      <p className="text-sm text-green-700 mt-1">
                        Váš {title.toLowerCase()} je připraven k použití
                      </p>
                    </div>
                    
                    {/* Generated content */}
                    <div className="bg-white border rounded-lg p-4 max-h-[300px] overflow-y-auto">
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {generatedContent}
                      </div>
                    </div>
                    
                    {/* Action buttons */}
                    <div className="flex gap-2 pt-2">
                      <Button
                        onClick={copyToClipboard}
                        className="flex-1"
                        disabled={isCopied}
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-4 w-4 mr-2" />
                            Zkopírováno
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 mr-2" />
                            Kopírovat vše
                          </>
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setShowResult(false);
                          setGeneratedContent('');
                        }}
                        className="flex items-center gap-2"
                      >
                        <Edit3 className="h-4 w-4" />
                        Upravit nastavení
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    <div className="text-center space-y-3">
                      <Sparkles className="h-12 w-12 mx-auto text-gray-400" />
                      <p className="font-medium">Připraveno k generování</p>
                      <p className="text-sm">Vyplňte formulář a klikněte na "Vygenerovat obsah"</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}; 