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
import { useMarketplaceHistory } from '@/hooks/useMarketplaceHistory';
import { 
  Globe, Upload, ImageIcon, Link2, Eye, MessageSquare, 
  Play, Download, Copy, Calendar, Loader2, CheckCircle, AlertCircle,
  Clock, TrendingUp, Target, Lightbulb, History, Trash2, Sparkles, ChevronDown
} from 'lucide-react';
import { 
  MarketplaceAnalysis, 
  MarketplaceAgentConfig
} from '@/types/marketplace-prodejce';

// Import new modular components
import {
  MarketplaceScraper,
  MarketplaceImageUploader,
  MarketplaceImageAnalyzer,
  MarketplaceAgentConfigManager,
  MarketplaceResultsDisplayManager,
  ScrapingProgress,
  ImageUploadProgress,
  ImageAnalysisProgress
} from '@/modules/marketplace';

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
  const [productUrl, setProductUrl] = useState('');
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [analysisResults, setAnalysisResults] = useState<MarketplaceAnalysis | null>(null);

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
    MarketplaceAgentConfigManager.createDefaultConfig("user-123", "Marketplace Agent")
  );

  const { toast } = useToast();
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
      
      // Save to history
      await saveToHistory(
        mockAnalysis,
        agentConfig,
        agentConfig.platforms,
        'url',
        [],
        { url: productUrl }
      );
      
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
      
      // Analyze images with AI
      const analysisResult = await imageAnalyzer.analyzeImages(imageUrls, agentConfig.language);
      
      if (!analysisResult.success || !analysisResult.data) {
        throw new Error(analysisResult.error || 'AI analýza selhala');
      }

      // Convert image analysis to product analysis
      const imageAnalysis = analysisResult.data;
      const productAnalysis = {
        title: imageAnalysis.productName,
        description: imageAnalysis.description,
        category: imageAnalysis.category,
        condition: imageAnalysis.condition,
        features: imageAnalysis.features,
        specifications: imageAnalysis.specifications || {},
        images: imageUrls,
        brand: imageAnalysis.brand,
        marketValue: imageAnalysis.estimatedValue ? {
          min: imageAnalysis.estimatedValue.min,
          max: imageAnalysis.estimatedValue.max,
          recommended: Math.round((imageAnalysis.estimatedValue.min + imageAnalysis.estimatedValue.max) / 2)
        } : undefined
      };

      // Create analysis with actual platform recommendations from edge function
      const mockAnalysis: MarketplaceAnalysis = {
        productAnalysis,
        generatedAds: [],
        recommendations: {
          bestPlatforms: imageAnalysis.recommendedPlatforms || MarketplaceAgentConfigManager.getRecommendedPlatforms(productAnalysis.category),
          platformReasoning: imageAnalysis.platformReasoning,
          pricing: {
            strategy: 'market-competitive',
            recommendedPrice: imageAnalysis.estimatedValue ? Math.round((imageAnalysis.estimatedValue.min + imageAnalysis.estimatedValue.max) / 2) : 1000,
            competitorRange: {
              min: imageAnalysis.estimatedValue?.min || 500,
              max: imageAnalysis.estimatedValue?.max || 2000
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

      setAnalysisResults(mockAnalysis);
      
      // Save to history with actual Czech platform recommendations
      await saveToHistory(
        mockAnalysis,
        agentConfig,
        imageAnalysis.recommendedPlatforms || agentConfig.platforms,
        'image',
        imageUrls
      );
      
      setActiveTab('analysis');
      
      toast({
        title: "Úspěch",
        description: "Analýza obrázků dokončena úspěšně!"
      });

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
    navigator.clipboard.writeText(text);
    toast({
      title: "Zkopírováno",
      description: "Text byl zkopírován do schránky"
    });
  };

  /**
   * Get display name for Czech platforms
   */
  const getPlatformDisplayName = (platform: string): string => {
    const platformNames: Record<string, string> = {
      // Czech-specific platforms
      'sauto.cz': 'Sauto.cz',
      'tipcars.cz': 'Tipcars.cz',
      'auto.cz': 'Auto.cz',
      'AAA Auto': 'AAA Auto',
      'motobazar.cz': 'Motobazar.cz',
      'auto-dily.cz': 'Auto-díly.cz',
      'motodily.cz': 'Motodíly.cz',
      'sreality.cz': 'Sreality.cz',
      'reality.cz': 'Reality.cz',
      'ulovdomov.cz': 'Ulovdomov.cz',
      'realitymix.cz': 'Realitymix.cz',
      'flatzone.cz': 'Flatzone.cz',
      'vinted.cz': 'Vinted.cz',
      'aukro.cz': 'Aukro.cz',
      'bazos.cz': 'Bazos.cz',
      'hyperinzerce.cz': 'Hyperinzerce.cz',
      'luxusni-bazar.cz': 'Luxusní-bazar.cz',
      'sportbazar.cz': 'Sportbazar.cz',
      'cyklobazar.cz': 'Cyklobazar.cz',
      'antikvariaty.cz': 'Antikvariaty.cz',
      'GameExpres.cz': 'GameExpres.cz',
      // Generic platforms
      'Facebook Marketplace': 'Facebook Marketplace',
      'Instagram': 'Instagram',
      'bazos': 'Bazos.cz',
      'facebook': 'Facebook Marketplace',
      'instagram': 'Instagram',
      'sbazar': 'Sbazar.cz',
      'pinterest': 'Pinterest',
      'linkedin': 'LinkedIn',
      'google': 'Google',
      'tiktok': 'TikTok'
    };
    
    return platformNames[platform] || platform;
  };

  /**
   * Get icon for platform type
   */
  const getPlatformIcon = (platform: string) => {
    const platformLower = platform.toLowerCase();
    
    // Automotive platforms
    if (platformLower.includes('auto') || platformLower.includes('sauto') || platformLower.includes('tipcars') || platformLower.includes('motobazar')) {
      return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/></svg>;
    }
    
    // Real estate platforms
    if (platformLower.includes('reality') || platformLower.includes('sreality') || platformLower.includes('ulovdomov') || platformLower.includes('flatzone')) {
      return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>;
    }
    
    // Fashion platforms
    if (platformLower.includes('vinted') || platformLower.includes('oblečení')) {
      return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>;
    }
    
    // Sports platforms
    if (platformLower.includes('sport') || platformLower.includes('cyklo') || platformLower.includes('bike')) {
      return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M17.5 5.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zM9.5 7.5c.28 0 .5.22.5.5s-.22.5-.5.5-.5-.22-.5-.5.22-.5.5-.5z"/></svg>;
    }
    
    // Social media platforms
    if (platformLower.includes('facebook') || platformLower.includes('instagram')) {
      return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>;
    }
    
    // Books platforms
    if (platformLower.includes('antikvariat') || platformLower.includes('kniha')) {
      return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/></svg>;
    }
    
    // Gaming platforms
    if (platformLower.includes('game') || platformLower.includes('gaming')) {
      return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H8v3H6v-3H3v-2h3V8h2v3h3v2zm4.5 2c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4-3c-.83 0-1.5-.67-1.5-1.5S18.67 9 19.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>;
    }
    
    // General marketplace icon
    return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>;
  };

  /**
   * Get platform type/category description
   */
  const getPlatformType = (platform: string): string => {
    const platformLower = platform.toLowerCase();
    
    if (platformLower.includes('auto') || platformLower.includes('sauto') || platformLower.includes('tipcars') || platformLower.includes('motobazar')) {
      return 'Automobilový';
    }
    if (platformLower.includes('reality') || platformLower.includes('sreality') || platformLower.includes('ulovdomov') || platformLower.includes('flatzone')) {
      return 'Nemovitosti';
    }
    if (platformLower.includes('vinted')) {
      return 'Móda & Oblečení';
    }
    if (platformLower.includes('sport') || platformLower.includes('cyklo')) {
      return 'Sport & Fitness';
    }
    if (platformLower.includes('facebook') || platformLower.includes('instagram')) {
      return 'Sociální síť';
    }
    if (platformLower.includes('antikvariat') || platformLower.includes('kniha')) {
      return 'Knihy';
    }
    if (platformLower.includes('game')) {
      return 'Gaming';
    }
    
    return 'Univerzální';
  };

  /**
   * Parse product data from edge function response that might contain JSON strings
   */
  const parseProductData = (data: any): any => {
    if (!data) return null;
    
    try {
      if (typeof data === 'string') {
        // Try to parse as JSON
        const parsed = JSON.parse(data);
        console.log('Successfully parsed JSON data:', parsed);
        return parsed;
      }
      return data;
    } catch (error) {
      // If JSON parsing fails, check if it's a simple string value
      if (typeof data === 'string' && !data.startsWith('{') && !data.startsWith('[')) {
        console.log('Using string as simple product name:', data);
        return { title: data, productName: data };
      }
      console.warn('Failed to parse product data:', error, 'Data:', data);
      return null;
    }
  };

  /**
   * Extract product name with multiple fallback sources and robust JSON parsing
   */
  const extractProductName = (item: any): string => {
    // Try parsing various data sources that might contain JSON
    const dataSources = [
      item.productName,
      item.product_name,
      item.analysis?.productAnalysis,
      item.productAnalysis,
      (item as any).product_analysis
    ];
    
    // First try direct access to known fields
    const directSources = [
      item.analysis?.productAnalysis?.title,
      item.analysis?.productAnalysis?.productName,
      item.analysis?.productAnalysis?.name,
      (item as any).product_analysis?.title,
      (item as any).product_analysis?.productName,
      (item as any).product_analysis?.name
    ];
    
    for (const source of directSources) {
      if (source && typeof source === 'string' && source.trim() && source !== 'Neidentifikovaný produkt') {
        return source.trim();
      }
    }
    
    // Try parsing JSON sources
    for (const source of dataSources) {
      const parsed = parseProductData(source);
      if (parsed) {
        // Multiple property name variants (Czech/English)
        const possibleNames = [
          parsed.productName,
          parsed.title, 
          parsed.name,
          parsed.název,
          parsed.product_name,
          parsed.jmeno
        ];

        for (const name of possibleNames) {
          if (name && typeof name === 'string' && name.trim() && name !== 'Neidentifikovaný produkt') {
            console.log('Found product name:', name, 'from source:', source);
            return name.trim();
          }
        }
      }
    }
    
    // Last resort: try treating the data itself as a string
    for (const source of dataSources) {
      if (source && typeof source === 'string' && source.trim() && 
          !source.startsWith('{') && !source.startsWith('[') && 
          source !== 'Neidentifikovaný produkt') {
        return source.trim();
      }
    }

    return 'Neidentifikovaný produkt';
  };

  /**
   * Extract product description with fallbacks and JSON filtering
   */
  const extractProductDescription = (item: any): string => {
    // First try direct access to known fields
    const directSources = [
      item.analysis?.productAnalysis?.description,
      (item as any).product_analysis?.description,
      item.description
    ];
    
    for (const source of directSources) {
      if (source && typeof source === 'string' && source.trim()) {
        // Filter out JSON-like content
        if (!source.includes('{') && !source.includes('[') && source.length > 10) {
          return source.trim();
        }
      }
    }
    
    // Try parsing JSON sources
    const dataSources = [
      item.productName,
      item.product_name,
      item.analysis?.productAnalysis,
      item.productAnalysis,
      (item as any).product_analysis
    ];
    
    for (const source of dataSources) {
      const parsed = parseProductData(source);
      if (parsed) {
        const possibleDescriptions = [
          parsed.description,
          parsed.popis,
          parsed.desc,
          parsed.description_text
        ];

        for (const description of possibleDescriptions) {
          if (description && typeof description === 'string' && description.trim()) {
            // Filter out JSON-like content
            if (!description.includes('{') && !description.includes('[') && description.length > 10) {
              return description.trim();
            }
          }
        }
      }
    }

    return 'Popis není k dispozici';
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
        images: item.uploadedImages || item.analysis?.productAnalysis?.images || [],
        brand: item.analysis?.productAnalysis?.brand || item.productAnalysis?.brand,
        marketValue: item.analysis?.productAnalysis?.marketValue || item.productAnalysis?.marketValue
      };

      const analysis: MarketplaceAnalysis = {
        productAnalysis,
        generatedAds: item.analysis?.generatedAds || item.generatedAds || [],
        recommendations: item.analysis?.recommendations || item.recommendations || {
          bestPlatforms: ['bazos', 'facebook'],
          pricing: {
            strategy: 'market-competitive',
            recommendedPrice: 1000,
            competitorRange: { min: 800, max: 1200 }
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
        extractedDescription: extractProductDescription(item)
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

  /**
   * Render progress indicator based on current operation
   */
  const renderProgressIndicator = () => {
    if (!isGenerating) return null;

    let progress = 0;
    let message = '';

    if (scrapingProgress) {
      progress = scrapingProgress.progress;
      message = scrapingProgress.message;
    } else if (uploadProgress.length > 0) {
      const avgProgress = uploadProgress.reduce((sum, p) => sum + p.progress, 0) / uploadProgress.length;
      progress = avgProgress;
      message = `Nahrávání obrázků... (${uploadProgress.filter(p => p.stage === 'completed').length}/${uploadProgress.length})`;
    } else if (analysisProgress) {
      progress = analysisProgress.progress;
      message = analysisProgress.message;
    }

    return (
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">{message}</span>
          <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="w-full" />
      </div>
    );
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Marketplace Agent</h1>
          <p className="text-muted-foreground">
            {MarketplaceAgentConfigManager.generateConfigSummary(agentConfig)}
          </p>
        </div>
        <Button variant="outline" onClick={onBack}>
          Zpět
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="input">
            <Upload className="w-4 h-4 mr-2" />
            Vstup
          </TabsTrigger>
          <TabsTrigger value="analysis" disabled={!analysisResults}>
            <Target className="w-4 h-4 mr-2" />
            Analýza
          </TabsTrigger>
          <TabsTrigger value="config" disabled={!analysisResults}>
            <Sparkles className="w-4 h-4 mr-2" />
            Nastavení
          </TabsTrigger>
          <TabsTrigger value="results" disabled={!analysisResults}>
            <Eye className="w-4 h-4 mr-2" />
            Výsledky
          </TabsTrigger>
          <TabsTrigger value="history">
            <History className="w-4 h-4 mr-2" />
            Historie
          </TabsTrigger>
        </TabsList>

        {/* Input Tab */}
        <TabsContent value="input" className="space-y-6">
          {renderProgressIndicator()}
          
          {/* Image Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <ImageIcon className="w-5 h-5 mr-2" />
                Nahrání obrázků
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Drag & Drop Zone */}
              <div
                className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-border/80 transition-colors"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => document.getElementById('image-upload')?.click()}
              >
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-2">Přetáhněte obrázky sem nebo klikněte pro výběr</p>
                <p className="text-sm text-muted-foreground/70">Podporované formáty: JPG, PNG, GIF</p>
              </div>
              
              <Input
                id="image-upload"
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                disabled={isGenerating}
                className="hidden"
              />
              
              {/* Image Thumbnails */}
              {uploadedImages.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {uploadedImages.map((image, index) => (
                    <div key={index} className="relative group">
                      <div className="aspect-square border border-border rounded-lg overflow-hidden bg-muted/30">
                        {image.url ? (
                          <img
                            src={image.url}
                            alt={image.filename}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              // Fallback for broken images
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-sm text-center p-2">{image.filename}</span>
                          </div>
                        )}
                        {image.uploading && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <Loader2 className="w-6 h-6 text-white animate-spin" />
                          </div>
                        )}
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 p-0"
                        onClick={() => removeImage(index)}
                        disabled={isGenerating}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                      <p className="text-xs text-center mt-1 truncate">{image.filename}</p>
                    </div>
                  ))}
                </div>
              )}

              <Button 
                onClick={handleImageAnalysis}
                disabled={isGenerating || uploadedImages.length === 0}
                className="w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzuji obrázky...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Analyzovat obrázky
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* URL Analysis Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="w-5 h-5 mr-2" />
                Analýza URL
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="product-url">URL produktu</Label>
                <Input
                  id="product-url"
                  placeholder="https://bazos.cz/inzerat/..."
                  value={productUrl}
                  onChange={(e) => setProductUrl(e.target.value)}
                  disabled={isGenerating}
                />
              </div>
              <Button 
                onClick={handleUrlAnalysis}
                disabled={isGenerating || !productUrl.trim()}
                className="w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzuji URL...
                  </>
                ) : (
                  <>
                    <Link2 className="w-4 h-4 mr-2" />
                    Analyzovat URL
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analysis Tab */}
        <TabsContent value="analysis" className="space-y-8">
          {!analysisResults ? (
            <div className="text-center py-16">
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-muted/30 rounded-full blur-lg"></div>
                </div>
                <Target className="w-16 h-16 mx-auto relative z-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                Žádná analýza k zobrazení
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Nejdříve analyzujte URL nebo nahrajte obrázky produktu
              </p>
              <Button onClick={() => setActiveTab('input')} variant="outline" className="bg-background border-border hover:bg-accent">
                <Upload className="w-4 h-4 mr-2" />
                Zpět na vstup
              </Button>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Product Overview - Professional */}
              <Card className="bg-card border-border shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center">
                    <div className="flex items-center">
                      {analysisResults.productAnalysis.title === 'Neidentifikovaný produkt' ? (
                        <AlertCircle className="w-5 h-5 mr-3 text-yellow-600" />
                      ) : (
                        <CheckCircle className="w-5 h-5 mr-3 text-green-600" />
                      )}
                      <span className="text-lg font-semibold text-foreground">
                        Přehled produktu
                      </span>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Show warning if product seems to be unprocessed JSON */}
                  {(analysisResults.productAnalysis.title === 'Neidentifikovaný produkt' || 
                    analysisResults.productAnalysis.description.includes('{') || 
                    analysisResults.productAnalysis.description.includes('productName')) && (
                    <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                      <div className="flex items-center">
                        <AlertCircle className="w-4 h-4 mr-3 text-yellow-600" />
                        <span className="text-sm text-yellow-800 dark:text-yellow-200">
                          Výsledek analýzy vypadá jako nezpracovaná data. Zkuste analýzu znovu nebo kontaktujte podporu.
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Hlavní přehled produktu - čistý design bez rámečků */}
                  <div className="space-y-8">
                    {/* Hero sekce produktu */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Hlavní informace */}
                      <div className="lg:col-span-2 space-y-6">
                        <div>
                          <h3 className="text-2xl font-bold text-foreground mb-3">
                            {analysisResults.productAnalysis.title || 'Produkt bez názvu'}
                          </h3>
                          
                          <div className="flex flex-wrap items-center gap-3 mb-6">
                            <Badge variant="default" className="bg-primary text-primary-foreground px-3 py-1">
                              {analysisResults.productAnalysis.category || 'Neurčená kategorie'}
                            </Badge>
                            <Badge variant="outline" className="px-3 py-1">
                              {(() => {
                                const condition = String(analysisResults.productAnalysis.condition || '');
                                if (!condition) return 'neurčený stav';
                                if (condition.includes('new') || condition.includes('nový')) return 'nový';
                                if (condition.includes('used') || condition.includes('použit')) return 'použitý';
                                if (condition.includes('refurbished') || condition.includes('repas')) return 'repasovaný';
                                if (condition === 'for_parts') return 'na náhradní díly';
                                return condition;
                              })()}
                            </Badge>
                            
                            {/* Price Display */}
                            {analysisResults.productAnalysis.marketValue && (
                              <Badge variant="secondary" className="px-3 py-1 text-green-600 bg-green-50 dark:bg-green-950/30">
                                {analysisResults.productAnalysis.marketValue.min.toLocaleString()} - {analysisResults.productAnalysis.marketValue.max.toLocaleString()} Kč
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        <div className="prose prose-gray dark:prose-invert max-w-none">
                          <p className="text-muted-foreground leading-relaxed text-base">
                            {analysisResults.productAnalysis.description || 'Popis není k dispozici'}
                          </p>
                        </div>
                      </div>

                      {/* Preview obrázků */}
                      <div className="lg:col-span-1">
                        <h4 className="font-medium mb-4 text-foreground">Obrázky produktu</h4>
                        {analysisResults.productAnalysis.images && analysisResults.productAnalysis.images.length > 0 ? (
                          <div className="grid grid-cols-2 gap-3">
                            {analysisResults.productAnalysis.images.slice(0, 4).map((imageUrl, index) => (
                              <div key={index} className="aspect-square rounded-lg overflow-hidden bg-muted/20 shadow-sm">
                                <img
                                  src={imageUrl}
                                  alt={`Produkt ${index + 1}`}
                                  className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                                  onClick={() => setSelectedImage(imageUrl)}
                                />
                              </div>
                            ))}
                          </div>
                        ) : uploadedImages.length > 0 ? (
                          <div className="grid grid-cols-2 gap-3">
                            {uploadedImages.slice(0, 4).map((image, index) => (
                              <div key={index} className="aspect-square rounded-lg overflow-hidden bg-muted/20 shadow-sm">
                                {image.url ? (
                                  <img
                                    src={image.url}
                                    alt={`Obrázek ${index + 1}`}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                                    onClick={() => setSelectedImage(image.url)}
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground p-2 text-center">
                                    {image.filename}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="aspect-video bg-muted/10 rounded-lg flex flex-col items-center justify-center text-center p-6">
                            <ImageIcon className="w-8 h-8 text-muted-foreground mb-2" />
                            <p className="text-sm text-muted-foreground">Žádné obrázky</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                    {/* Vlastnosti a specifikace - sjednocený layout s Results */}
                    <div className="space-y-6">
                      {/* Features */}
                      {analysisResults.productAnalysis.features.length > 0 && (
                        <div>
                          <h4 className="font-medium mb-2">Klíčové vlastnosti</h4>
                          <div className="flex flex-wrap gap-2">
                            {analysisResults.productAnalysis.features.map((feature, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Specifications */}
                      {Object.keys(analysisResults.productAnalysis.specifications).length > 0 && (
                        <div>
                          <h4 className="font-medium mb-2">Specifikace</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {Object.entries(analysisResults.productAnalysis.specifications).map(([key, value]) => (
                              <div key={key} className="flex justify-between text-sm">
                                <span className="text-muted-foreground">{key}:</span>
                                <span>{value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Cenová analýza - sjednocený layout s Results */}
                    {analysisResults.recommendations && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <TrendingUp className="w-5 h-5 mr-2 text-blue-500" />
                            Cenová analýza
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="text-center p-4 bg-green-50 dark:bg-green-950/30 rounded-lg">
                              <div className="text-2xl font-bold text-green-600">
                                {(analysisResults.recommendations?.pricing?.recommendedPrice || 0).toLocaleString()} Kč
                              </div>
                              <div className="text-sm text-muted-foreground">Doporučená cena</div>
                            </div>
                            <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                              <div className="text-lg font-medium text-blue-600">
                                {(analysisResults.recommendations?.pricing?.competitorRange?.min || 0).toLocaleString()} - {(analysisResults.recommendations?.pricing?.competitorRange?.max || 0).toLocaleString()} Kč
                              </div>
                              <div className="text-sm text-muted-foreground">Konkurenční rozsah</div>
                            </div>
                            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
                              <div className="text-lg font-medium text-purple-600">
                                {analysisResults.recommendations?.pricing?.strategy === 'market-competitive' ? 'Konkurenceschopná' : 
                                 analysisResults.recommendations?.pricing?.strategy === 'premium' ? 'Prémiová' :
                                 analysisResults.recommendations?.pricing?.strategy === 'budget' ? 'Rozpočtová' :
                                 (analysisResults.recommendations?.pricing?.strategy || 'Neurčeno')}
                              </div>
                              <div className="text-sm text-muted-foreground">Cenová strategie</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Doporučení - sjednocený layout s Results */}
                    {analysisResults.recommendations && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Target className="w-5 h-5 mr-2 text-orange-500" />
                            Doporučení
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <h4 className="font-semibold mb-4 text-lg">🎯 Doporučené platformy</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                              {(analysisResults.recommendations?.bestPlatforms || []).map((platform) => (
                                <div 
                                  key={platform} 
                                  className="group relative overflow-hidden bg-gradient-to-r from-orange-50 via-orange-100 to-orange-50 dark:from-orange-950/20 dark:via-orange-900/30 dark:to-orange-950/20 border border-orange-200 dark:border-orange-800/50 rounded-xl p-4 hover:shadow-lg hover:scale-[1.02] transition-all duration-200 cursor-pointer"
                                >
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                      <div className="w-10 h-10 bg-orange-500/10 dark:bg-orange-400/20 rounded-lg flex items-center justify-center">
                                        {getPlatformIcon(platform)}
                                      </div>
                                      <div>
                                        <div className="font-semibold text-orange-900 dark:text-orange-100 text-sm">
                                          {getPlatformDisplayName(platform)}
                                        </div>
                                        <div className="text-xs text-orange-700 dark:text-orange-300 opacity-80">
                                          {getPlatformType(platform)}
                                        </div>
                                      </div>
                                    </div>
                                    <div className="text-orange-500 opacity-60 group-hover:opacity-100 transition-opacity">
                                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                      </svg>
                                    </div>
                                  </div>
                                  
                                  {/* Gradient overlay for premium feel */}
                                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none rounded-xl"></div>
                                </div>
                              ))}
                            </div>
                            {analysisResults.recommendations?.platformReasoning && (
                              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 dark:from-blue-950/30 dark:via-indigo-950/30 dark:to-blue-950/30 border border-blue-200 dark:border-blue-800/50 rounded-xl">
                                <div className="flex items-start space-x-3">
                                  <div className="w-8 h-8 bg-blue-500/10 dark:bg-blue-400/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                  </div>
                                  <div>
                                    <p className="font-semibold text-blue-900 dark:text-blue-100 mb-1">Proč tyto platformy?</p>
                                    <p className="text-sm text-blue-800 dark:text-blue-200 leading-relaxed">
                                      {analysisResults.recommendations.platformReasoning}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-medium mb-2">Optimální načasování</h4>
                              <div className="space-y-1 text-sm">
                                <div>
                                  <span className="text-muted-foreground">Dny: </span>
                                  <span>{(analysisResults.recommendations?.timing?.bestDays || []).join(', ')}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Hodiny: </span>
                                  <span>{(analysisResults.recommendations?.timing?.bestHours || []).join(', ')}</span>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-2">Doporučení pro zlepšení</h4>
                              <ul className="space-y-1 text-sm">
                                {(analysisResults.recommendations?.improvements || []).map((improvement, index) => (
                                  <li key={index} className="flex items-start">
                                    <Lightbulb className="w-3 h-3 mr-2 mt-0.5 text-yellow-500 flex-shrink-0" />
                                    <span>{improvement}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                  {/* Odhad výsledků - čistý minimalistický design */}
                  {analysisResults.estimatedResults && (
                    <div className="bg-gradient-to-r from-blue-50 to-orange-50 dark:from-blue-950/20 dark:to-orange-950/20 rounded-lg p-6">
                      <h4 className="font-semibold text-lg mb-6 text-foreground flex items-center">
                        <Target className="w-5 h-5 mr-2 text-blue-600" />
                        Odhad výsledků
                      </h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-600 mb-2">
                            {(analysisResults.estimatedResults.viewsPerWeek || 0).toLocaleString()}
                          </div>
                          <div className="text-sm text-muted-foreground font-medium">📊 Zhlédnutí za týden</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="text-3xl font-bold text-orange-600 mb-2">
                            {analysisResults.estimatedResults.soldInDays || 0}
                          </div>
                          <div className="text-sm text-muted-foreground font-medium">⏱️ Prodáno do (dnů)</div>
                        </div>
                      </div>
                      
                      <p className="text-xs text-muted-foreground mt-6 text-center italic">
                        * Odhady jsou založeny na historických datech a aktuálních trendech trhu
                      </p>
                    </div>
                  )}
                  

                </CardContent>
              </Card>

              {/* Generate Ads Button - Professional */}
              <Card className="bg-card border-border shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center">
                    <Sparkles className="w-5 h-5 mr-3 text-primary" />
                    <span className="text-lg font-semibold text-foreground">
                      Generování inzerátů
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 bg-muted/30 rounded-lg border border-border">
                    <p className="text-muted-foreground">
                      Nyní můžete pokračovat v konfiguraci a vygenerování inzerátů pro vybrané platformy.
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <Button 
                      onClick={() => setActiveTab('config')} 
                      className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
                    >
                      <Target className="w-4 h-4 mr-2" />
                      Pokračovat
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        {/* Configuration Tab - Professional */}
        <TabsContent value="config" className="space-y-6">
          <Card className="bg-card border-border shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center">
                <Sparkles className="w-5 h-5 mr-3 text-primary" />
                <span className="text-lg font-semibold text-foreground">
                  Konfigurace agenta
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="agent-name">Název agenta</Label>
                <Input
                  id="agent-name"
                  value={agentConfig.name}
                  onChange={(e) => setAgentConfig(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div>
                <Label>Jazyk</Label>
                <select 
                  className="w-full p-2 border rounded"
                  value={agentConfig.language}
                  onChange={(e) => setAgentConfig(prev => ({ ...prev, language: e.target.value as any }))}
                >
                  <option value="cs">Čeština</option>
                  <option value="sk">Slovenština</option>
                  <option value="en">Angličtina</option>
                </select>
              </div>

              <div>
                <Label>Tón komunikace</Label>
                <select 
                  className="w-full p-2 border rounded"
                  value={agentConfig.tone}
                  onChange={(e) => setAgentConfig(prev => ({ ...prev, tone: e.target.value as any }))}
                >
                  <option value="professional">Profesionální</option>
                  <option value="casual">Neformální</option>
                  <option value="enthusiastic">Entuziastický</option>
                  <option value="persuasive">Přesvědčivý</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label>Funkce</Label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={agentConfig.autoSeoOptimization}
                      onChange={(e) => setAgentConfig(prev => ({ ...prev, autoSeoOptimization: e.target.checked }))}
                    />
                    <span>SEO optimalizace</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={agentConfig.priceAnalysisEnabled}
                      onChange={(e) => setAgentConfig(prev => ({ ...prev, priceAnalysisEnabled: e.target.checked }))}
                    />
                    <span>Cenová analýza</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={agentConfig.marketResearchEnabled}
                      onChange={(e) => setAgentConfig(prev => ({ ...prev, marketResearchEnabled: e.target.checked }))}
                    />
                    <span>Výzkum trhu</span>
                  </label>
                </div>
              </div>
              
              {/* Generate Ads Button */}
              <div className="flex justify-center pt-6">
                <Button 
                  onClick={() => setActiveTab('results')} 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
                  size="lg"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generovat inzeráty
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Results Tab - Professional */}
        <TabsContent value="results" className="space-y-6">
          {!analysisResults ? (
            <div className="text-center py-16">
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-muted/30 rounded-full blur-lg"></div>
                </div>
                <CheckCircle className="w-16 h-16 mx-auto relative z-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                Žádná analýza
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Začněte analýzou URL nebo nahrajte obrázky produktu
              </p>
              <div className="flex gap-4 justify-center">
                <Button onClick={() => setActiveTab('input')} variant="outline" className="bg-background border-border hover:bg-accent">
                  <Link2 className="w-4 h-4 mr-2" />
                  Analyzovat URL
                </Button>
                <Button onClick={() => setActiveTab('input')} variant="outline" className="bg-background border-border hover:bg-accent">
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Nahrát obrázky
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Clean Product Summary */}
              <div className="border border-border rounded-lg overflow-hidden">
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {analysisResults.productAnalysis.title === 'Neidentifikovaný produkt' ? (
                        <AlertCircle className="w-4 h-4 text-yellow-500" />
                      ) : (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      )}
                      <h3 className="font-semibold text-foreground">
                        {analysisResults.productAnalysis.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {analysisResults.productAnalysis.category}
                      </Badge>
                      {analysisResults.productAnalysis.marketValue && (
                        <Badge variant="outline" className="text-xs text-green-600">
                          {analysisResults.productAnalysis.marketValue.recommended?.toLocaleString() || 
                           Math.round((analysisResults.productAnalysis.marketValue.min + analysisResults.productAnalysis.marketValue.max) / 2).toLocaleString()} Kč
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                
                <Collapsible open={isProductOverviewOpen} onOpenChange={setIsProductOverviewOpen}>
                  <CollapsibleTrigger asChild>
                    <button className="w-full px-4 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors border-t border-border flex items-center justify-between">
                      <span>Detaily produktu</span>
                      <ChevronDown className={`w-3 h-3 transition-transform ${isProductOverviewOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="border-t border-border">
                    <div className="p-4 space-y-4">
                      {/* Warning for unprocessed JSON */}
                      {(analysisResults.productAnalysis.title === 'Neidentifikovaný produkt' || 
                        analysisResults.productAnalysis.description.includes('{') || 
                        analysisResults.productAnalysis.description.includes('productName')) && (
                        <div className="p-3 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-md">
                          <div className="flex items-center">
                            <AlertCircle className="w-4 h-4 mr-2 text-yellow-600" />
                            <span className="text-sm text-yellow-800 dark:text-yellow-200">
                              Výsledek analýzy vypadá jako nezpracovaná data. Zkuste analýzu znovu.
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium mb-2 text-sm">Popis</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {analysisResults.productAnalysis.description}
                          </p>
                        </div>
                        <div className="space-y-2">
                          {analysisResults.productAnalysis.brand && (
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Značka:</span>
                              <span className="font-medium">{analysisResults.productAnalysis.brand}</span>
                            </div>
                          )}
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Stav:</span>
                            <span className="font-medium">
                              {(() => {
                                const condition = String(analysisResults.productAnalysis.condition || '');
                                if (!condition) return 'neurčený';
                                if (condition.includes('new') || condition.includes('nový')) return 'nový';
                                if (condition.includes('used') || condition.includes('použit')) return 'použitý';
                                if (condition.includes('refurbished')) return 'repasovaný';
                                return condition;
                              })()}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Obrázků:</span>
                            <span className="font-medium">{analysisResults.productAnalysis.images.length}</span>
                          </div>
                        </div>
                      </div>

                      {/* Compact image preview */}
                      {(analysisResults.productAnalysis.images.length > 0 || uploadedImages.length > 0) && (
                        <div>
                          <h5 className="font-medium mb-2 text-sm">Náhled obrázků</h5>
                          <div className="flex gap-2 overflow-x-auto pb-2">
                            {(analysisResults.productAnalysis.images.length > 0 ? 
                              analysisResults.productAnalysis.images : 
                              uploadedImages.map(img => img.url).filter(Boolean)
                            ).slice(0, 5).map((imageUrl, index) => (
                              <div key={index} className="w-16 h-16 rounded-md overflow-hidden bg-muted/20 flex-shrink-0">
                                <img
                                  src={imageUrl}
                                  alt={`${index + 1}`}
                                  className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                                  onClick={() => setSelectedImage(imageUrl)}
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Features and specifications in compact form */}
                      {analysisResults.productAnalysis.features.length > 0 && (
                        <div>
                          <h4 className="font-medium mb-2 text-sm">Vlastnosti</h4>
                          <div className="flex flex-wrap gap-1">
                            {analysisResults.productAnalysis.features.slice(0, 6).map((feature, index) => (
                              <Badge key={index} variant="outline" className="text-xs py-0.5">
                                {feature}
                              </Badge>
                            ))}
                            {analysisResults.productAnalysis.features.length > 6 && (
                              <Badge variant="secondary" className="text-xs py-0.5">
                                +{analysisResults.productAnalysis.features.length - 6} dalších
                              </Badge>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </div>

              {/* Generated Ads Section - Main focus */}
              <Card className="border-2 border-primary/20 shadow-lg">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center text-lg">
                    <Sparkles className="w-5 h-5 mr-2 text-primary" />
                    Vygenerované inzeráty
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-950/30 dark:to-purple-950/30 rounded-full flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="font-semibold text-xl mb-3 text-foreground">Inzeráty budou zde</h3>
                    <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
                      Zde se zobrazí vygenerované inzeráty optimalizované pro různé platformy. 
                      Pokračujte do konfigurace pro dokončení procesu.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Analytics - Collapsible sections */}
              <div className="space-y-2">
                {/* Pricing Analysis */}
                <div className="border border-border rounded-lg overflow-hidden">
                  <Collapsible open={isPricingAnalysisOpen} onOpenChange={setIsPricingAnalysisOpen}>
                    <CollapsibleTrigger asChild>
                      <button className="w-full px-4 py-3 text-sm font-medium text-foreground hover:bg-muted/50 transition-colors flex items-center justify-between">
                        <div className="flex items-center">
                          <TrendingUp className="w-4 h-4 mr-2 text-blue-500" />
                          <span>Cenová analýza</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isPricingAnalysisOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="border-t border-border">
                      <div className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="text-center p-4 bg-green-50 dark:bg-green-950/30 rounded-lg">
                            <div className="text-2xl font-bold text-green-600">
                              {(analysisResults.recommendations?.pricing?.recommendedPrice || 0).toLocaleString()} Kč
                            </div>
                            <div className="text-sm text-muted-foreground">Doporučená cena</div>
                          </div>
                          <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                            <div className="text-lg font-medium text-blue-600">
                              {(analysisResults.recommendations?.pricing?.competitorRange?.min || 0).toLocaleString()} - {(analysisResults.recommendations?.pricing?.competitorRange?.max || 0).toLocaleString()} Kč
                            </div>
                            <div className="text-sm text-muted-foreground">Konkurenční rozsah</div>
                          </div>
                          <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
                            <div className="text-lg font-medium text-purple-600">
                              {analysisResults.recommendations?.pricing?.strategy === 'market-competitive' ? 'Konkurenceschopná' : (analysisResults.recommendations?.pricing?.strategy || 'Neurčeno')}
                            </div>
                            <div className="text-sm text-muted-foreground">Cenová strategie</div>
                          </div>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>

                {/* Recommendations */}
                <div className="border border-border rounded-lg overflow-hidden">
                  <Collapsible open={isRecommendationsOpen} onOpenChange={setIsRecommendationsOpen}>
                    <CollapsibleTrigger asChild>
                      <button className="w-full px-4 py-3 text-sm font-medium text-foreground hover:bg-muted/50 transition-colors flex items-center justify-between">
                        <div className="flex items-center">
                          <Target className="w-4 h-4 mr-2 text-orange-500" />
                          <span>Doporučení</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isRecommendationsOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="border-t border-border">
                      <div className="p-4 space-y-4">
                                                <div>
                          <h4 className="font-semibold mb-3 text-sm">🎯 Doporučené platformy</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {(analysisResults.recommendations?.bestPlatforms || []).map((platform) => (
                              <div 
                                key={platform} 
                                className="group bg-gradient-to-r from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/20 border border-orange-200/50 dark:border-orange-800/30 rounded-lg p-2.5 hover:shadow-md hover:scale-[1.01] transition-all duration-150"
                              >
                                <div className="flex items-center space-x-2">
                                  <div className="w-7 h-7 bg-orange-500/10 dark:bg-orange-400/20 rounded-md flex items-center justify-center flex-shrink-0">
                                    <div className="scale-75">
                                      {getPlatformIcon(platform)}
                                    </div>
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <div className="font-medium text-orange-900 dark:text-orange-100 text-xs truncate">
                                      {getPlatformDisplayName(platform)}
                                    </div>
                                    <div className="text-xs text-orange-700 dark:text-orange-300 opacity-75">
                                      {getPlatformType(platform)}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                          {analysisResults.recommendations?.platformReasoning && (
                            <div className="mt-3 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200/50 dark:border-blue-800/30 rounded-lg">
                              <div className="flex items-start space-x-2">
                                <div className="w-5 h-5 bg-blue-500/10 dark:bg-blue-400/20 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                                  <svg className="w-3 h-3 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                </div>
                                <div>
                                  <p className="font-medium text-blue-900 dark:text-blue-100 text-xs mb-0.5">Proč tyto platformy?</p>
                                  <p className="text-xs text-blue-800 dark:text-blue-200 leading-relaxed">
                                    {analysisResults.recommendations.platformReasoning}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-medium mb-2 text-sm">Optimální načasování</h4>
                            <div className="space-y-1 text-sm">
                              <div>
                                <span className="text-muted-foreground">Dny: </span>
                                <span>{(analysisResults.recommendations?.timing?.bestDays || []).join(', ')}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Hodiny: </span>
                                <span>{(analysisResults.recommendations?.timing?.bestHours || []).join(', ')}</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-medium mb-2 text-sm">Doporučení pro zlepšení</h4>
                            <ul className="space-y-1 text-sm">
                              {(analysisResults.recommendations?.improvements || []).map((improvement, index) => (
                                <li key={index} className="flex items-start">
                                  <Lightbulb className="w-3 h-3 mr-2 mt-0.5 text-yellow-500 flex-shrink-0" />
                                  <span>{improvement}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>

                {/* Estimated Results */}
                <div className="border border-border rounded-lg overflow-hidden">
                  <Collapsible open={isEstimatedResultsOpen} onOpenChange={setIsEstimatedResultsOpen}>
                    <CollapsibleTrigger asChild>
                      <button className="w-full px-4 py-3 text-sm font-medium text-foreground hover:bg-muted/50 transition-colors flex items-center justify-between">
                        <div className="flex items-center">
                          <Target className="w-4 h-4 mr-2 text-blue-600" />
                          <span>Odhady výsledků</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isEstimatedResultsOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="border-t border-border">
                      <div className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                            <div className="text-2xl font-bold text-blue-600">
                              {(analysisResults.estimatedResults?.viewsPerWeek || 0).toLocaleString()}
                            </div>
                            <div className="text-sm text-muted-foreground">📊 Zhlédnutí za týden</div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 dark:bg-orange-950/30 rounded-lg">
                            <div className="text-2xl font-bold text-orange-600">
                              {analysisResults.estimatedResults?.soldInDays || 0}
                            </div>
                            <div className="text-sm text-muted-foreground">⏱️ Prodáno do (dnů)</div>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-4 text-center">
                          * Odhady jsou založeny na historických datech a aktuálních trendech trhu
                        </p>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </div>

              {/* Generated Ads */}
              {(analysisResults.generatedAds || []).length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center">
                        <MessageSquare className="w-5 h-5 mr-2 text-green-500" />
                        Vygenerované inzeráty ({(analysisResults.generatedAds || []).length})
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const allAds = (analysisResults.generatedAds || [])
                            .map(ad => MarketplaceResultsDisplayManager.generateCopyReadyAd(ad))
                            .join('\n\n---\n\n');
                          copyToClipboard(allAds);
                        }}
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Kopírovat vše
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {(analysisResults.generatedAds || []).map((ad, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <Badge variant="default">
                                {ad.platform === 'bazos' ? 'Bazos.cz' : 
                                 ad.platform === 'facebook' ? 'Facebook' :
                                 ad.platform === 'instagram' ? 'Instagram' : ad.platform}
                              </Badge>
                              {ad.seoOptimized && <Badge variant="secondary">SEO ✓</Badge>}
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => copyToClipboard(MarketplaceResultsDisplayManager.generateCopyReadyAd(ad))}
                            >
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                          
                          <h4 className="font-medium mb-2">{ad.title}</h4>
                          <p className="text-sm text-muted-foreground mb-3">{ad.description}</p>
                          
                          {ad.price > 0 && (
                            <div className="mb-3">
                              <span className="font-medium text-green-600">
                                Cena: {ad.price.toLocaleString()} Kč
                              </span>
                            </div>
                          )}

                          {ad.hashtags && ad.hashtags.length > 0 && (
                            <div className="mb-3">
                              <div className="text-xs text-muted-foreground mb-1">Hashtags:</div>
                              <div className="flex flex-wrap gap-1">
                                {ad.hashtags.map((tag, tagIndex) => (
                                  <span key={tagIndex} className="text-xs bg-gray-100 px-2 py-1 rounded">
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="text-sm font-medium text-blue-600">
                            {ad.callToAction}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2 justify-center">
                <Button
                  variant="outline"
                  onClick={() => {
                    const results = MarketplaceResultsDisplayManager.formatAnalysisResults(analysisResults);
                    const allContent = results.map(r => `${r.title}\n${r.content}`).join('\n\n---\n\n');
                    copyToClipboard(allContent);
                  }}
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Kopírovat vše
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    const exportData = MarketplaceResultsDisplayManager.exportResults(analysisResults, 'json');
                    const blob = new Blob([exportData], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `marketplace-analysis-${new Date().toISOString().split('T')[0]}.json`;
                    a.click();
                  }}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Exportovat JSON
                </Button>
              </div>
            </div>
          )}
        </TabsContent>

        {/* History Tab - Professional */}
        <TabsContent value="history" className="space-y-6">
          {historyLoading ? (
            <div className="text-center py-16">
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-muted/30 rounded-full blur-lg"></div>
                </div>
                <Loader2 className="w-8 h-8 animate-spin mx-auto relative z-10 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                Načítání historie...
              </p>
            </div>
          ) : analysisHistory.length === 0 ? (
            <div className="text-center py-16">
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-muted/30 rounded-full blur-lg"></div>
                </div>
                <History className="w-16 h-16 mx-auto relative z-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                Žádná historie analýz
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Vaše analýzy se zde budou zobrazovat po jejich dokončení
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">
                  Historie analýz ({analysisHistory.length})
                </h3>
                {analysisHistory.length > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearHistory}
                    className="text-destructive hover:bg-destructive/10 border-border"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Vymazat vše
                  </Button>
                )}
              </div>
              
              {analysisHistory.map((item) => (
                <Card key={item.id} className="bg-card border-border shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <h3 className="font-medium text-foreground">
                            {extractProductName(item)}
                          </h3>
                        </div>
                        
                        <div className="flex items-center gap-4 mb-2">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              {item.timestamp.toLocaleDateString('cs-CZ')}
                            </span>
                          </div>
                          <Badge variant="secondary" className="bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300">
                            {item.analysisType === 'image' ? 'Obrázky' : 'URL'}
                          </Badge>
                        </div>
                        
                        <p className="text-muted-foreground text-sm line-clamp-2">
                          {extractProductDescription(item).substring(0, 120)}...
                        </p>
                      </div>
                      
                      <div className="flex gap-2 ml-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => loadHistoryItem(item)}
                          className="border-border hover:bg-accent"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Zobrazit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteFromHistory(item.id)}
                          className="text-destructive hover:bg-destructive/10 border-border"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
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
    </div>
  );
};

export default MarketplaceProdejceAgent; 