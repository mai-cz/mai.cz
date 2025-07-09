import { supabase } from '@/integrations/supabase/client';
import { MarketplacePost, GeneratedAd } from '@/types/marketplace-prodejce';

/**
 * Save individual marketplace post to database
 */
export async function saveMarketplacePost(
  analysisId: string,
  generatedAd: GeneratedAd,
  outputFormat: string,
  userId: string,
  isPublished: boolean = true
): Promise<string | null> {
  try {
    const postData = {
      user_id: userId,
      analysis_id: analysisId,
      platform: generatedAd.platform,
      title: generatedAd.title,
      description: generatedAd.description,
      content: generatedAd.description, // For now, using description as content
      price: generatedAd.price,
      category: generatedAd.category,
      hashtags: generatedAd.hashtags || [],
      images: generatedAd.images,
      output_format: outputFormat,
      language: 'cs',
      tone: 'professional',
      seo_optimized: generatedAd.seoOptimized || true,
      call_to_action: generatedAd.callToAction,
      engagement_data: generatedAd.engagement,
      is_published: isPublished,
      published_at: isPublished ? new Date().toISOString() : null,
      shared_count: 0,
      view_count: 0
    };

    const { data, error } = await supabase
      .from('marketplace_posts')
      .insert([postData])
      .select('id')
      .single();

    if (error) {
      console.error('Error saving marketplace post:', error);
      throw error;
    }

    console.log('Marketplace post saved with ID:', data.id);
    return data.id;
  } catch (error) {
    console.error('Failed to save marketplace post:', error);
    return null;
  }
}

/**
 * Save multiple marketplace posts from generated ads
 */
export async function saveMarketplacePosts(
  analysisId: string,
  generatedAds: GeneratedAd[],
  outputFormats: string[],
  userId: string,
  isPublished: boolean = true
): Promise<string[]> {
  const savedPostIds: string[] = [];

  for (let i = 0; i < generatedAds.length; i++) {
    const ad = generatedAds[i];
    const format = outputFormats[i] || ad.platform;
    
    const postId = await saveMarketplacePost(analysisId, ad, format, userId, isPublished);
    if (postId) {
      savedPostIds.push(postId);
      // Update the generated ad with the post ID for reference
      ad.postId = postId;
    }
  }

  return savedPostIds;
}

/**
 * Get marketplace post by ID
 */
export async function getMarketplacePost(postId: string): Promise<MarketplacePost | null> {
  try {
    const { data, error } = await supabase
      .from('marketplace_posts')
      .select('*')
      .eq('id', postId)
      .single();

    if (error) {
      console.error('Error fetching marketplace post:', error);
      return null;
    }

    return data as MarketplacePost;
  } catch (error) {
    console.error('Failed to fetch marketplace post:', error);
    return null;
  }
}

/**
 * Get marketplace posts by analysis ID
 */
export async function getMarketplacePostsByAnalysis(analysisId: string): Promise<MarketplacePost[]> {
  try {
    const { data, error } = await supabase
      .from('marketplace_posts')
      .select('*')
      .eq('analysis_id', analysisId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching marketplace posts by analysis:', error);
      return [];
    }

    return data as MarketplacePost[];
  } catch (error) {
    console.error('Failed to fetch marketplace posts by analysis:', error);
    return [];
  }
}

/**
 * Get user's marketplace posts
 */
export async function getUserMarketplacePosts(userId: string, limit: number = 20): Promise<MarketplacePost[]> {
  try {
    const { data, error } = await supabase
      .from('marketplace_posts')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching user marketplace posts:', error);
      return [];
    }

    return data as MarketplacePost[];
  } catch (error) {
    console.error('Failed to fetch user marketplace posts:', error);
    return [];
  }
}

/**
 * Update marketplace post
 */
export async function updateMarketplacePost(
  postId: string,
  updates: Partial<MarketplacePost>
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('marketplace_posts')
      .update(updates)
      .eq('id', postId);

    if (error) {
      console.error('Error updating marketplace post:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Failed to update marketplace post:', error);
    return false;
  }
}

/**
 * Publish marketplace post
 */
export async function publishMarketplacePost(postId: string): Promise<boolean> {
  return updateMarketplacePost(postId, {
    is_published: true,
    published_at: new Date().toISOString()
  });
}

/**
 * Unpublish marketplace post
 */
export async function unpublishMarketplacePost(postId: string): Promise<boolean> {
  return updateMarketplacePost(postId, {
    is_published: false,
    published_at: null
  });
}

/**
 * Increment view count
 */
export async function incrementViewCount(postId: string): Promise<boolean> {
  try {
    // First get current view count
    const { data: currentPost, error: fetchError } = await supabase
      .from('marketplace_posts')
      .select('view_count')
      .eq('id', postId)
      .single();

    if (fetchError) {
      console.error('Error fetching current view count:', fetchError);
      return false;
    }

    // Update with incremented count
    const newViewCount = (currentPost.view_count || 0) + 1;
    const { error } = await supabase
      .from('marketplace_posts')
      .update({ view_count: newViewCount })
      .eq('id', postId);

    if (error) {
      console.error('Error incrementing view count:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Failed to increment view count:', error);
    return false;
  }
}

/**
 * Increment share count
 */
export async function incrementShareCount(postId: string): Promise<boolean> {
  try {
    // First get current share count
    const { data: currentPost, error: fetchError } = await supabase
      .from('marketplace_posts')
      .select('shared_count')
      .eq('id', postId)
      .single();

    if (fetchError) {
      console.error('Error fetching current share count:', fetchError);
      return false;
    }

    // Update with incremented count
    const newShareCount = (currentPost.shared_count || 0) + 1;
    const { error } = await supabase
      .from('marketplace_posts')
      .update({ shared_count: newShareCount })
      .eq('id', postId);

    if (error) {
      console.error('Error incrementing share count:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Failed to increment share count:', error);
    return false;
  }
}

/**
 * Delete marketplace post
 */
export async function deleteMarketplacePost(postId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('marketplace_posts')
      .delete()
      .eq('id', postId);

    if (error) {
      console.error('Error deleting marketplace post:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Failed to delete marketplace post:', error);
    return false;
  }
}

/**
 * Get published posts for public access
 */
export async function getPublishedPosts(limit: number = 50): Promise<MarketplacePost[]> {
  try {
    const { data, error } = await supabase
      .from('marketplace_posts')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching published posts:', error);
      return [];
    }

    return data as MarketplacePost[];
  } catch (error) {
    console.error('Failed to fetch published posts:', error);
    return [];
  }
}

/**
 * Search marketplace posts
 */
export async function searchMarketplacePosts(
  query: string,
  category?: string,
  platform?: string,
  limit: number = 20
): Promise<MarketplacePost[]> {
  try {
    let queryBuilder = supabase
      .from('marketplace_posts')
      .select('*')
      .eq('is_published', true)
      .or(`title.ilike.%${query}%,description.ilike.%${query}%`);

    if (category) {
      queryBuilder = queryBuilder.eq('category', category);
    }

    if (platform) {
      queryBuilder = queryBuilder.eq('platform', platform);
    }

    const { data, error } = await queryBuilder
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error searching marketplace posts:', error);
      return [];
    }

    return data as MarketplacePost[];
  } catch (error) {
    console.error('Failed to search marketplace posts:', error);
    return [];
  }
} 