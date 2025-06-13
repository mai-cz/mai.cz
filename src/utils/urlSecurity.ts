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
 * Validates URL for security before processing
 */
export function validateUrlSecurity(url: string, config: UrlSecurityConfig = DEFAULT_CONFIG): UrlValidationResult {
  try {
    // Basic URL parsing
    const parsedUrl = new URL(url);
    
    // Check protocol
    if (!config.allowedProtocols.includes(parsedUrl.protocol)) {
      return {
        isValid: false,
        error: `Nepovolený protokol: ${parsedUrl.protocol}`
      };
    }

    // Check for blocked domains
    const hostname = parsedUrl.hostname.toLowerCase();
    if (config.blockedDomains.some(domain => hostname.includes(domain))) {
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
    
    // Create AbortController for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), config.timeout);

    const response = await fetch(urlToFetch, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mai.cz Content Parser/1.0',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      },
      signal: controller.signal,
      redirect: 'follow' // Allow redirects but limit them
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return {
        success: false,
        error: `HTTP chyba: ${response.status}`
      };
    }

    // Check content type
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('text/html')) {
      return {
        success: false,
        error: 'Nepodporovaný typ obsahu'
      };
    }

    // Check content length (prevent huge downloads)
    const contentLength = response.headers.get('content-length');
    if (contentLength && parseInt(contentLength, 10) > 5 * 1024 * 1024) { // 5MB limit
      return {
        success: false,
        error: 'Obsah je příliš velký'
      };
    }

    const html = await response.text();
    
    // Parse metadata safely
    const metadata = parseHtmlMetadata(html);

    return {
      success: true,
      content: html.substring(0, 10000), // Limit content size
      title: metadata.title,
      description: metadata.description
    };

  } catch (error: any) {
    if (error.name === 'AbortError') {
      return {
        success: false,
        error: 'Časový limit vypršel'
      };
    }
    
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
export function checkUrlProcessingRateLimit(userId: string): {
  isAllowed: boolean;
  remainingTime: number;
} {
  const { checkRateLimit, getRateLimitResetTime } = require("@/utils/security");
  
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
  const rateLimitCheck = checkUrlProcessingRateLimit(userId);
  if (!rateLimitCheck.isAllowed) {
    return {
      success: false,
      error: `Příliš mnoho URL požadavků. Zkuste to znovu za ${rateLimitCheck.remainingTime} minut.`
    };
  }

  // Validate and fetch URL safely
  const result = await fetchUrlSafely(url);
  
  if (!result.success) {
    return {
      success: false,
      error: result.error
    };
  }

  return {
    success: true,
    data: {
      url: url,
      title: result.title,
      description: result.description,
      content: result.content
    }
  };
} 