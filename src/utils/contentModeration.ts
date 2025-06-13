// Content moderation utilities for community posts and user-generated content

export interface ModerationResult {
  isAllowed: boolean;
  confidence: number;
  reasons: string[];
  flaggedWords: string[];
}

export interface ModerationConfig {
  maxLength: number;
  minLength: number;
  maxCapsPercentage: number;
  maxRepeatedChars: number;
  maxUrlCount: number;
  rateLimitMinutes: number;
  maxPostsPerHour: number;
}

const DEFAULT_CONFIG: ModerationConfig = {
  maxLength: 5000,
  minLength: 5,
  maxCapsPercentage: 70,
  maxRepeatedChars: 5,
  maxUrlCount: 3,
  rateLimitMinutes: 5,
  maxPostsPerHour: 10
};

// Prohibited content patterns
const PROHIBITED_PATTERNS = [
  // Spam patterns
  /(?:click|klik|navštivte?|visit)\s*(?:here|zde|tady|link|odkaz)/gi,
  /(?:free|zdarma|bezplatně)\s*(?:money|peníze|kredity|body)/gi,
  /(?:earn|vydělávejte?|vydělejte)\s*(?:\$|\€|kč|czk|usd|eur)/gi,
  
  // Promotional spam
  /(?:buy|kupte?|koupit|nakup)\s*(?:now|hned|teď|dnes)/gi,
  /(?:limited|omezená?)\s*(?:offer|nabídka|time|čas)/gi,
  /(?:discount|sleva|zlevn)/gi,
  
  // Contact spam
  /(?:call|volejte?|kontakt)\s*(?:me|mě|nás)/gi,
  /(?:whatsapp|telegram|viber|skype)/gi,
  
  // Suspicious links
  /bit\.ly|tinyurl|t\.co|goo\.gl|short\.link/gi,
  /(?:http|https):\/\/[^\s]+\.(?:tk|ml|ga|cf|click|download)/gi
];

// Blocked words list (can be extended)
const BLOCKED_WORDS = [
  // Czech spam keywords
  'rychlé peníze', 'snadný výdělek', 'gambling', 'casino', 'sázky',
  'viagra', 'cialis', 'pornografie', 'escort', 'prostituce',
  'pyramid scheme', 'mlm scam', 'bitcoin scam', 'investiční podvod',
  
  // English spam keywords  
  'make money fast', 'get rich quick', 'work from home', 'crypto investment',
  'trading signals', 'forex scam', 'binary options'
];

// Hate speech and inappropriate content
const HATE_SPEECH_PATTERNS = [
  /(?:hate|nenávidím|zabij)/gi,
  /(?:racist|rasist)/gi,
  /(?:nazi|nacist)/gi,
  /(?:terrorist|terorista)/gi
];

/**
 * Moderates text content for spam, inappropriate content, and policy violations
 */
export function moderateContent(content: string, config: ModerationConfig = DEFAULT_CONFIG): ModerationResult {
  const reasons: string[] = [];
  const flaggedWords: string[] = [];
  let confidence = 100;

  // Basic length validation
  if (content.length < config.minLength) {
    reasons.push("Obsah je příliš krátký");
    confidence -= 10;
  }

  if (content.length > config.maxLength) {
    reasons.push(`Obsah překračuje limit ${config.maxLength} znaků`);
    confidence -= 20;
  }

  // Check for excessive caps
  const capsCount = (content.match(/[A-Z]/g) || []).length;
  const capsPercentage = (capsCount / content.length) * 100;
  if (capsPercentage > config.maxCapsPercentage && content.length > 20) {
    reasons.push("Příliš mnoho velkých písmen (CAPS LOCK)");
    confidence -= 15;
  }

  // Check for repeated characters (spammy behavior)
  const repeatedCharsPattern = new RegExp(`(.)\\1{${config.maxRepeatedChars},}`, 'gi');
  if (repeatedCharsPattern.test(content)) {
    reasons.push("Podezřelé opakování znaků");
    confidence -= 10;
  }

  // Check for excessive URLs
  const urlPattern = /https?:\/\/[^\s]+/gi;
  const urlMatches = content.match(urlPattern) || [];
  if (urlMatches.length > config.maxUrlCount) {
    reasons.push(`Příliš mnoho odkazů (max ${config.maxUrlCount})`);
    confidence -= 25;
  }

  // Check for prohibited patterns
  for (const pattern of PROHIBITED_PATTERNS) {
    const matches = content.match(pattern);
    if (matches) {
      reasons.push("Podezřelý spam obsah");
      flaggedWords.push(...matches);
      confidence -= 30;
    }
  }

  // Check for blocked words
  const contentLower = content.toLowerCase();
  for (const blockedWord of BLOCKED_WORDS) {
    if (contentLower.includes(blockedWord.toLowerCase())) {
      reasons.push("Zakázané klíčové slovo");
      flaggedWords.push(blockedWord);
      confidence -= 25;
    }
  }

  // Check for hate speech patterns
  for (const pattern of HATE_SPEECH_PATTERNS) {
    const matches = content.match(pattern);
    if (matches) {
      reasons.push("Potenciálně nevhodný obsah");
      flaggedWords.push(...matches);
      confidence -= 50;
    }
  }

  // Check for phone numbers (potential spam)
  const phonePattern = /(?:\+420|00420)?\s*[0-9]{3}\s*[0-9]{3}\s*[0-9]{3}/gi;
  if (phonePattern.test(content)) {
    reasons.push("Obsahuje telefonní číslo");
    confidence -= 15;
  }

  // Check for email addresses (potential spam)
  const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/gi;
  const emailMatches = content.match(emailPattern) || [];
  if (emailMatches.length > 1) {
    reasons.push("Obsahuje více emailových adres");
    confidence -= 20;
  }

  return {
    isAllowed: confidence >= 50 && reasons.length < 3,
    confidence: Math.max(0, confidence),
    reasons,
    flaggedWords: [...new Set(flaggedWords)] // Remove duplicates
  };
}

