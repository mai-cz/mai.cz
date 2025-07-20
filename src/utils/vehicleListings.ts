import { supabase } from '../integrations/supabase/client';

export interface VehicleListingData {
  vehicle_brand?: string;
  vehicle_model?: string;
  vehicle_year?: string;
  vehicle_type: string;
  price: string;
  condition: string;
  highlights?: string[];
  selling_reason?: string;
  urgency?: string;
  target_platforms: string[];
}

export interface VehicleImage {
  id: string;
  filename: string;
  original_filename: string;
  public_url: string;
  file_size: number;
  mime_type: string;
  upload_order: number;
  ai_analysis?: any;
}

export interface VehicleListing {
  id: string;
  user_id: string;
  vehicle_brand?: string;
  vehicle_model?: string;
  vehicle_year?: string;
  vehicle_type: string;
  price: string;
  condition: string;
  highlights?: string[];
  selling_reason?: string;
  urgency?: string;
  target_platforms: string[];
  vehicle_images: any[];
  image_analysis?: any;
  platform_listings: any;
  generated_content?: string;
  generation_metadata?: any;
  confidence_score: number;
  status: 'draft' | 'generated' | 'shared' | 'archived';
  share_token: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
  shared_at?: string;
  images?: VehicleImage[];
}

/**
 * Upload vehicle images to Supabase storage
 */
export async function uploadVehicleImages(files: File[], listingId: string): Promise<VehicleImage[]> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error('Uživatel není přihlášen');

  const uploadedImages: VehicleImage[] = [];

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const fileExt = file.name.split('.').pop();
    const fileName = `${listingId}_${i + 1}_${Date.now()}.${fileExt}`;
    const filePath = `${session.user.id}/${fileName}`;

    // Upload to storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('vehicle-images')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) {
      console.error('Error uploading image:', uploadError);
      continue;
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('vehicle-images')
      .getPublicUrl(filePath);

    // Save image record to database
    const { data: imageData, error: imageError } = await supabase
      .from('vehicle_images')
      .insert({
        vehicle_listing_id: listingId,
        user_id: session.user.id,
        filename: fileName,
        original_filename: file.name,
        file_size: file.size,
        mime_type: file.type,
        storage_path: filePath,
        public_url: publicUrl,
        upload_order: i,
        status: 'uploaded'
      })
      .select()
      .single();

    if (imageError) {
      console.error('Error saving image record:', imageError);
      continue;
    }

    uploadedImages.push({
      id: imageData.id,
      filename: imageData.filename,
      original_filename: imageData.original_filename,
      public_url: imageData.public_url,
      file_size: imageData.file_size,
      mime_type: imageData.mime_type,
      upload_order: imageData.upload_order,
      ai_analysis: imageData.ai_analysis
    });
  }

  return uploadedImages;
}

/**
 * Create a new vehicle listing
 */
export async function createVehicleListing(data: VehicleListingData): Promise<VehicleListing> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error('Uživatel není přihlášen');

  const { data: listing, error } = await supabase
    .from('vehicle_listings')
    .insert({
      user_id: session.user.id,
      ...data,
      status: 'draft'
    })
    .select()
    .single();

  if (error) throw error;

  return listing;
}

/**
 * Update vehicle listing with generated content
 */
export async function updateVehicleListingContent(
  listingId: string,
  content: {
    platform_listings?: any;
    generated_content?: string;
    image_analysis?: any;
    generation_metadata?: any;
    confidence_score?: number;
  }
): Promise<void> {
  const { error } = await supabase
    .from('vehicle_listings')
    .update({
      ...content,
      status: 'generated',
      updated_at: new Date().toISOString()
    })
    .eq('id', listingId);

  if (error) throw error;
}

/**
 * Get vehicle listing by ID with images
 */
export async function getVehicleListing(listingId: string): Promise<VehicleListing | null> {
  const { data: listing, error } = await supabase
    .from('vehicle_listings')
    .select(`
      *,
      images:vehicle_images(*)
    `)
    .eq('id', listingId)
    .single();

  if (error || !listing) return null;

  return listing;
}

/**
 * Get user's vehicle listings
 */
export async function getUserVehicleListings(): Promise<VehicleListing[]> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return [];

  const { data: listings, error } = await supabase
    .from('vehicle_listings')
    .select(`
      *,
      images:vehicle_images(*)
    `)
    .eq('user_id', session.user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching vehicle listings:', error);
    return [];
  }

  return listings || [];
}

/**
 * Delete vehicle listing and associated images
 */
export async function deleteVehicleListing(listingId: string): Promise<void> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error('Uživatel není přihlášen');

  // Get all images for this listing
  const { data: images } = await supabase
    .from('vehicle_images')
    .select('storage_path')
    .eq('vehicle_listing_id', listingId);

  // Delete images from storage
  if (images && images.length > 0) {
    const filePaths = images.map(img => img.storage_path);
    await supabase.storage
      .from('vehicle-images')
      .remove(filePaths);
  }

  // Delete listing (images will be deleted via CASCADE)
  const { error } = await supabase
    .from('vehicle_listings')
    .delete()
    .eq('id', listingId)
    .eq('user_id', session.user.id);

  if (error) throw error;
}

/**
 * Share vehicle listing publicly
 */
export async function shareVehicleListing(listingId: string, isPublic: boolean = true): Promise<string> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error('Uživatel není přihlášen');

  const { data: listing, error } = await supabase
    .from('vehicle_listings')
    .update({
      is_public: isPublic,
      shared_at: isPublic ? new Date().toISOString() : null
    })
    .eq('id', listingId)
    .eq('user_id', session.user.id)
    .select('share_token')
    .single();

  if (error) throw error;

  return listing.share_token;
}

/**
 * Get public vehicle listing by share token
 */
export async function getPublicVehicleListing(shareToken: string): Promise<VehicleListing | null> {
  const { data: listing, error } = await supabase
    .from('vehicle_listings')
    .select(`
      *,
      images:vehicle_images(*)
    `)
    .eq('share_token', shareToken)
    .eq('is_public', true)
    .single();

  if (error || !listing) return null;

  return listing;
}

/**
 * Convert File objects to base64 for API calls
 */
export function filesToBase64(files: FileList | File[]): Promise<string[]> {
  const fileArray = Array.from(files);
  
  return Promise.all(
    fileArray.map(file => {
      return new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    })
  );
}

/**
 * Extract vehicle info from form data
 */
export function extractVehicleInfo(formData: any): VehicleListingData {
  // Parse vehicle basics (e.g., "Škoda Octavia 2020")
  const vehicleBasics = formData.vehicleBasics || '';
  const parts = vehicleBasics.split(/[\s,]+/);
  
  return {
    vehicle_brand: parts[0] || '',
    vehicle_model: parts[1] || '',
    vehicle_year: parts.find((part: string) => /^\d{4}$/.test(part)) || '',
    vehicle_type: 'osobní automobil',
    price: formData.price || '',
    condition: formData.vehicleCondition || '',
    highlights: formData.vehicleHighlights 
      ? formData.vehicleHighlights.split(',').map((h: string) => h.trim())
      : [],
    selling_reason: formData.sellingReason || '',
    urgency: formData.urgency || '',
    target_platforms: formData.targetPlatforms || []
  };
} 