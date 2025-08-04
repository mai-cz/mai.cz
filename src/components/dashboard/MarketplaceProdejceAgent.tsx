import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useToast } from '@/hooks/use-toast';
import { useCredits } from '@/hooks/use-credits';
import { useMarketplaceHistory } from '@/hooks/useMarketplaceHistory';
import { supabase } from '@/lib/supabase';
import { 
  Globe, Upload, ImageIcon, Link2, Eye, MessageSquare, 
  Play, Download, Copy, Calendar, Loader2, CheckCircle, AlertCircle,
  Clock, TrendingUp, Target, Lightbulb, History, Trash2, Sparkles, ChevronDown
} from 'lucide-react';
import { 
  MarketplaceAnalysis, 
  MarketplaceAgentConfig
} from '@/types/marketplace-prodejce';
import { 
  getPlatformDisplayName, 
  getPlatformIcon, 
  getPlatformType 
} from '@/utils/marketplacePlatforms';
import { 
  parseProductData, 
  extractProductName, 
  extractProductDescription 
} from '@/utils/marketplaceDataUtils';
import { renderProgressIndicator } from '@/utils/marketplaceProgress';
import { HistoryTab } from './marketplace/HistoryTab';
import InputTab from './marketplace/InputTab';
import ConfigurationTab from './marketplace/ConfigurationTab';
import AnalysisTab from './marketplace/AnalysisTab';
import ResultsTab from './marketplace/ResultsTab';

// Import new modular components
import {
  MarketplaceScraper,
  MarketplaceImageUploader,
  MarketplaceImageAnalyzer,
  MarketplaceAgentConfigManager,
  MarketplaceGenerationModule,
  type ScrapingProgress,
  type ImageUploadProgress,
  type ImageAnalysisProgress
} from '@/modules/marketplace';
import { saveMarketplacePosts, getMarketplacePostsByAnalysis } from '@/utils/marketplaceSharedPosts';
import { useAuth } from '@/hooks/use-auth';
import { useLocation } from 'react-router-dom';

interface MarketplaceProdejceAgentProps {
  agentSlug: string;
  onBack: () => void;
}

interface UploadedImage {
  file?: File;
  url?: string;
  filename: string;
  uploading?: boolean;
  uploaded?: boolean;
}

