import { supabase } from '@/lib/supabase';
import { toast } from '@/components/ui/use-toast';
import { isUnimplementedFunction } from '../constants/unimplementedFunctions';
import { 
  createVehicleListing, 
  updateVehicleListingContent, 
  uploadVehicleImages,
  extractVehicleInfo,
  filesToBase64,
  VehicleListing
} from '@/utils/vehicleListings';
import {
  filesToBase64Compressed,
  validateImageLimits
} from '@/utils/imageUtils';
import { formatVehicleListingResponse } from '../utils/vehicle-formatting';
import { getFunctionById } from '../registry';

/**
 * Service for handling content generation
 * Extracted from QuickFunctionSlidePanel.tsx for better organization and reusability
 */

export interface GenerationOptions {
  type: string;
  title: string;
  formData: any;
  selectedData: string[];
  currentListingId: string | null;
  isRegenerate?: boolean;
}

export interface GenerationResult {
  success: boolean;
  content?: string;
  listingId?: string;
  error?: string;
}

export interface GenerationCallbacks {
  onLoadingStart: () => void;
  onLoadingStep: (step: number) => void;
  onContentGenerated: (content: string) => void;
  onListingIdUpdate: (id: string) => void;
  onSavedListingUpdate: (listing: VehicleListing) => void;
  onSuccess: (message: string) => void;
  onError: (error: any) => void;
  onLoadingEnd: () => void;
}

/**
 * List of functions that don't have edge implementations yet
 */


/**
 * Map function IDs to edge function names
 */
const FUNCTION_ID_TO_EDGE_FUNCTION_MAP: Record<string, string> = {
  'buyer-inquiry-response': 'buyer-inquiry-responses',
  'technical-description': 'technical-descriptions',
  'vehicle-listing': 'vehicle-listing',
  'pricing-estimation': 'pricing-estimation',
  // Default mapping for other functions (function ID = edge function name)
};

/**
 * Generates "coming soon" content for unimplemented functions
 */
const generateComingSoonContent = (): string => {
  return `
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
          <span class="font-medium text-sm">
            Mezitím můžete využít naše ostatní rychlé funkce
          </span>
        </div>
      </div>
    </div>
  `;
};

/**
 * Prepares enhanced form data with context and special processing
 */
const prepareEnhancedFormData = async (
  type: string,
  formData: any,
  selectedData: string[],
  currentListingId: string | null,
  callbacks: GenerationCallbacks
): Promise<{ enhancedFormData: any; listingId: string | null }> => {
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

  let listingId = currentListingId;

  // Special processing for vehicle-listing function
  if (type === 'vehicle-listing') {
    // Handle image conversion and database persistence
    let base64Images: string[] = [];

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
          callbacks.onListingIdUpdate(listingId);
          callbacks.onSavedListingUpdate(newListing);
          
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
      throw error;
    }
  }

  return { enhancedFormData, listingId };
};

/**
 * Makes API call to generate content
 */
const callGenerationAPI = async (
  type: string,
  enhancedFormData: any
): Promise<any> => {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error('Uživatel není přihlášen');
  }

  const edgeFunctionName = FUNCTION_ID_TO_EDGE_FUNCTION_MAP[type] || type;
  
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

  return await response.json();
};

/**
 * Main content generation service function
 */
export const generateContent = async (
  options: GenerationOptions,
  callbacks: GenerationCallbacks
): Promise<GenerationResult> => {
  const { type, title, formData, selectedData, currentListingId, isRegenerate = false } = options;

  try {
    callbacks.onLoadingStart();

    // Check if function is unimplemented
              if (isUnimplementedFunction(type)) {
      // Show coming soon content after delay
      setTimeout(() => {
        const content = generateComingSoonContent();
        callbacks.onContentGenerated(content);
        callbacks.onSuccess("🚀 Připravujeme pro vás - Tato funkce bude brzy k dispozici");
      }, 3000);

      setTimeout(() => {
        callbacks.onLoadingEnd();
      }, 3200);

      return { success: true };
    }

    // Prepare enhanced form data
    const { enhancedFormData, listingId } = await prepareEnhancedFormData(
      type,
      formData,
      selectedData,
      currentListingId,
      callbacks
    );

    // Make API call
    const result = await callGenerationAPI(type, enhancedFormData);
    
    if (result.success) {
      // Handle different response formats based on function type
      let content = result.content;
      
      // Special handling for vehicle-listing function
      if (type === 'vehicle-listing' && result.platformListings) {
        content = formatVehicleListingResponse(result);
        
        // Update local state with returned listing ID
        if (result.listingId) {
          callbacks.onListingIdUpdate(result.listingId);
        }
      }
      
      if (content) {
        setTimeout(() => {
          callbacks.onContentGenerated(content);
          callbacks.onSuccess(
            isRegenerate 
              ? "Obsah byl aktualizován a uložen" 
              : "Obsah byl úspěšně vygenerován a uložen"
          );
        }, 4000);

        return { 
          success: true, 
          content,
          listingId: listingId || undefined
        };
      } else {
        throw new Error('Nepodařilo se získat obsah z odpovědi');
      }
    } else {
      throw new Error(result.error || 'Nepodařilo se vygenerovat obsah');
    }
  } catch (error) {
    callbacks.onError(error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Neznámá chyba'
    };
  } finally {
    setTimeout(() => {
      callbacks.onLoadingEnd();
    }, 4200);
  }
};

/**
 * Get required credits for a function
 */
export const getRequiredCredits = (type: string): number => {
  const currentFunction = getFunctionById(type);
  return currentFunction?.creditCost || 5; // Defaultní cena 5 kreditů
};