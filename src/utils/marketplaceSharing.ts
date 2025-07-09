import { SocialPlatformConfig, SharingData, SharingResult } from '@/types/marketplace-prodejce';

// Social platform configurations with Czech-specific optimizations
export const SOCIAL_PLATFORMS: Record<string, SocialPlatformConfig> = {
  facebook: {
    name: 'Facebook',
    shareUrl: 'https://www.facebook.com/sharer/sharer.php',
    icon: '📘',
    color: '#1877F2',
    maxTitleLength: 120,
    maxDescriptionLength: 300,
    supportsImages: true
  },
  linkedin: {
    name: 'LinkedIn',
    shareUrl: 'https://www.linkedin.com/sharing/share-offsite/',
    icon: '💼',
    color: '#0A66C2',
    maxTitleLength: 150,
    maxDescriptionLength: 600,
    supportsImages: true
  },
  twitter: {
    name: 'Twitter/X',
    shareUrl: 'https://twitter.com/intent/tweet',
    icon: '🐦',
    color: '#1DA1F2',
    maxTitleLength: 280,
    maxDescriptionLength: 280,
    supportsImages: true
  },
  pinterest: {
    name: 'Pinterest',
    shareUrl: 'https://pinterest.com/pin/create/button/',
    icon: '📌',
    color: '#E60023',
    maxTitleLength: 100,
    maxDescriptionLength: 500,
    supportsImages: true
  },
  whatsapp: {
    name: 'WhatsApp',
    shareUrl: 'https://wa.me/',
    icon: '💬',
    color: '#25D366',
    maxTitleLength: 200,
    maxDescriptionLength: 1000,
    supportsImages: false
  },
  telegram: {
    name: 'Telegram',
    shareUrl: 'https://t.me/share/url',
    icon: '✈️',
    color: '#0088CC',
    maxTitleLength: 200,
    maxDescriptionLength: 1000,
    supportsImages: false
  },
  email: {
    name: 'Email',
    shareUrl: 'mailto:',
    icon: '📧',
    color: '#6B7280',
    maxTitleLength: 200,
    maxDescriptionLength: 2000,
    supportsImages: false
  }
};

/**
 * Generate sharing URL for a specific platform
 */
export function generateSharingUrl(platform: string, data: SharingData): string {
  const config = SOCIAL_PLATFORMS[platform];
  if (!config) {
    throw new Error(`Nepodporovaná platforma: ${platform}`);
  }

  // Truncate content to platform limits
  const title = truncateText(data.title, config.maxTitleLength);
  const description = truncateText(data.description, config.maxDescriptionLength);

  const params = new URLSearchParams();

  switch (platform) {
    case 'facebook':
      params.append('u', data.url);
      // Facebook ignoruje title a description parametry, čte metadata ze stránky
      break;

    case 'linkedin':
      params.append('url', data.url);
      params.append('title', title);
      params.append('summary', description);
      break;

    case 'twitter': {
      const tweetText = `${title}\n\n${description}`;
      const hashtagsText = data.hashtags?.map(tag => `#${tag}`).join(' ') || '';
      const fullText = `${tweetText}\n\n${hashtagsText}\n\n${data.url}`;
      params.append('text', truncateText(fullText, 280));
      break;
    }

    case 'pinterest':
      params.append('url', data.url);
      params.append('description', `${title} - ${description}`);
      if (data.image) {
        params.append('media', data.image);
      }
      break;

    case 'whatsapp': {
      const whatsappText = `${title}\n\n${description}\n\n${data.url}`;
      return `${config.shareUrl}?text=${encodeURIComponent(whatsappText)}`;
    }

    case 'telegram':
      params.append('url', data.url);
      params.append('text', `${title}\n\n${description}`);
      break;

    case 'email': {
      const subject = encodeURIComponent(title);
      const body = encodeURIComponent(`${description}\n\nZobrazit více: ${data.url}`);
      return `${config.shareUrl}?subject=${subject}&body=${body}`;
    }

    default:
      throw new Error(`Neimplementovaná platforma: ${platform}`);
  }

  return `${config.shareUrl}?${params.toString()}`;
}

/**
 * Open sharing dialog for a platform
 */
export function shareOnPlatform(platform: string, data: SharingData): SharingResult {
  try {
    const shareUrl = generateSharingUrl(platform, data);
    
    // Open in new window/tab
    const popup = window.open(
      shareUrl,
      '_blank',
      'width=600,height=500,scrollbars=yes,resizable=yes'
    );

    if (!popup) {
      throw new Error('Popup bylo zablokováno prohlížečem');
    }

    return {
      platform,
      shareUrl,
      success: true
    };
  } catch (error) {
    return {
      platform,
      shareUrl: '',
      success: false,
      error: error instanceof Error ? error.message : 'Neznámá chyba'
    };
  }
}

/**
 * Share on multiple platforms
 */
export function shareOnMultiplePlatforms(platforms: string[], data: SharingData): SharingResult[] {
  return platforms.map(platform => shareOnPlatform(platform, data));
}

/**
 * Generate marketplace post URL for sharing
 */
export function generatePostUrl(postId: string, baseUrl: string = window.location.origin): string {
  return `${baseUrl}/marketplace/post/${postId}`;
}

/**
 * Prepare sharing data from marketplace post
 */
export function prepareSharingData(
  postId: string,
  title: string,
  description: string,
  price?: number,
  images?: string[],
  hashtags?: string[]
): SharingData {
  const postUrl = generatePostUrl(postId);
  
  // Create engaging title with price if available
  const sharingTitle = price 
    ? `${title} - ${formatPrice(price)} Kč`
    : title;

  // Add call-to-action to description
  const sharingDescription = `${description}\n\n🔥 Zobrazit detaily a kontaktovat prodejce`;

  return {
    url: postUrl,
    title: sharingTitle,
    description: sharingDescription,
    image: images?.[0],
    hashtags: hashtags || ['prodej', 'bazar', 'marketplace']
  };
}

/**
 * Get available platforms for sharing
 */
export function getAvailablePlatforms(): string[] {
  return Object.keys(SOCIAL_PLATFORMS);
}

/**
 * Get platform configuration
 */
export function getPlatformConfig(platform: string): SocialPlatformConfig | null {
  return SOCIAL_PLATFORMS[platform] || null;
}

/**
 * Validate sharing data
 */
export function validateSharingData(data: SharingData): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.url || !isValidUrl(data.url)) {
    errors.push('Neplatná URL');
  }

  if (!data.title || data.title.trim().length === 0) {
    errors.push('Název je povinný');
  }

  if (!data.description || data.description.trim().length === 0) {
    errors.push('Popis je povinný');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Copy sharing link to clipboard
 */
export async function copyToClipboard(postId: string): Promise<boolean> {
  try {
    const url = generatePostUrl(postId);
    await navigator.clipboard.writeText(url);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}

// Helper functions

function truncateText(text: string, maxLength?: number): string {
  if (!maxLength || text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength - 3) + '...';
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('cs-CZ').format(price);
}

function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Track sharing analytics
 */
export async function trackSharing(postId: string, platform: string): Promise<void> {
  try {
    // This would typically call an analytics service
    console.log(`Sharing tracked: Post ${postId} shared on ${platform}`);
    
    // You could also update the shared_count in the database here
    // await incrementShareCount(postId);
  } catch (error) {
    console.error('Failed to track sharing:', error);
  }
} 