const MarketplaceProdejceAgent: React.FC<MarketplaceProdejceAgentProps> = ({ agentSlug, onBack }) => {
  const [activeTab, setActiveTab] = useState('input');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingContent, setIsGeneratingContent] = useState(false);
  const [productUrl, setProductUrl] = useState('');
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [analysisResults, setAnalysisResults] = useState<MarketplaceAnalysis | null>(null);
  const [currentAnalysisId, setCurrentAnalysisId] = useState<string | null>(null);

  // Progress states for different modules
  const [scrapingProgress, setScrapingProgress] = useState<ScrapingProgress | null>(null);
  const [uploadProgress, setUploadProgress] = useState<ImageUploadProgress[]>([]);
  const [analysisProgress, setAnalysisProgress] = useState<ImageAnalysisProgress | null>(null);

  // Module instances
  const [scraper] = useState(() => new MarketplaceScraper(setScrapingProgress));
  const [imageUploader] = useState(() => new MarketplaceImageUploader((progress) => {
    setUploadProgress(prev => {
      const updated = [...prev];
      const index = updated.findIndex(p => p.filename === progress.filename);
      if (index >= 0) {
        updated[index] = progress;
      } else {
        updated.push(progress);
      }
      return updated;
    });
  }));
  const [imageAnalyzer] = useState(() => new MarketplaceImageAnalyzer(setAnalysisProgress));

  // Agent configuration
  const [agentConfig, setAgentConfig] = useState<MarketplaceAgentConfig>(() => 
    MarketplaceAgentConfigManager.createDefaultConfig("user-123", "Monstera Agent")
  );

  const { toast } = useToast();
  const { user } = useAuth();
  const { hasCredits, deductCredits } = useCredits();
  const { 
    history: analysisHistory, 
    saveToHistory, 
    deleteFromHistory, 
    clearHistory,
    isLoading: historyLoading 
  } = useMarketplaceHistory();
  
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isProductOverviewOpen, setIsProductOverviewOpen] = useState(false);
  const [isPricingAnalysisOpen, setIsPricingAnalysisOpen] = useState(false);
  const [isRecommendationsOpen, setIsRecommendationsOpen] = useState(false);
  const [isEstimatedResultsOpen, setIsEstimatedResultsOpen] = useState(false);

  // Scroll to top when tab changes within marketplace agent
  useEffect(() => {
    // Use setTimeout to ensure the tab content is rendered first
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }, [activeTab]);

  const location = useLocation();

  // Load specific analysis on component mount if specified in URL
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const loadAnalysisId = searchParams.get('loadAnalysis');
    
    if (loadAnalysisId) {
      loadAnalysisFromId(loadAnalysisId);
    }
  }, [location.search]);

  /**
   * Load analysis from database by ID
   */
  const loadAnalysisFromId = async (analysisId: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        toast({
          title: "Chyba",
          description: "Musíte být přihlášeni pro načtení analýzy",
          variant: "destructive"
        });
        return;
      }

      // Fetch analysis from database
      const { data: analysisData, error } = await supabase
        .from('marketplace_analysis_history')
        .select('*')
        .eq('id', analysisId)
        .eq('user_id', session.user.id)
        .single();

      if (error || !analysisData) {
        toast({
          title: "Chyba",
          description: "Analýza nebyla nalezena nebo k ní nemáte přístup",
          variant: "destructive"
        });
        return;
      }

      // Use existing loadHistoryItem function to reconstruct analysis
      await loadHistoryItem(analysisData);
      
      toast({
        title: "Analýza načtena",
        description: `Načtena analýza: ${extractProductName(analysisData)}`
      });

    } catch (error) {
      console.error('Error loading analysis from ID:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst analýzu",
        variant: "destructive"
      });
    }
  };

  const logMarketplaceActivity = async (activityType: string, title: string, description: string, metadata: any = {}) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { error } = await supabase
        .from('user_activities')
        .insert({
          user_id: session.user.id,
          activity_type: activityType,
          title: title,
          description: description,
          metadata: {
            agent_slug: agentSlug,
            agent_name: 'Monstera Agent',
            ...metadata
          }
        });

      if (error) {
        console.error('Error logging marketplace activity:', error);
      }
    } catch (error) {
      console.error('Error logging marketplace activity:', error);
    }
  };

  /**
   * Handle URL analysis with modular scraper
   */
  const handleUrlAnalysis = async () => {
    if (!productUrl.trim()) {
      toast({
        title: "Chyba",
        description: "Zadejte prosím URL produktu",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      // Validate URL first
      const validation = scraper.validateUrl(productUrl);
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      // Scrape URL data
      const scrapingResult = await scraper.scrapeUrl(productUrl);
      
      if (!scrapingResult.success) {
        throw new Error(scrapingResult.error || 'Nepodařilo se získat data z URL');
      }

      // Convert scraped data to analysis format
      const productAnalysis = {
        title: scrapingResult.data!.title,
        description: scrapingResult.data!.description,
        category: scrapingResult.data!.category || 'Ostatní',
        condition: 'used' as const,
        features: [],
        specifications: scrapingResult.data!.specifications || {},
        images: scrapingResult.data!.images,
        price: scrapingResult.data!.price,
        marketValue: scrapingResult.data!.price ? {
          min: Math.floor(scrapingResult.data!.price * 0.8),
          max: Math.floor(scrapingResult.data!.price * 1.2),
          recommended: scrapingResult.data!.price
        } : undefined
      };

      // Create mock analysis (in real implementation, this would generate ads, recommendations, etc.)
      const mockAnalysis: MarketplaceAnalysis = {
        productAnalysis,
        generatedAds: [],
        recommendations: {
          bestPlatforms: agentConfig.platforms, // TODO: Use platform recommendations from URL analysis when implemented
          pricing: {
            strategy: 'market-competitive',
            recommendedPrice: productAnalysis.price || 1000,
            competitorRange: {
              min: productAnalysis.marketValue?.min || 500,
              max: productAnalysis.marketValue?.max || 2000
            }
          },
          timing: {
            bestDays: ['Úterý', 'Středa', 'Čtvrtek'],
            bestHours: ['16:00-18:00', '19:00-21:00']
          },
          improvements: ['Přidejte kvalitní fotografie', 'Detailně popište stav produktu']
        },
        estimatedResults: {
          viewsPerWeek: Math.floor(Math.random() * 100) + 50,
          inquiriesPerWeek: Math.floor(Math.random() * 20) + 10,
          soldInDays: Math.floor(Math.random() * 14) + 7
        }
      };

      setAnalysisResults(mockAnalysis);
      
      // Log marketplace agent usage activity
      await logMarketplaceActivity(
        'url_analysis', 
        'Monstera Agent - Analýza URL',
        `Uživatel použil Monstera Agent pro analýzu produktu z URL: ${productUrl}`,
        { 
          analysis_type: 'url_analysis',
          product_url: productUrl,
          product_name: productAnalysis.title || 'Neznámý produkt',
          platforms: agentConfig.platforms,
          analysis_id: null, // URL analysis doesn't save to database yet, so no ID
          agent_slug: 'monstera'
        }
      );
      
      // Note: History is now saved directly by edge function with better data quality
      
      setActiveTab('analysis');
      
      toast({
        title: "Úspěch",
        description: "Analýza URL dokončena úspěšně!"
      });

    } catch (error) {
      toast({
        title: "Chyba",
        description: error instanceof Error ? error.message : "Chyba při analýze URL",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
      setScrapingProgress(null);
    }
  };

  /**
   * Handle image analysis with modular analyzer
   */
  const handleImageAnalysis = async () => {
    const images = uploadedImages
      .filter(img => img.file)
      .map(img => img.file!)
      .filter(Boolean);
    
    if (images.length === 0) {
      toast({
        title: "Chyba",
        description: "Nahrajte prosím alespoň jeden obrázek",
        variant: "destructive"
      });
      return;
    }

    // Zkontroluj kredity (analýza obrázků stojí 8 kreditů)
    const creditCost = 8;
    if (!hasCredits(creditCost)) {
      toast({
        title: "Nedostatek kreditů",
        description: `Pro analýzu obrázků potřebujete ${creditCost} kreditů. Upgradujte prosím svůj plán.`,
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      // Upload images first
      const uploadResults = await imageUploader.uploadImages(images);
      
      const failedUploads = uploadResults.filter(result => !result.success);
      if (failedUploads.length > 0) {
        console.warn(`${failedUploads.length} obrázků se nepodařilo nahrát`);
      }
      
      // Extract successful uploads
      const imageUrls = uploadResults
        .filter(result => result.success && result.data)
        .map(result => result.data!.url);

      if (imageUrls.length === 0) {
        throw new Error('Nepodařilo se nahrát žádný obrázek');
      }
      
      // Analyze images with AI via edge function - this includes database save
      const analysisResult = await imageAnalyzer.analyzeImages(imageUrls, agentConfig.language);
      
      if (!analysisResult.success || !analysisResult.data) {
        throw new Error(analysisResult.error || 'AI analýza selhala');
      }

      // Use the actual data from edge function instead of mock data
      const imageAnalysis = analysisResult.data;
      
      // Debug log to see what we're getting
      console.log('Raw image analysis data from edge function:', imageAnalysis);
      
      // Extract analysisId for activity logging (from the raw response)
      const analysisId = (analysisResult.data as any).analysisId || null;
      
      // Validate condition with proper TypeScript typing
      const validateCondition = (condition: string): 'new' | 'used' | 'refurbished' | 'for_parts' => {
        const normalizedCondition = condition?.toLowerCase().trim();
        if (normalizedCondition?.includes('nový') || normalizedCondition === 'new') return 'new';
        if (normalizedCondition?.includes('repas') || normalizedCondition === 'refurbished') return 'refurbished';
        if (normalizedCondition === 'for_parts') return 'for_parts';
        return 'used'; // default
      };

      // Ensure marketValue has recommended property
      const marketValue = imageAnalysis.estimatedValue && 
        typeof imageAnalysis.estimatedValue === 'object' &&
        imageAnalysis.estimatedValue.min &&
        imageAnalysis.estimatedValue.max ? {
        min: imageAnalysis.estimatedValue.min,
        max: imageAnalysis.estimatedValue.max,
        recommended: Math.round((imageAnalysis.estimatedValue.min + imageAnalysis.estimatedValue.max) / 2)
      } : {
        min: 500,
        max: 2000,
        recommended: 1000
      };

      // Use the data structure returned by edge function
      const productAnalysis = {
        title: imageAnalysis.productName || 'Neznámý produkt',
        description: imageAnalysis.description || 'Popis není k dispozici',
        category: imageAnalysis.category || 'Neurčená kategorie',
        condition: validateCondition(imageAnalysis.condition || 'použitý'),
        features: imageAnalysis.features || [],
        specifications: imageAnalysis.specifications || {},
        images: imageUrls,
        brand: imageAnalysis.brand || 'Neznámá značka',
        marketValue
      };

      // Create analysis using data from edge function
      const realAnalysis: MarketplaceAnalysis = {
        productAnalysis,
        generatedAds: [],
        recommendations: {
          bestPlatforms: imageAnalysis.recommendedPlatforms || MarketplaceAgentConfigManager.getRecommendedPlatforms(productAnalysis.category),
          platformReasoning: imageAnalysis.platformReasoning || 'Doporučení na základě kategorie produktu',
          pricing: {
            strategy: 'market-competitive',
            recommendedPrice: productAnalysis.marketValue.recommended || 1000,
            competitorRange: {
              min: productAnalysis.marketValue.min || 500,
              max: productAnalysis.marketValue.max || 2000
            }
          },
          timing: {
            bestDays: ['Úterý', 'Středa', 'Čtvrtek'],
            bestHours: ['16:00-18:00', '19:00-21:00']
          },
          improvements: ['Přidejte kvalitní fotografie ze všech stran', 'Popište stav produktu detailně']
        },
        estimatedResults: {
          viewsPerWeek: Math.floor(Math.random() * 100) + 50,
          inquiriesPerWeek: Math.floor(Math.random() * 20) + 10,
          soldInDays: Math.floor(Math.random() * 14) + 7
        }
      };

      // Odeči kredity po úspěšné analýze
      const deductResult = await deductCredits(creditCost, 'marketplace-image-analysis', 'Analýza obrázků - Marketplace agent');
      if (!deductResult.success) {
        console.warn('Nepodařilo se odečíst kredity po analýze obrázků:', deductResult.error);
      }

      setAnalysisResults(realAnalysis);
      
      // Store the analysis ID for later use when generating content
      if (analysisId) {
        setCurrentAnalysisId(analysisId);
      }
      
      // Log marketplace agent usage activity
      // Note: Detailed activity is logged later after the analysis is complete
      
      // Note: History is now saved directly by edge function with better data quality
      
      setActiveTab('analysis');
      
      toast({
        title: "Úspěch",
        description: "Analýza obrázků dokončena úspěšně!"
      });

      // Note: Activity logging is now handled by edge function to prevent duplicates

    } catch (error) {
      toast({
        title: "Chyba",
        description: error instanceof Error ? error.message : "Chyba při analýze obrázků",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
      setUploadProgress([]);
      setAnalysisProgress(null);
    }
  };

  /**
   * Handle file selection and validation
   */
  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    await processFiles(files);
    event.target.value = '';
  };

  /**
   * Handle drag and drop
   */
  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const files = Array.from(event.dataTransfer.files).filter(file => file.type.startsWith('image/'));
    processFiles(files);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const processFiles = async (files: File[]) => {
    if (files.length === 0) return;

    // Validate files using the uploader
    const validation = imageUploader.validateImages(files);
    
    if (!validation.valid) {
      toast({
        title: "Chyba",
        description: validation.errors.join(', '),
        variant: "destructive"
      });
      return;
    }


    
    // Create preview URLs and add to state
    const newImages: UploadedImage[] = files.map(file => ({
      file,
      url: URL.createObjectURL(file), // Create preview URL immediately
      filename: file.name,
      uploading: false,
      uploaded: false
    }));
    
    setUploadedImages(prev => [...prev, ...newImages]);
  };

  /**
   * Remove image from the list
   */
  const removeImage = (index: number) => {
    const imageToRemove = uploadedImages[index];
    if (imageToRemove.url && imageToRemove.url.startsWith('blob:')) {
      URL.revokeObjectURL(imageToRemove.url); // Clean up preview URL
    }
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  /**
   * Copy text to clipboard
   */
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast({
        title: "Zkopírováno",
        description: "Text byl zkopírován do schránky"
      });
    }).catch(err => {
      console.error('Failed to copy: ', err);
      toast({
        title: "Chyba",
        description: "Nepodařilo se zkopírovat text",
        variant: "destructive"
      });
    });
  };

  /**
   * Handle social media sharing
   */
  const handleShare = (platform: string, content: string) => {
    const encodedContent = encodeURIComponent(content);
    let shareUrl = '';

    switch (platform.toLowerCase()) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodedContent}`;
        break;
      case 'instagram':
        // Instagram doesn't have direct URL sharing, so we copy to clipboard
        copyToClipboard(content);
        toast({
          title: "Obsah zkopírován",
          description: "Obsah byl zkopírován do schránky. Otevřete Instagram a vložte ho do nového příspěvku."
        });
        return;
      default:
        toast({
          title: "Nepodporovaná platforma",
          description: "Sdílení pro tuto platformu není implementováno",
          variant: "destructive"
        });
        return;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400,scrollbars=yes,resizable=yes');
      toast({
        title: "Sdílení otevřeno",
        description: `Nové okno pro sdílení na ${platform} bylo otevřeno.`
      });
    }
  };

  /**
   * Handle content generation based on selected output formats
   */
  const handleGenerateContent = async () => {
    if (!analysisResults || !agentConfig.outputFormats?.length) {
      toast({
        title: "Chyba",
        description: "Nejprv proveďte analýzu a vyberte výstupní formáty",
        variant: "destructive"
      });
      return;
    }

    // Zkontroluj kredity (generování inzerátů stojí 12 kreditů)
    const creditCost = 12;
    if (!hasCredits(creditCost)) {
      toast({
        title: "Nedostatek kreditů",
        description: `Pro generování inzerátů potřebujete ${creditCost} kreditů. Upgradujte prosím svůj plán.`,
        variant: "destructive"
      });
      return;
    }

    setIsGeneratingContent(true);
    
    try {
      console.log('Generating content for formats:', agentConfig.outputFormats);
      
      // Call the generation module with recommended price from analysis
      const generationModule = new MarketplaceGenerationModule();
      
      // Use recommended price from recommendations if available
      const productAnalysisWithRecommendedPrice = {
        ...analysisResults.productAnalysis,
        recommendedPrice: analysisResults.recommendations?.pricing?.recommendedPrice
      };
      
      const generatedAds = await generationModule.generateAds(productAnalysisWithRecommendedPrice, agentConfig);
      
      // Update analysis results with generated content
      const updatedAnalysis = {
        ...analysisResults,
        generatedAds
      };
      
      setAnalysisResults(updatedAnalysis);
      
      // Save updated analysis with generated ads to history
      let historyId: string | null = null;
      try {
        // Try to find existing analysis in current session first
        const existingAnalysisId = await findCurrentAnalysisId();
        
        if (existingAnalysisId) {
          // Update existing analysis with generated ads
          const { error: updateError } = await supabase
            .from('marketplace_analysis_history')
            .update({
              generated_ads: generatedAds,
              updated_at: new Date().toISOString()
            })
            .eq('id', existingAnalysisId)
            .eq('user_id', user.id);

          if (updateError) {
            console.warn('Failed to update existing analysis:', updateError);
            // Fallback to creating new record
            historyId = await saveToHistory(
              updatedAnalysis,
              agentConfig,
              agentConfig.outputFormats || [],
              'image',
              uploadedImages.map(img => img.url).filter(Boolean) as string[]
            );
          } else {
            historyId = existingAnalysisId;
            console.log('Successfully updated existing analysis with generated ads:', historyId);
          }
        } else {
          // Create new record if no existing analysis found
          historyId = await saveToHistory(
            updatedAnalysis,
            agentConfig,
            agentConfig.outputFormats || [],
            'image',
            uploadedImages.map(img => img.url).filter(Boolean) as string[]
          );
        }
        
        console.log('Successfully saved generated ads to history with ID:', historyId);
      } catch (historyError) {
        console.warn('Failed to save generated ads to history:', historyError);
        // Don't fail the operation if history save fails
      }

      // Save individual posts to new marketplace_posts table
      if (user && historyId) {
        try {
          const savedPostIds = await saveMarketplacePosts(
            historyId,
            generatedAds,
            agentConfig.outputFormats || [],
            user.id,
            true // Published by default for immediate access
          );
          
          console.log('Successfully saved individual posts:', savedPostIds);
          
          // Update generated ads with post IDs for UI reference
          generatedAds.forEach((ad, index) => {
            if (savedPostIds[index]) {
              ad.postId = savedPostIds[index];
            }
          });
          
          // Update analysis results with post IDs
          setAnalysisResults(prevResults => ({
            ...prevResults!,
            generatedAds: [...generatedAds]
          }));
          
        } catch (postError) {
          console.warn('Failed to save individual posts:', postError);
          // Don't fail the operation if individual post saving fails
        }
      }
      
      // Log activity
      await logMarketplaceActivity(
        'content_generation',
        'Monstera Agent - Generování obsahu',
        `Vygenerován obsah pro ${agentConfig.outputFormats.length} formátů`,
        {
          output_formats: agentConfig.outputFormats,
          generated_count: generatedAds.length,
          product_name: analysisResults.productAnalysis.title,
          analysis_id: historyId, // Include analysis ID for navigation
          agent_slug: 'monstera'
        }
      );
      
      // Odeči kredity po úspěšném generování
      const deductResult = await deductCredits(creditCost, 'marketplace-ads-generation', 'Generování inzerátů - Marketplace agent');
      if (!deductResult.success) {
        console.warn('Nepodařilo se odečíst kredity po generování inzerátů:', deductResult.error);
      }

      toast({
        title: "Úspěch",
        description: `Obsah vygenerován pro ${agentConfig.outputFormats.length} formátů a uložen do historie`
      });

    } catch (error) {
      console.error('Content generation error:', error);
      toast({
        title: "Chyba",
        description: error instanceof Error ? error.message : "Chyba při generování obsahu",
        variant: "destructive"
      });
    } finally {
      setIsGeneratingContent(false);
    }
  };

  /**
   * Load analysis from history with enhanced data reconstruction
   */
  const loadHistoryItem = async (item: any) => {
    try {
      // Enhanced reconstruction of analysis from various data formats
      const productAnalysis = {
        title: extractProductName(item),
        description: extractProductDescription(item),
        category: item.analysis?.productAnalysis?.category || item.productAnalysis?.category || 'Ostatní',
        condition: item.analysis?.productAnalysis?.condition || item.productAnalysis?.condition || 'used',
        features: item.analysis?.productAnalysis?.features || item.productAnalysis?.features || [],
        specifications: item.analysis?.productAnalysis?.specifications || item.productAnalysis?.specifications || {},
        images: item.uploaded_images || item.uploadedImages || item.analysis?.productAnalysis?.images || [],
        brand: item.analysis?.productAnalysis?.brand || item.productAnalysis?.brand,
        marketValue: item.analysis?.productAnalysis?.marketValue || item.productAnalysis?.marketValue
      };

      let generatedAds = item.analysis?.generatedAds || item.generatedAds || [];

      // Try to load marketplace posts for this history item to get postId
      if (item.id) {
        try {
          const marketplacePosts = await getMarketplacePostsByAnalysis(item.id);
          console.log('Found marketplace posts for history item:', marketplacePosts);
          
          // Map postId to generated ads based on platform or order
          generatedAds = generatedAds.map((ad: any, index: number) => {
            // Try to find matching post by platform first
            const matchingPost = marketplacePosts.find(post => 
              post.platform?.toLowerCase() === ad.platform?.toLowerCase()
            );
            
            // If no platform match, use order-based matching
            const postByIndex = marketplacePosts[index];
            const postToUse = matchingPost || postByIndex;
            
            return {
              ...ad,
              postId: postToUse?.id || undefined
            };
          });
          
          console.log('Updated generated ads with postIds:', generatedAds);
        } catch (postError) {
          console.warn('Failed to load marketplace posts for history item:', postError);
          // Continue without postIds if loading fails
        }
      }

      const analysis: MarketplaceAnalysis = {
        productAnalysis,
        generatedAds,
        recommendations: item.analysis?.recommendations || item.recommendations || {
          bestPlatforms: ['bazos', 'facebook'],
          pricing: {
            strategy: 'market-competitive',
            recommendedPrice: productAnalysis.marketValue?.recommended || 1000,
            competitorRange: { 
              min: productAnalysis.marketValue?.min || 800, 
              max: productAnalysis.marketValue?.max || 1200 
            }
          },
          timing: {
            bestDays: ['Úterý', 'Středa'],
            bestHours: ['16:00-18:00']
          },
          improvements: ['Přidejte více fotografií']
        },
        estimatedResults: item.analysis?.estimatedResults || item.estimatedResults || {
          viewsPerWeek: 50,
          inquiriesPerWeek: 10,
          soldInDays: 14
        }
      };
      
      setAnalysisResults(analysis);
      
      // Restore uploaded images to state for proper display
      const imageUrls = item.uploaded_images || item.uploadedImages || [];
      console.log('Loading history item - image restoration:', {
        item_uploaded_images: item.uploaded_images,
        item_uploadedImages: item.uploadedImages,
        final_imageUrls: imageUrls,
        analysis_images: analysis.productAnalysis.images
      });
      
      if (imageUrls && imageUrls.length > 0) {
        const restoredImages = imageUrls.map((url: string, index: number) => ({
          url: url,
          filename: `image-${index + 1}.jpg`,
          uploaded: true,
          uploading: false
        }));
        setUploadedImages(restoredImages);
        console.log('Restored images to uploadedImages state:', restoredImages);
      }
      
      // Navigate to analysis tab to show the loaded data
      setActiveTab('analysis');
      
      toast({
        title: "Historie načtena",
        description: `Obnovena analýza produktu: ${extractProductName(item)}`
      });
      
      // Add debug logging for edge function responses
      console.log('Loaded history item:', {
        originalItem: item,
        reconstructedAnalysis: analysis,
        extractedName: extractProductName(item),
        extractedDescription: extractProductDescription(item),
        postsFound: generatedAds.filter((ad: any) => ad.postId).length
      });
      
    } catch (error) {
      console.error('Error loading history item:', error, item);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst analýzu z historie",
        variant: "destructive"
      });
    }
  };

  // Helper to find the current analysis ID if it exists
  const findCurrentAnalysisId = async () => {
    // Return the current analysis ID if we have it from this session
    return currentAnalysisId;
  };

  // Progress indicator moved to utility file

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      {/* Loading Animation Overlay */}
      {isGeneratingContent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop with blur */}
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
          
          {/* Loading Animation */}
          <div className="relative z-10 flex flex-col items-center space-y-6">
            {/* Growing Monstera Agent Animation */}
            <div className="relative">
              {/* Outer glow */}
              <div className="absolute inset-0 animate-ping">
                <div className="w-32 h-32 bg-green-500/20 rounded-full blur-xl" />
              </div>
              
              {/* Main monstera container */}
              <div className="relative w-32 h-32 flex items-center justify-center">
                {/* Monstera illustration with growing animation */}
                <div className="w-24 h-24 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 rounded-2xl animate-pulse flex items-center justify-center shadow-2xl border border-green-200/50 dark:border-green-700/30">
                  <img 
                    src="/monstera-agent.png" 
                    alt="Monstera Agent" 
                    className="w-16 h-16 object-cover rounded-xl animate-bounce"
                  />
                </div>
                
                {/* Floating particles with green theme */}
                <div className="absolute -top-2 -right-2 w-2 h-2 bg-green-500/60 rounded-full animate-bounce delay-100" />
                <div className="absolute -bottom-2 -left-2 w-1.5 h-1.5 bg-emerald-500/40 rounded-full animate-bounce delay-200" />
                <div className="absolute top-1 -left-3 w-1 h-1 bg-green-400/50 rounded-full animate-bounce delay-300" />
                <div className="absolute -top-1 right-1 w-1.5 h-1.5 bg-emerald-400/60 rounded-full animate-bounce delay-400" />
              </div>
            </div>
            
            {/* Loading text */}
            <div className="text-center space-y-2">
              <h3 className="text-xl font-semibold text-foreground">
                Monstera generuje obsah
              </h3>
              <div className="flex items-center justify-center space-x-1">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-75" />
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-bounce delay-150" />
              </div>
              <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                🌱 Vytvářím personalizované inzeráty a příspěvky pro vybrané platformy
              </p>
            </div>
            
            {/* Progress indicator */}
            <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full animate-pulse loading-progress" />
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <img 
                          src="/monstera-agent.png" 
            alt="Monstera Agent" 
            className="w-16 h-16 object-cover rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
          />
          <div>
            <h1 className="text-3xl font-bold">Monstera Agent</h1>
            <p className="text-muted-foreground">
              {MarketplaceAgentConfigManager.generateConfigSummary(agentConfig)}
            </p>
          </div>
        </div>
        <Button variant="outline" onClick={onBack}>
          Zpět
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="input" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center">1</div>
            <Upload className="w-4 h-4" />
            <span className="hidden sm:inline">Vstup</span>
          </TabsTrigger>
          <TabsTrigger value="analysis" disabled={!analysisResults} className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
              analysisResults ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
            }`}>2</div>
            <Target className="w-4 h-4" />
            <span className="hidden sm:inline">Analýza</span>
          </TabsTrigger>
          <TabsTrigger value="config" disabled={!analysisResults} className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
              analysisResults ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
            }`}>3</div>
            <Sparkles className="w-4 h-4" />
            <span className="hidden sm:inline">Nastavení</span>
          </TabsTrigger>
          <TabsTrigger value="results" disabled={!analysisResults} className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
              analysisResults ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
            }`}>4</div>
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">Výsledky</span>
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gray-500 dark:bg-gray-600 text-white text-xs font-bold flex items-center justify-center">📚</div>
            <History className="w-4 h-4" />
            <span className="hidden sm:inline">Historie</span>
          </TabsTrigger>
        </TabsList>

        {/* Input Tab */}
        <TabsContent value="input" className="space-y-6">
          <InputTab
            isGenerating={isGenerating}
            uploadedImages={uploadedImages}
            productUrl={productUrl}
            onProductUrlChange={setProductUrl}
            onImageAnalysis={handleImageAnalysis}
            onUrlAnalysis={handleUrlAnalysis}
            onFileSelect={handleFileSelect}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
            onRemoveImage={removeImage}
            progressIndicator={renderProgressIndicator({
              isGenerating,
              scrapingProgress,
              uploadProgress,
              analysisProgress
            })}
          />
        </TabsContent>

        {/* Analysis Tab */}
        <TabsContent value="analysis" className="space-y-8">
          <AnalysisTab
            analysisResults={analysisResults}
            uploadedImages={uploadedImages}
            selectedImage={selectedImage}
            onSetSelectedImage={setSelectedImage}
            onSetActiveTab={setActiveTab}
          />
        </TabsContent>

        {/* Configuration Tab - Professional */}
        <TabsContent value="config" className="space-y-6">
          <ConfigurationTab
            agentConfig={agentConfig}
            onAgentConfigChange={setAgentConfig}
            isGenerating={isGeneratingContent}
            onGenerateAds={async () => {
              await handleGenerateContent();
              setActiveTab('results');
            }}
          />
        </TabsContent>

        {/* Results Tab - Professional */}
        <TabsContent value="results" className="space-y-6">
          <ResultsTab
            analysisResults={analysisResults}
            uploadedImages={uploadedImages}
            selectedImage={selectedImage}
            isProductOverviewOpen={isProductOverviewOpen}
            isPricingAnalysisOpen={isPricingAnalysisOpen}
            isRecommendationsOpen={isRecommendationsOpen}
            isEstimatedResultsOpen={isEstimatedResultsOpen}
            agentConfig={agentConfig}
            isGeneratingContent={isGeneratingContent}
            onSetActiveTab={setActiveTab}
            onSetSelectedImage={setSelectedImage}
            onSetIsProductOverviewOpen={setIsProductOverviewOpen}
            onSetIsPricingAnalysisOpen={setIsPricingAnalysisOpen}
            onSetIsRecommendationsOpen={setIsRecommendationsOpen}
            onSetIsEstimatedResultsOpen={setIsEstimatedResultsOpen}
            onCopyToClipboard={copyToClipboard}
            onGenerateContent={handleGenerateContent}
            onShare={handleShare}
          />
        </TabsContent>

        {/* History Tab - Professional */}
        <TabsContent value="history" className="space-y-6">
          <HistoryTab
            analysisHistory={analysisHistory}
            historyLoading={historyLoading}
            onLoadHistoryItem={loadHistoryItem}
            onDeleteFromHistory={deleteFromHistory}
            onClearHistory={clearHistory}
          />
        </TabsContent>
      </Tabs>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh] w-full flex items-center justify-center">
            <img
              src={selectedImage}
              alt="Náhled obrázku"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-black/60 text-white rounded-full p-2 hover:bg-black/80 transition-colors backdrop-blur-sm"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* CSS Animation */}
      <style>{`
        @keyframes loading-progress {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
        .loading-progress {
          animation: loading-progress 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default MarketplaceProdejceAgent; 