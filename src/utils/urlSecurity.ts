// URL security utilities to prevent SSRF attacks and validate URLs

export interface UrlValidationResult {
  isValid: boolean;
  error?: string;
  sanitizedUrl?: string;
}

export interface UrlSecurityConfig {
  allowedProtocols: string[];
  blockedDomains: string[];
  allowedDomains?: string[];
  maxRedirects: number;
  timeout: number;
  blockedPorts: number[];
  allowPrivateIPs: boolean;
}

const DEFAULT_CONFIG: UrlSecurityConfig = {
  allowedProtocols: ['http:', 'https:'],
  blockedDomains: [
    'localhost',
    '127.0.0.1',
    '::1',
    '0.0.0.0',
    'internal',
    'admin',
    'test',
    'dev',
    'staging'
  ],
  maxRedirects: 3,
  timeout: 10000, // 10 seconds
  blockedPorts: [22, 23, 25, 53, 135, 139, 445, 993, 995, 1433, 3306, 3389, 5432, 6379],
  allowPrivateIPs: false
};

/**
 * Normalizes URL by adding protocol if missing
 */
export function normalizeUrl(url: string): string {
  // Trim whitespace
  url = url.trim();
  
  // If URL already has protocol, return as is
  if (/^https?:\/\//i.test(url)) {
    return url;
  }
  
  // If URL starts with //, add https:
  if (url.startsWith('//')) {
    return 'https:' + url;
  }
  
  // If URL looks like a domain (contains .), add https://
  if (url.includes('.') && !url.includes(' ')) {
    return 'https://' + url;
  }
  
  // Otherwise, assume it's a domain and add https://
  return 'https://' + url;
}

/**
 * Validates URL for security before processing
 */
export function validateUrlSecurity(url: string, config: UrlSecurityConfig = DEFAULT_CONFIG): UrlValidationResult {
  try {
    // Normalize URL first (add protocol if missing)
    const normalizedUrl = normalizeUrl(url);
    
    // Basic URL parsing
    const parsedUrl = new URL(normalizedUrl);
    
    // Check protocol
    if (!config.allowedProtocols.includes(parsedUrl.protocol)) {
      return {
        isValid: false,
        error: `Nepovolený protokol: ${parsedUrl.protocol}`
      };
    }

    // Check for blocked domains (exact match or subdomain)
    const hostname = parsedUrl.hostname.toLowerCase();
    const isBlocked = config.blockedDomains.some(domain => {
      const lowerDomain = domain.toLowerCase();
      return hostname === lowerDomain || hostname.endsWith('.' + lowerDomain);
    });
    
    if (isBlocked) {
      return {
        isValid: false,
        error: `Blokovaná doména: ${hostname}`
      };
    }

    // Check for allowed domains (if whitelist is specified)
    if (config.allowedDomains && config.allowedDomains.length > 0) {
      const isAllowed = config.allowedDomains.some(domain => 
        hostname === domain || hostname.endsWith('.' + domain)
      );
      if (!isAllowed) {
        return {
          isValid: false,
          error: `Doména není na seznamu povolených: ${hostname}`
        };
      }
    }

    // Check for private IP addresses
    if (!config.allowPrivateIPs && isPrivateIP(hostname)) {
      return {
        isValid: false,
        error: 'Přístup k privátním IP adresám není povolen'
      };
    }

    // Check for blocked ports
    if (parsedUrl.port) {
      const port = parseInt(parsedUrl.port, 10);
      if (config.blockedPorts.includes(port)) {
        return {
          isValid: false,
          error: `Blokovaný port: ${port}`
        };
      }
    }

    // Sanitize URL (remove dangerous components)
    const sanitizedUrl = sanitizeUrl(parsedUrl);

    return {
      isValid: true,
      sanitizedUrl
    };

  } catch (error) {
    return {
      isValid: false,
      error: 'Neplatný formát URL'
    };
  }
}

/**
 * Checks if hostname is a private IP address
 */
function isPrivateIP(hostname: string): boolean {
  // IPv4 private ranges
  const privateIPv4Patterns = [
    /^10\./,                     // 10.0.0.0/8
    /^172\.(1[6-9]|2\d|3[01])\./, // 172.16.0.0/12
    /^192\.168\./,               // 192.168.0.0/16
    /^127\./,                    // 127.0.0.0/8 (localhost)
    /^169\.254\./,               // 169.254.0.0/16 (link-local)
    /^0\./                       // 0.0.0.0/8
  ];

  // IPv6 private ranges
  const privateIPv6Patterns = [
    /^::1$/,                     // localhost
    /^fe80:/,                    // link-local
    /^fc00:/,                    // unique local
    /^fd00:/                     // unique local
  ];

  return privateIPv4Patterns.some(pattern => pattern.test(hostname)) ||
         privateIPv6Patterns.some(pattern => pattern.test(hostname));
}

/**
 * Sanitizes URL by removing dangerous components
 */
function sanitizeUrl(parsedUrl: URL): string {
  // Remove fragments and auth info for security
  parsedUrl.hash = '';
  parsedUrl.username = '';
  parsedUrl.password = '';
  
  // Normalize and return
  return parsedUrl.toString();
}

/**
 * Safely fetches URL content with security checks
 */