/**
 * Checks if user is posting too frequently (rate limiting)
 */
export function checkPostRateLimit(userId: string, config: ModerationConfig = DEFAULT_CONFIG): {
  isAllowed: boolean;
  remainingTime: number;
} {
  const { checkRateLimit, getRateLimitResetTime } = require("@/utils/security");
  
  const rateLimitKey = `community_post_${userId}_${Date.now().toString().slice(0, -5)}`;
  const isAllowed = checkRateLimit(rateLimitKey, config.maxPostsPerHour, 60 * 60 * 1000); // 1 hour window
  
  if (!isAllowed) {
    const remainingTime = getRateLimitResetTime(rateLimitKey, 60 * 60 * 1000);
    return { isAllowed: false, remainingTime };
  }
  
  return { isAllowed: true, remainingTime: 0 };
}

/**
 * Sanitizes user input for safe display
 */
export function sanitizeUserContent(content: string): string {
  // Remove or escape potentially dangerous HTML/JS
  const sanitized = content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .replace(/data:text\/html/gi, '');

  // Limit line breaks to prevent spam
  return sanitized.replace(/\n{4,}/g, '\n\n\n');
}

/**
 * Validates URLs for safety (prevents malicious redirects)
 */
export function validateUrl(url: string): { isValid: boolean; reason?: string } {
  try {
    const parsedUrl = new URL(url);
    
    // Block suspicious domains
    const suspiciousDomains = [
      'bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'short.link',
      'clickfunnels.com', 'leadpages.com'
    ];
    
    if (suspiciousDomains.some(domain => parsedUrl.hostname.includes(domain))) {
      return { isValid: false, reason: "Podezřelá doména" };
    }

    // Block non-HTTPS for security
    if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
      return { isValid: false, reason: "Neplatný protokol" };
    }

    // Block local/private IP ranges
    const ipPattern = /^https?:\/\/(?:127\.|10\.|172\.(?:1[6-9]|2\d|3[01])\.|192\.168\.)/;
    if (ipPattern.test(url)) {
      return { isValid: false, reason: "Neplatná IP adresa" };
    }

    return { isValid: true };
  } catch (error) {
    return { isValid: false, reason: "Neplatný formát URL" };
  }
}

/**
 * Generates a content score for ranking/filtering
 */
export function scoreContent(content: string): number {
  let score = 50; // Base score

  // Length bonus (optimal range)
  if (content.length >= 50 && content.length <= 1000) {
    score += 10;
  }

  // Proper capitalization bonus
  const sentences = content.split(/[.!?]+/);
  let properCapitalization = 0;
  sentences.forEach(sentence => {
    const trimmed = sentence.trim();
    if (trimmed.length > 0 && trimmed[0] === trimmed[0].toUpperCase()) {
      properCapitalization++;
    }
  });
  
  if (sentences.length > 0 && properCapitalization / sentences.length > 0.7) {
    score += 5;
  }

  // Question bonus (encourages engagement)
  if (content.includes('?')) {
    score += 5;
  }

  // Professional keywords bonus
  const professionalKeywords = [
    'zkušenost', 'projekt', 'řešení', 'implementace', 'výsledek',
    'analýza', 'strategie', 'optimalizace', 'efektivita'
  ];
  
  const keywordCount = professionalKeywords.filter(keyword => 
    content.toLowerCase().includes(keyword)
  ).length;
  
  score += Math.min(keywordCount * 2, 10);

  return Math.max(0, Math.min(100, score));
} 