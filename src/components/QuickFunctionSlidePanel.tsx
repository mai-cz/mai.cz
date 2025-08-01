import React, { useState, useEffect, useCallback, useMemo } from 'react';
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
  Play, RotateCcw, RefreshCw, Car, Coins
} from 'lucide-react';
import { toast } from './ui/use-toast';
import { supabase } from '../lib/supabase';
import { useErrorHandler } from '@/hooks/useErrorHandler';
import { commonThemeClasses, themeColors, modalClasses, getStatusIconClass } from '@/lib/theme-colors';
import { renderFormFieldsByType, validateFormFieldsByType } from './quick-functions/form-fields';
import { getFunctionById } from './quick-functions/registry';
import { markdownToHtml } from '@/utils/markdown';
import VehiclePlatformPreview from './VehiclePlatformPreview';
import { 
  createVehicleListing, 
  updateVehicleListingContent, 
  uploadVehicleImages,
  extractVehicleInfo,
  filesToBase64,
  VehicleListing
} from '../utils/vehicleListings';
import {
  filesToBase64Compressed,
  validateImageLimits
} from '../utils/imageUtils';
import { useCredits } from '@/hooks/use-credits';
import { InsufficientCreditsModal } from './credits/InsufficientCreditsModal';

// Professional loading animation component with auto/moto specific animation
const AILoadingAnimation: React.FC<{ type: string; currentStep: number }> = ({ type, currentStep }) => {
  // Check if this is auto/moto category function
  const isAutoMoto = [
    'vehicle-listing', 'technical-description', 'pricing-estimation', 
    'buyer-inquiry', 'service-communication', 'insurance-claims',
    'service-reports', 'warranty-docs', 'finance-offers', 
    'safety-inspections', 'seasonal-campaigns', 'legal-contracts',
    'follow-up-communication'
  ].includes(type);

  const steps = isAutoMoto ? [
    { icon: Brain, text: "Analyzuji vozidlo a požadavek...", color: "text-blue-500" },
    { icon: Car, text: "Aplikuji automotive AI...", color: "text-purple-500" },
    { icon: MessageSquare, text: "Generuji obsah...", color: "text-green-500" },
    { icon: Edit3, text: "Optimalizuji pro trh...", color: "text-orange-500" },
    { icon: Eye, text: "Kontroluji a finalizuji...", color: "text-cyan-500" }
  ] : [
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
        {isAutoMoto ? (
          // Special zen car/motorcycle animation for auto/moto category
          <div className="relative w-20 h-20">
            {/* Outer zen circle */}
            <div className="w-20 h-20 border-2 border-slate-200 dark:border-slate-700 rounded-full opacity-30"></div>
            {/* Animated circle */}
            <div className="absolute top-0 left-0 w-20 h-20 border-2 border-blue-400 dark:border-blue-500 rounded-full animate-spin border-t-transparent"></div>
            {/* Inner car icon with zen animation */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Car className="w-6 h-6 text-blue-500 dark:text-blue-400 animate-pulse" />
            </div>
            {/* Zen dots around */}
            <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-slate-400 dark:bg-slate-500 rounded-full animate-ping delay-75"></div>
            <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-slate-400 dark:bg-slate-500 rounded-full animate-ping delay-150"></div>
            <div className="absolute left-1 top-1/2 transform -translate-y-1/2 w-1 h-1 bg-slate-400 dark:bg-slate-500 rounded-full animate-ping delay-300"></div>
            <div className="absolute right-1 top-1/2 transform -translate-y-1/2 w-1 h-1 bg-slate-400 dark:bg-slate-500 rounded-full animate-ping delay-500"></div>
          </div>
        ) : (
          // Default animation for other categories
          <div className="relative">
            <div className="w-20 h-20 border-4 border-border rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-primary rounded-full animate-spin border-t-transparent"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Zap className={`w-6 h-6 ${modalClasses.loadingSpinner} animate-pulse`} />
            </div>
          </div>
        )}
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
          {isAutoMoto && type === 'pricing-estimation' && 'Analyzuji cenu a stav vozidla pomocí AI'}
          {isAutoMoto && type === 'vehicle-listing' && 'Vytvářím atraktivní inzerát vozidla'}
          {isAutoMoto && type === 'technical-description' && 'Připravuji odborný technický popis'}
          {isAutoMoto && !['pricing-estimation', 'vehicle-listing', 'technical-description'].includes(type) && 'Generuji automotive obsah pomocí AI'}
          {!isAutoMoto && !['email', 'linkedin-post', 'sms-message', 'newsletter', 'ad-image-generator'].includes(type) && 'Generuji váš obsah pomocí AI'}
        </p>
        <p className={`text-xs ${modalClasses.contentMuted}`}>
          {isAutoMoto ? 'Specializované AI modely pro automotive sektor' : 'Využíváme nejmodernější AI modely pro optimální výsledky'}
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
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [hasGenerated, setHasGenerated] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  
  // Vehicle platform preview state
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedPreviewListing, setSelectedPreviewListing] = useState<any>(null);
  const [previewVehicleInfo, setPreviewVehicleInfo] = useState<any>(null);
  
  // Add state for vehicle listing persistence
  const [currentListingId, setCurrentListingId] = useState<string | null>(null);
  
  // Credits system
  const { hasCredits, deductCredits, formatCreditsAsCurrency } = useCredits();
  const [showInsufficientCreditsModal, setShowInsufficientCreditsModal] = useState(false);
  const [savedListing, setSavedListing] = useState<VehicleListing | null>(null);
  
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
      setGeneratedContent('');
      setHasGenerated(false);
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

  const handleInputChange = useCallback((field: string, value: string | boolean | File) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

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

  // Helper function to convert File objects to URLs
  const getImageUrls = useCallback((files: FileList | File[] | null): string[] => {
    if (!files) return [];
    const fileArray = Array.isArray(files) ? files : Array.from(files);
    return fileArray.map(file => URL.createObjectURL(file));
  }, []);

  // Cleanup URLs when component unmounts or modal closes
  useEffect(() => {
    return () => {
      if (selectedPreviewListing?.vehicleImages) {
        selectedPreviewListing.vehicleImages.forEach((url: string) => {
          URL.revokeObjectURL(url);
        });
      }
    };
  }, [selectedPreviewListing]);

  // Handle preview modal opening for vehicle listings
  useEffect(() => {
    if (type !== 'vehicle-listing') return;
    
    const handlePreviewClick = (event: Event) => {
      const target = event.target as HTMLElement;
      const previewButton = target.closest('.preview-button') as HTMLElement;
      
      if (previewButton) {
        event.preventDefault();
        event.stopPropagation();
        
        try {
          const listingData = previewButton.getAttribute('data-listing');
          const platform = previewButton.getAttribute('data-platform');
          
                     if (listingData && platform) {
             const listing = JSON.parse(listingData.replace(/&apos;/g, "'"));
             
             // Extract vehicle info from form data
             const vehicleBasics = formData.vehicleBasics as string || '';
             const price = formData.price as string || '';
             const condition = formData.vehicleCondition as string || '';
             
             // Simple parsing
             const parts = vehicleBasics.split(/[\s,]+/);
             const brand = parts[0] || 'Vozidlo';
             const model = parts[1] || '';
             const year = parts.find(part => /^\d{4}$/.test(part)) || '';
             
             const vehicleInfo = {
               brand,
               model,
               year,
               price,
               condition,
               vehicleType: 'osobní automobil'
             };
             
             // Get vehicle images from form data
             const vehicleImages = getImageUrls(formData.vehicleImages as unknown as FileList | null);
             
             setSelectedPreviewListing({...listing, vehicleImages});
             setPreviewVehicleInfo(vehicleInfo);
             setShowPreviewModal(true);
          }
        } catch (error) {
          console.error('Error opening preview:', error);
          toast({
            title: "Chyba",
            description: "Nepodařilo se otevřít náhled",
            variant: "destructive",
          });
        }
      }
    };

    // Add event listener to the document
    document.addEventListener('click', handlePreviewClick);
    
    return () => {
      document.removeEventListener('click', handlePreviewClick);
    };
     }, [type, formData, toast, getImageUrls]);

  const simulateLoadingSteps = () => {
    const steps = [0, 1, 2, 3, 4];
    const stepDuration = 800;
    
    steps.forEach((step, index) => {
      setTimeout(() => {
        setLoadingStep(step);
      }, index * stepDuration);
    });
  };

  // Format vehicle listing response into displayable content
  const formatVehicleListingResponse = (result: any) => {
    const { vehicleInfo, imageAnalysis, platformListings } = result;
    
    let html = `<div class="space-y-8">`;
    
    // Vehicle Overview Section
    html += `
      <div class="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
        <h2 class="text-2xl font-bold mb-4 text-blue-900 dark:text-blue-100">🚗 Přehled vozidla</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p class="text-sm text-slate-600 dark:text-slate-400">Vozidlo</p>
            <p class="font-semibold text-slate-900 dark:text-slate-100">${vehicleInfo.brand} ${vehicleInfo.model} ${vehicleInfo.year || ''}</p>
          </div>
          <div>
            <p class="text-sm text-slate-600 dark:text-slate-400">Cena</p>
            <p class="font-semibold text-green-600 dark:text-green-400">${vehicleInfo.price}</p>
          </div>
          <div>
            <p class="text-sm text-slate-600 dark:text-slate-400">Stav</p>
            <p class="font-semibold text-slate-900 dark:text-slate-100">${vehicleInfo.condition}</p>
          </div>
          <div>
            <p class="text-sm text-slate-600 dark:text-slate-400">Typ</p>
            <p class="font-semibold text-slate-900 dark:text-slate-100">${vehicleInfo.vehicleType}</p>
          </div>
        </div>
      </div>
    `;

    // AI Analysis Section (if available)
    if (imageAnalysis && imageAnalysis.confidence > 0) {
      html += `
        <div class="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
          <h2 class="text-xl font-bold mb-4 text-purple-900 dark:text-purple-100">🤖 AI Analýza fotografií</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-slate-600 dark:text-slate-400">Detekce</p>
              <p class="font-semibold text-slate-900 dark:text-slate-100">${imageAnalysis.brand} ${imageAnalysis.model}</p>
            </div>
            <div>
              <p class="text-sm text-slate-600 dark:text-slate-400">Spolehlivost</p>
              <p class="font-semibold text-blue-600 dark:text-blue-400">${imageAnalysis.confidence}%</p>
            </div>
          </div>
          ${imageAnalysis.highlights?.length > 0 ? `
            <div class="mt-4">
              <p class="text-sm text-slate-600 dark:text-slate-400 mb-2">Pozitiva</p>
              <div class="flex flex-wrap gap-2">
                ${imageAnalysis.highlights.map(h => `<span class="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-1 rounded text-sm">${h}</span>`).join('')}
              </div>
            </div>
          ` : ''}
          ${imageAnalysis.estimatedValue ? `
            <div class="mt-4">
              <p class="text-sm text-slate-600 dark:text-slate-400">AI odhad hodnoty</p>
              <p class="font-semibold text-green-600 dark:text-green-400">${imageAnalysis.estimatedValue}</p>
            </div>
          ` : ''}
        </div>
      `;
    }

    // Platform Listings Section
    html += `
      <div class="space-y-6">
        <h2 class="text-2xl font-bold text-slate-900 dark:text-slate-100">📱 Inzeráty pro jednotlivé platformy</h2>
    `;

    Object.entries(platformListings).forEach(([platform, listing]: [string, any]) => {
      const platformColors = {
        'sauto': 'from-blue-50 to-cyan-50 border-blue-200 dark:from-blue-900/20 dark:to-cyan-900/20 dark:border-blue-800',
        'tipcars': 'from-orange-50 to-red-50 border-orange-200 dark:from-orange-900/20 dark:to-red-900/20 dark:border-orange-800',
        'facebook': 'from-indigo-50 to-blue-50 border-indigo-200 dark:from-indigo-900/20 dark:to-blue-900/20 dark:border-indigo-800',
        'bazos': 'from-green-50 to-emerald-50 border-green-200 dark:from-green-900/20 dark:to-emerald-900/20 dark:border-green-800'
      };
      
      const color = platformColors[platform] || 'from-gray-50 to-slate-50 border-gray-200 dark:from-gray-900/20 dark:to-slate-900/20 dark:border-gray-800';
      
      html += `
        <div class="bg-gradient-to-r ${color} p-6 rounded-lg border" data-platform="${platform}">
          <div class="flex justify-between items-start mb-4">
            <h3 class="text-lg font-semibold text-slate-900 dark:text-slate-100">${listing.platform}</h3>
            <div class="flex items-center gap-3">
              <div class="text-sm text-slate-500 dark:text-slate-400">
                ${listing.metadata.charCount}/${listing.metadata.maxChars} znaků
              </div>
              <button 
                class="preview-button px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors flex items-center gap-1"
                data-platform="${platform}"
                data-listing='${JSON.stringify(listing).replace(/'/g, '&apos;')}'
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
                Náhled
              </button>
            </div>
          </div>
          <div class="p-4 rounded border border-gray-200 dark:border-gray-700">
            <div class="prose prose-sm max-w-none dark:prose-invert text-slate-700 dark:text-slate-300">${markdownToHtml(listing.content)}</div>
          </div>
          <div class="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Cílová skupina: ${listing.metadata.audience} • Tón: ${listing.metadata.tone}
          </div>
        </div>
      `;
    });

    html += `
        </div>
        <div class="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
          <h3 class="text-lg font-semibold mb-3 text-emerald-900 dark:text-emerald-100">💡 Profesionální doporučení</h3>
          <ul class="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li>✅ Použijte kvalitní fotografie z více úhlů</li>
            <li>✅ Zveřejněte inzeráty v pracovní dny dopoledne</li>
            <li>✅ Odpovídejte na dotazy rychle a profesionálně</li>
            <li>✅ Buďte transparentní ohledně stavu vozidla</li>
            <li>✅ Připravte si všechny dokumenty předem</li>
          </ul>
        </div>
      </div>
    `;

    return html;
  };

  const generateContent = async (isRegenerate = false) => {
    // Získej informace o funkci pro kredity
    const currentFunction = getFunctionById(type);
    const requiredCredits = currentFunction?.creditCost || 5; // Defaultní cena 5 kreditů
    
    // Zkontroluj dostatek kreditů před spuštěním
    if (!hasCredits(requiredCredits)) {
      setShowInsufficientCreditsModal(true);
      return;
    }

    setIsGenerating(true);
    if (isRegenerate) {
      setIsRegenerating(true);
    }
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
      let enhancedFormData = {
        ...formData,
        dataContext
      };

      // Special processing for vehicle-listing function
      if (type === 'vehicle-listing') {
        // Handle image conversion and database persistence
        let base64Images: string[] = [];
        let listingId = currentListingId;

        // Convert File objects to base64 for API
        if (formData.vehicleImages) {
          try {
            const imageFiles = formData.vehicleImages as unknown as FileList;
            base64Images = await filesToBase64(imageFiles);
            
            // Create or update vehicle listing in database first
            if (!listingId) {
              const vehicleData = extractVehicleInfo(formData);
              const newListing = await createVehicleListing(vehicleData);
              listingId = newListing.id;
              setCurrentListingId(listingId);
              setSavedListing(newListing);
              
              // Upload images to Supabase Storage
              if (imageFiles.length > 0) {
                const uploadedImages = await uploadVehicleImages(Array.from(imageFiles), listingId);
                console.log(`Uploaded ${uploadedImages.length} images to storage`);
              }
            }
          } catch (error) {
            console.error('Error handling images:', error);
          }
        }

        // Convert checkbox object to array of selected platforms
        const platformsObj = formData.targetPlatforms as unknown as Record<string, boolean>;
        const selectedPlatforms = Object.entries(platformsObj)
          .filter(([_, selected]) => selected)
          .map(([platform, _]) => platform);
        
        enhancedFormData = {
          ...enhancedFormData,
          targetPlatforms: selectedPlatforms,
          productPhotos: base64Images, // Add base64 images for AI analysis
          saveToDatabase: true, // Enable database persistence
          listingId: listingId // Pass listing ID for updates
        } as any;
        
        console.log('Vehicle listing platforms:', selectedPlatforms);
        console.log('Database listing ID:', listingId);
      }

      // Special processing for pricing-estimation function with photos
      if (type === 'pricing-estimation' && formData.analysisMethod === 'photos' && formData.productPhotos) {
        try {
          const imageFiles = formData.productPhotos as unknown as FileList | File[];
          const fileArray = Array.from(imageFiles);
          
          // Validate image limits
          const validation = validateImageLimits(fileArray);
          if (!validation.valid) {
            throw new Error(validation.message);
          }
          
          // Compress and convert to base64
          const base64Images = await filesToBase64Compressed(fileArray, {
            maxWidth: 1920,
            maxHeight: 1440,
            quality: 0.8,
            maxFileSize: 10 * 1024 * 1024 // 10MB per image
          });
          
          enhancedFormData = {
            ...enhancedFormData,
            productPhotos: base64Images // Add compressed base64 images for AI vision analysis
          } as any;
          
          console.log(`Pricing estimation: Compressed and converted ${base64Images.length} images to base64 for AI analysis`);
        } catch (error) {
          console.error('Error processing images for pricing estimation:', error);
          toast({
            title: "Chyba při zpracování obrázků",
            description: error instanceof Error ? error.message : "Nepodařilo se zpracovat obrázky",
            variant: "destructive",
          });
          setIsGenerating(false);
          setIsRegenerating(false);
          return;
        }
      }

      // List of functions that don't have edge implementations yet
      const unimplementedFunctions = new Set([
        // AI nástroje bez implementace
        'logo-generator', 'language-translation', 'audio-transcription', 
        'presentation-maker', 'video-transcription',
        
        // E-shopař funkce bez implementace  
        'audit-eshop', 'analyza-produktu', 'ai-chatbot', 'eshop-automatic-responses',
        'eshop-newsletter', 'faq-generator', 'product-reviews-response', 
        'return-exchange-email', 'cross-sell-recommendations',
        
        // Bazaristi funkce bez implementace
        'bazos-sbazar-ad', 'facebook-marketplace', 'pricing-negotiation',
        'photo-description-guide', 'buyer-inquiry-responses',
        
        // Markeťáci funkce bez implementace
        'facebook-instagram-ads', 'google-ads-copy', 'email-marketing-campaign',
        'marketer-automatic-responses', 'influencer-outreach', 'brand-messaging',
        
        // Realiťáci funkce bez implementace  
        'property-listing', 'property-presentation', 'automatic-responses',
        'client-communication', 'market-analysis', 'email-follow-up',
        
        // Auto-moto funkce bez implementace
        'insurance-claims', 'finance-offers', 'service-reports', 'legal-contracts',
        'warranty-docs', 'safety-inspections', 'follow-up-communication',
        'seasonal-campaigns', 'buyer-inquiry', 'technical-description',
        'service-communication',
        
        // Freelanceři funkce bez implementace
        'project-proposal', 'freelancer-automatic-responses', 'freelancer-communication',
        'time-estimation', 'invoicing', 'portfolio-presentation',
        
        // Podnikatelé funkce bez implementace
        'business-plany', 'investor-pitche', 'financni-analyzy',
        'marketing-strategie', 'team-komunikace',
        
        // Studenti funkce bez implementace
        'text-summary', 'essay-paper', 'presentation', 'study-plan'
      ]);

      // Check if current function is unimplemented
      console.log('Checking function:', type, 'Is unimplemented:', unimplementedFunctions.has(type));
      if (unimplementedFunctions.has(type)) {
        // Show "Připravujeme" message instead of trying to call edge function
        setTimeout(() => {
          setGeneratedContent(`
            <div class="text-center p-8 bg-gradient-to-br from-primary/10 to-primary/20 rounded-2xl border border-border/30">
              <div class="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg class="w-8 h-8 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-foreground mb-4">
                Připravujeme pro vás
              </h3>
              <p class="text-muted-foreground leading-relaxed mb-6">
                Tato funkce je aktuálně ve vývoji. Brzy bude k dispozici s nejmodernějšími AI technologiemi pro nejlepší výsledky.
              </p>
              <div class="bg-white/50 dark:bg-white/5 rounded-xl p-4 border border-border/30">
                <div class="flex items-center justify-center gap-2 text-primary">
                  <Lightbulb className="w-4 h-4" />
                  <span className="font-medium text-sm">
                    Mezitím můžete využít naše ostatní rychlé funkce
                  </span>
                </div>
              </div>
            </div>
          `);
          setHasGenerated(true);
          
          toast({
            title: "🚀 Připravujeme pro vás",
            description: "Tato funkce bude brzy k dispozici",
          });
        }, 3000); // Show loading for 3 seconds to maintain UX consistency
        
        setTimeout(() => {
          setIsGenerating(false);
          setIsRegenerating(false);
        }, 3200);
        
        return;
      }

      // Map function IDs to edge function names
      const functionIdToEdgeFunctionMap: Record<string, string> = {
        'buyer-inquiry-response': 'buyer-inquiry-responses',
        'technical-description': 'technical-descriptions',
        'vehicle-listing': 'vehicle-listing',
        'pricing-estimation': 'pricing-estimation',
        // Default mapping for other functions (function ID = edge function name)
      };
      
      const edgeFunctionName = functionIdToEdgeFunctionMap[type] || type;
      
      const response = await fetch(`https://rfqtmyzhzfibmtxuzgpl.supabase.co/functions/v1/quick-function-${edgeFunctionName}`, {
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
      
      if (result.success) {
        // Handle different response formats based on function type
        let content = result.content;
        
        // Special handling for vehicle-listing function
        if (type === 'vehicle-listing' && result.platformListings) {
          content = formatVehicleListingResponse(result);
          
          // Update local state with returned listing ID
          if (result.listingId) {
            setCurrentListingId(result.listingId);
          }
        }
        
        if (content) {
          // Po úspěšném vygenerování odeči kredity
          const creditResult = await deductCredits(
            requiredCredits,
            type,
            `Použití funkce: ${title}`
          );

          if (!creditResult.success) {
            console.warn('Nepodařilo se odečíst kredity:', creditResult.error);
            // Pokračuj i když se nepodařilo odečíst kredity (už máme vygenerovaný obsah)
          }

          setTimeout(() => {
            setGeneratedContent(content);
            setHasGenerated(true);
            saveToHistory(content);
            
            if (onContentGenerated) {
              onContentGenerated();
            }
            
            toast({
              title: "Úspěch! 🎉",
              description: isRegenerate ? "Obsah byl aktualizován a uložen" : "Obsah byl úspěšně vygenerován a uložen",
            });
          }, 4000);
        } else {
          throw new Error('Nepodařilo se získat obsah z odpovědi');
        }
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
        setIsRegenerating(false);
      }, 4200);
    }
  };

  const copyToClipboard = useCallback(() => {
    navigator.clipboard.writeText(generatedContent);
    toast({
      title: "Zkopírováno!",
      description: "Obsah byl zkopírován do schránky",
    });
  }, [generatedContent]);

  const openInNewPage = useCallback(() => {
    const resultId = currentListingId || Date.now().toString();
    
    // Prepare input data for result page - exclude File objects but include metadata
    let sanitizedInputData: any = { ...formData };
    
    // For vehicle listings, replace File objects with count and add listing info
    if (type === 'vehicle-listing' && formData.vehicleImages) {
      const imageFiles = formData.vehicleImages as unknown as FileList | null;
      sanitizedInputData = {
        ...formData,
        vehicleImages: undefined, // Remove File objects
        vehicleImagesCount: imageFiles ? imageFiles.length : 0,
        listingId: currentListingId, // Add database listing ID
        hasPersistentData: !!currentListingId
      };
    }
    
    const params = new URLSearchParams({
      content: generatedContent,
      title: title,
      type: type,
      id: resultId,
      inputData: encodeURIComponent(JSON.stringify(sanitizedInputData))
    });
    
    navigate(`/quick-function-result/${resultId}?${params.toString()}`);
    onClose();
  }, [generatedContent, title, type, navigate, onClose, formData, currentListingId]);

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
    // Nejprve zkusíme nový modularizovaný systém
    const modularFormFields = renderFormFieldsByType(type, formData, handleInputChange);
    if (modularFormFields) {
      return modularFormFields;
    }
    
    // Fallback na původní switch pro funkce, které ještě nejsou refactorovány
    switch (type) {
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
    // Nejprve zkusíme nový modularizovaný validační systém
    const modularValidation = validateFormFieldsByType(type, formData);
    if (modularValidation !== false) {
      return modularValidation;
    }
    
    // Fallback na původní validace pro funkce, které ještě nejsou refactorovány
    switch (type) {
      case 'facebook':
      case 'instagram':
      case 'newsletter':
      case 'blog':
        return formData.topic;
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
      case 'vehicle-listing':
        return formData.vehicleBasics && formData.price && formData.vehicleCondition;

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
      
      {/* Main Modal */}
      <div className={`relative w-full max-w-5xl max-h-[90vh] ${modalClasses.panel} transition-all duration-500 ease-in-out ${
        isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        {/* Header */}
        <div className={`${modalClasses.header} rounded-t-2xl border-b`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-xl overflow-hidden bg-muted/50 border-border shadow-sm border flex items-center justify-center shrink-0">
                {(() => {
                  const functionData = getFunctionById(type);
                  const functionImage = functionData?.image;
                  return functionImage ? (
                    <img 
                      src={functionImage} 
                      alt={title}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        const fallback = target.nextElementSibling as HTMLElement;
                        target.style.display = 'none';
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                  ) : null;
                })()}
                <div className={`text-muted-foreground ${(() => {
                  const functionData = getFunctionById(type);
                  return functionData?.image ? 'hidden' : 'flex';
                })()} items-center justify-center h-full w-full`}>
                  {icon}
                </div>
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
                  {(() => {
                    const currentFunction = getFunctionById(type);
                    const creditCost = currentFunction?.creditCost || 5;
                    return (
                      <div className="flex items-center gap-1 px-2 py-1 bg-amber-100 dark:bg-amber-900/50 rounded-md">
                        <Coins className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                        <span className="text-xs text-amber-700 dark:text-amber-300 font-medium">
                          {creditCost} kreditů
                        </span>
                      </div>
                    );
                  })()}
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

        {/* Content - Check for unimplemented functions first */}
        {(() => {
          const unimplementedFunctions = new Set([
            // AI nástroje bez implementace
            'logo-generator', 'language-translation', 'audio-transcription', 
            'presentation-maker', 'video-transcription',
            
            // E-shopař funkce bez implementace  
            'audit-eshop', 'analyza-produktu', 'ai-chatbot', 'eshop-automatic-responses',
            'eshop-newsletter', 'faq-generator', 'product-reviews-response', 
            'return-exchange-email', 'cross-sell-recommendations',
            
            // Bazaristi funkce bez implementace
            'bazos-sbazar-ad', 'facebook-marketplace', 'pricing-negotiation',
            'photo-description-guide', 'buyer-inquiry-responses',
            
            // Markeťáci funkce bez implementace
            'facebook-instagram-ads', 'google-ads-copy', 'email-marketing-campaign',
            'marketer-automatic-responses', 'influencer-outreach', 'brand-messaging',
            
            // Realiťáci funkce bez implementace  
            'property-listing', 'property-presentation', 'automatic-responses',
            'client-communication', 'market-analysis', 'email-follow-up',
            
            // Auto-moto funkce bez implementace
            'insurance-claims', 'finance-offers', 'service-reports', 'legal-contracts',
            'warranty-docs', 'safety-inspections', 'follow-up-communication',
            'seasonal-campaigns', 'buyer-inquiry', 'technical-description',
            'service-communication',
            
            // Freelanceři funkce bez implementace
            'project-proposal', 'freelancer-automatic-responses', 'freelancer-communication',
            'time-estimation', 'invoicing', 'portfolio-presentation',
            
            // Podnikatelé funkce bez implementace
            'business-plany', 'investor-pitche', 'financni-analyzy',
            'marketing-strategie', 'team-komunikace',
            
            // Studenti funkce bez implementace
            'text-summary', 'essay-paper', 'presentation', 'study-plan'
          ]);

          if (unimplementedFunctions.has(type)) {
            return (
              <div className="p-8 flex items-center justify-center min-h-[60vh]">
                <div className="text-center max-w-lg mx-auto">
                  <div className="bg-gradient-to-br from-primary/10 to-primary/20 dark:from-primary/20 dark:to-primary/30 rounded-2xl p-8 border border-border/30">
                    <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Sparkles className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      Připravujeme pro vás
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      Tato funkce je aktuálně ve vývoji. Brzy bude k dispozici s nejmodernějšími AI technologiemi pro nejlepší výsledky.
                    </p>
                    <div className="bg-white/50 dark:bg-white/5 rounded-xl p-4 border border-border/30">
                      <div className="flex items-center justify-center gap-2 text-primary">
                        <Lightbulb className="w-4 h-4" />
                        <span className="font-medium text-sm">
                          Mezitím můžete využít naše ostatní rychlé funkce
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          // Return normal form for implemented functions
          return (
            <div className="flex h-full max-h-[calc(90vh-8rem)]">
              {/* Left Side - Form (50%) */}
              <div className="flex-1 flex flex-col border-r border-border bg-muted/20 dark:bg-muted/10 relative">
            {/* Form Content - Scrollable */}
            <div className={`${modalClasses.content} overflow-y-auto flex-1`}>
              <div className="p-6 space-y-8">
                {/* Form Fields */}
                <div className={modalClasses.section}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white text-sm font-semibold">
                      1
                    </div>
                    <div>
                      <h3 className={modalClasses.sectionTitle}>Nastavení obsahu</h3>
                      <p className="text-xs text-muted-foreground">Vyplňte požadované údaje</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    {renderFormFields()}
                  </div>
                </div>

                {/* Data Integration Section */}
                <div className={modalClasses.section}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className={`${modalClasses.sectionTitle} flex items-center gap-2`}>
                      <Database className={`h-4 w-4 ${getStatusIconClass('info')}`} />
                      Vaše data (volitelné)
                    </h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowDataSelector(!showDataSelector)}
                      className={`${modalClasses.buttonSecondary} flex items-center gap-2 h-8 px-3`}
                    >
                      <Plus className="h-3 w-3" />
                      {selectedData.length > 0 ? `Vybráno ${selectedData.length}` : 'Vybrat'}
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

                  {showDataSelector && (
                    <Card className={modalClasses.sidebarSection}>
                      <CardContent className="p-4 space-y-4">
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
                                    className={`flex items-center gap-2 p-2 rounded cursor-pointer transition-colors ${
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
                                    className={`flex items-center gap-2 p-2 rounded cursor-pointer transition-colors ${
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
                                    className={`flex items-center gap-2 p-2 rounded cursor-pointer transition-colors ${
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
                </div>
              </div>
            </div>

            {/* Form Footer */}
            <div className={`${modalClasses.footer} border-t`}>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={onClose}
                  className={`${modalClasses.buttonSecondary} flex-1 h-12`}
                >
                  Zrušit
                </Button>
                <Button 
                  onClick={() => generateContent(false)}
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
            
            {/* Animated Arrow - pouze na desktop */}
            <div className="hidden lg:flex absolute -right-4 top-1/2 transform -translate-y-1/2 z-10">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-500 rounded-full shadow-lg">
                <ArrowRight className="w-4 h-4 text-white animate-pulse" />
              </div>
            </div>
          </div>

          {/* Right Side - Output (50%) */}
          <div className="flex-1 flex flex-col">
            {/* Output Header - Minimální výška */}
            <div className="bg-background/95 backdrop-blur-sm border-b border-border px-6 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500 text-white text-sm font-semibold">
                    2
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-foreground/90">
                      {hasGenerated ? 'Vygenerovaný obsah' : 'Náhled výsledku'}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {hasGenerated ? 'Hotový výstup k použití' : 'Výsledek se zobrazí zde'}
                    </p>
                  </div>
                </div>
                {hasGenerated && (
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => generateContent(true)}
                      disabled={isGenerating || !hasRequiredFields()}
                      className={`${modalClasses.buttonSecondary} flex items-center gap-2 h-8 px-3`}
                    >
                      {isRegenerating ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <RefreshCw className="h-3 w-3" />
                      )}
                      Aktualizovat
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={copyToClipboard}
                      className={`${modalClasses.buttonSecondary} flex items-center gap-2 h-8 px-3`}
                    >
                      <Copy className="h-3 w-3" />
                      Kopírovat
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Output Content */}
            <div className="flex-1 overflow-y-auto">
              {isGenerating ? (
                <div className="h-full">
                  <AILoadingAnimation type={type} currentStep={loadingStep} />
                </div>
              ) : hasGenerated ? (
                                  <div className="p-6">
                  <div className={`${modalClasses.section} h-full`}>
                    <div className="prose prose-sm max-w-none dark:prose-invert">
                      <div 
                        className="break-words"
                        dangerouslySetInnerHTML={{ __html: generatedContent }}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full p-6">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                      <Eye className={`h-6 w-6 ${modalClasses.contentMuted}`} />
                    </div>
                    <div>
                      <h4 className={`text-lg font-semibold ${modalClasses.contentText} mb-2`}>
                        Vyplňte formulář a vygenerujte obsah
                      </h4>
                      <p className={`text-sm ${modalClasses.contentMuted} max-w-sm mx-auto leading-relaxed`}>
                        Výsledek se zobrazí zde hned po kliknutí na "Vygenerovat obsah". 
                        Můžete pak formulář upravit a obsah aktualizovat.
                      </p>
                    </div>
                    <div className="flex items-center justify-center gap-2 pt-2">
                      <div className="w-2 h-2 bg-primary/30 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-primary/50 rounded-full animate-pulse delay-100"></div>
                      <div className="w-2 h-2 bg-primary/70 rounded-full animate-pulse delay-200"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Output Footer */}
            {hasGenerated && (
              <div className={`${modalClasses.footer} border-t`}>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={openInNewPage}
                    className="flex-1 h-12 flex items-center gap-2 border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200 transition-all duration-200 font-medium"
                  >
                    <ArrowRight className="h-4 w-4" />
                    Přejít do detailu
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
          );
        })()}
      </div>

      {/* Vehicle Platform Preview Modal */}
      {showPreviewModal && selectedPreviewListing && previewVehicleInfo && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50"
            onClick={() => setShowPreviewModal(false)}
          />
          
          {/* Modal */}
          <div className="relative w-full max-w-6xl max-h-[90vh] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded text-white flex items-center justify-center font-bold text-sm">
                  {selectedPreviewListing.platform.charAt(0).toUpperCase()}
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Náhled na {selectedPreviewListing.platform}
                </h2>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPreviewModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
                             <div className="flex justify-center">
                 <VehiclePlatformPreview 
                   listing={selectedPreviewListing}
                   vehicleInfo={previewVehicleInfo}
                   vehicleImages={selectedPreviewListing?.vehicleImages || []}
                   onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                 />
               </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Insufficient Credits Modal */}
      <InsufficientCreditsModal
        isOpen={showInsufficientCreditsModal}
        onClose={() => setShowInsufficientCreditsModal(false)}
        requiredCredits={getFunctionById(type)?.creditCost || 5}
        functionName={title}
      />
    </div>
  );
}; 