export async function fetchUrlSafely(url: string, config: UrlSecurityConfig = DEFAULT_CONFIG): Promise<{
  success: boolean;
  content?: string;
  title?: string;
  description?: string;
  error?: string;
}> {
  // Validate URL first
  const validation = validateUrlSecurity(url, config);
  if (!validation.isValid) {
    return {
      success: false,
      error: validation.error
    };
  }

  try {
    // Use the sanitized URL
    const urlToFetch = validation.sanitizedUrl!;

    const { supabase } = await import('@/integrations/supabase/client');
    const { data: sessionData } = await supabase.auth.getSession();
    const accessToken = sessionData.session?.access_token;

    if (!accessToken) {
      return {
        success: false,
        error: 'Pro načtení URL musíte být přihlášeni'
      };
    }

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://rfqtmyzhzfibmtxuzgpl.supabase.co";

    const response = await fetch(`${supabaseUrl}/functions/v1/url-fetcher`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
        'apikey': import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY || '',
      },
      body: JSON.stringify({ url: urlToFetch })
    });

    if (!response.ok) {
      return {
        success: false,
        error: `HTTP chyba: ${response.status}`
      };
    }

    const result = await response.json();
    
    if (!result.success) {
      return {
        success: false,
        error: result.error || 'Chyba při načítání URL'
      };
    }

    return {
      success: true,
      content: result.htmlContent || result.textContent,
      title: result.title,
      description: result.description
    };

  } catch (error: any) {
    return {
      success: false,
      error: `Chyba při načítání: ${error.message}`
    };
  }
}

/**
 * Safely parses HTML metadata without executing scripts
 */
function parseHtmlMetadata(html: string): { title?: string; description?: string } {
  const metadata: { title?: string; description?: string } = {};

  try {
    // Extract title (simple regex approach to avoid DOM parsing)
    const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
    if (titleMatch && titleMatch[1]) {
      metadata.title = titleMatch[1].trim().substring(0, 200);
    }

    // Extract meta description
    const descMatch = html.match(/<meta[^>]*name\s*=\s*["\']description["\'][^>]*content\s*=\s*["\']([^"']*)["\'][^>]*>/i);
    if (descMatch && descMatch[1]) {
      metadata.description = descMatch[1].trim().substring(0, 500);
    }

    // Try og:description as fallback
    if (!metadata.description) {
      const ogDescMatch = html.match(/<meta[^>]*property\s*=\s*["\']og:description["\'][^>]*content\s*=\s*["\']([^"']*)["\'][^>]*>/i);
      if (ogDescMatch && ogDescMatch[1]) {
        metadata.description = ogDescMatch[1].trim().substring(0, 500);
      }
    }

  } catch (error) {
    console.error('Error parsing HTML metadata:', error);
  }

  return metadata;
}

/**
 * Rate limiting for URL processing
 */
export async function checkUrlProcessingRateLimit(userId: string): Promise<{
  isAllowed: boolean;
  remainingTime: number;
}> {
  const { checkRateLimit, getRateLimitResetTime } = await import("@/utils/security");
  
  const rateLimitKey = `url_processing_${userId}_${Date.now().toString().slice(0, -5)}`;
  const isAllowed = checkRateLimit(rateLimitKey, 20, 60 * 60 * 1000); // 20 URLs per hour
  
  if (!isAllowed) {
    const remainingTime = getRateLimitResetTime(rateLimitKey, 60 * 60 * 1000);
    return { isAllowed: false, remainingTime };
  }
  
  return { isAllowed: true, remainingTime: 0 };
}

/**
 * Validates and processes URL input with comprehensive security checks
 */
export async function processUrlSecurely(url: string, userId: string): Promise<{
  success: boolean;
  data?: {
    url: string;
    title?: string;
    description?: string;
    content?: string;
  };
  error?: string;
}> {
  // Check rate limiting
  const rateLimitCheck = await checkUrlProcessingRateLimit(userId);
  if (!rateLimitCheck.isAllowed) {
    return {
      success: false,
      error: `Příliš mnoho URL požadavků. Zkuste to znovu za ${rateLimitCheck.remainingTime} minut.`
    };
  }

  // First normalize and validate URL
  const normalizedUrl = normalizeUrl(url);
  console.log('=== URL PROCESSING DEBUG ===');
  console.log('Original URL:', url);
  console.log('Normalized URL:', normalizedUrl);
  
  const validation = validateUrlSecurity(normalizedUrl);
  console.log('Validation result:', validation);
  
  if (!validation.isValid) {
    console.log('❌ URL validation failed:', validation.error);
    return {
      success: false,
      error: validation.error
    };
  }
  
  console.log('✅ URL validation passed');

  // Fetch URL safely using the normalized URL
  console.log('Fetching URL:', normalizedUrl);
  const result = await fetchUrlSafely(normalizedUrl);
  console.log('Fetch result:', result);
  
  if (!result.success) {
    console.log('❌ URL fetch failed:', result.error);
    return {
      success: false,
      error: result.error
    };
  }
  
  console.log('✅ URL fetch successful');

  return {
    success: true,
    data: {
      url: validation.sanitizedUrl || normalizedUrl, // Use sanitized URL from validation
      title: result.title,
      description: result.description,
      content: result.content
    }
  };
} 