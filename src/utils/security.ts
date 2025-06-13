// Security utilities for authentication and validation

/**
 * Validates password strength
 */
export function validatePassword(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push("Heslo musí mít alespoň 8 znaků");
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push("Heslo musí obsahovat alespoň jedno velké písmeno");
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push("Heslo musí obsahovat alespoň jedno malé písmeno");
  }
  
  if (!/[0-9]/.test(password)) {
    errors.push("Heslo musí obsahovat alespoň jednu číslici");
  }
  
  // Check for common weak passwords
  const weakPasswords = [
    'password', 'heslo', '12345678', 'qwertyui', 'asdfghjk',
    'password123', 'heslo123', '123456789', 'qwerty123'
  ];
  
  if (weakPasswords.includes(password.toLowerCase())) {
    errors.push("Heslo je příliš slabé - použijte originálnější kombinaci");
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validates email format with additional security checks
 */
export function validateEmail(email: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  
  if (!email) {
    errors.push("Email je povinný");
    return { isValid: false, errors };
  }
  
  // Basic email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errors.push("Neplatný formát emailu");
  }
  
  // Check for suspicious patterns
  if (email.includes('..') || email.startsWith('.') || email.endsWith('.')) {
    errors.push("Email obsahuje neplatné znaky");
  }
  
  // Check email length
  if (email.length > 254) {
    errors.push("Email je příliš dlouhý");
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Sanitizes user input to prevent XSS attacks
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>\"']/g, '') // Remove potentially dangerous characters
    .trim()
    .substring(0, 1000); // Limit length
}

/**
 * Rate limiting helper - simple client-side implementation
 */
const attemptCounts = new Map<string, { count: number; lastAttempt: number }>();

export function checkRateLimit(identifier: string, maxAttempts: number = 5, windowMs: number = 15 * 60 * 1000): boolean {
  const now = Date.now();
  const attempts = attemptCounts.get(identifier);
  
  if (!attempts) {
    attemptCounts.set(identifier, { count: 1, lastAttempt: now });
    return true;
  }
  
  // Reset if window has passed
  if (now - attempts.lastAttempt > windowMs) {
    attemptCounts.set(identifier, { count: 1, lastAttempt: now });
    return true;
  }
  
  // Check if exceeded
  if (attempts.count >= maxAttempts) {
    return false;
  }
  
  // Increment counter
  attempts.count += 1;
  attempts.lastAttempt = now;
  attemptCounts.set(identifier, attempts);
  
  return true;
}

/**
 * Gets remaining time for rate limit in minutes
 */
export function getRateLimitResetTime(identifier: string, windowMs: number = 15 * 60 * 1000): number {
  const attempts = attemptCounts.get(identifier);
  if (!attempts) return 0;
  
  const elapsed = Date.now() - attempts.lastAttempt;
  const remaining = windowMs - elapsed;
  
  return remaining > 0 ? Math.ceil(remaining / (60 * 1000)) : 0;
} 