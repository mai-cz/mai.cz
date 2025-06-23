// File validation and security utilities for uploads

export interface FileValidationResult {
  isValid: boolean;
  errors: string[];
}

export interface SecurityConfig {
  maxFileSizeMB: number;
  allowedTypes: string[];
  allowedExtensions: string[];
  prohibitedExtensions: string[];
  maxFilesPerUser: number;
}

const DEFAULT_CONFIG: SecurityConfig = {
  maxFileSizeMB: 10,
  allowedTypes: [
    'image/jpeg', 'image/png', 'image/gif', 'image/webp',
    'application/pdf', 'text/plain', 'text/csv',
    'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/json'
  ],
  allowedExtensions: [
    '.jpg', '.jpeg', '.png', '.gif', '.webp',
    '.pdf', '.txt', '.csv', '.xls', '.xlsx', '.doc', '.docx', '.json'
  ],
  prohibitedExtensions: [
    '.exe', '.bat', '.cmd', '.com', '.pif', '.scr', '.vbs', '.js', '.jar',
    '.sh', '.ps1', '.php', '.asp', '.aspx', '.jsp', '.py', '.pl', '.rb'
  ],
  maxFilesPerUser: 100
};

/**
 * Validates uploaded file for security and business rules
 */
export function validateFile(file: File, config: SecurityConfig = DEFAULT_CONFIG): FileValidationResult {
  const errors: string[] = [];

  // Check file size
  const fileSizeMB = file.size / (1024 * 1024);
  if (fileSizeMB > config.maxFileSizeMB) {
    errors.push(`Soubor je příliš velký. Maximum je ${config.maxFileSizeMB}MB.`);
  }

  // Check file type
  if (!config.allowedTypes.includes(file.type)) {
    errors.push(`Nepodporovaný typ souboru: ${file.type}`);
  }

  // Check file extension
  const fileExtension = getFileExtension(file.name);
  if (!config.allowedExtensions.includes(fileExtension)) {
    errors.push(`Nepodporovaná přípona souboru: ${fileExtension}`);
  }

  // Check for prohibited extensions
  if (config.prohibitedExtensions.includes(fileExtension)) {
    errors.push(`Zakázaná přípona souboru: ${fileExtension}`);
  }

  // Check file name for suspicious patterns
  if (hasSuspiciousFileName(file.name)) {
    errors.push("Název souboru obsahuje podezřelé znaky");
  }

  // Check for null bytes (potential security issue)
  if (file.name.includes('\0')) {
    errors.push("Název souboru obsahuje neplatné znaky");
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validates multiple files and checks collective limits
 */
export function validateFiles(files: FileList, currentFileCount: number = 0, config: SecurityConfig = DEFAULT_CONFIG): FileValidationResult {
  const errors: string[] = [];

  // Check total file count
  if (currentFileCount + files.length > config.maxFilesPerUser) {
    errors.push(`Překročen limit souborů na uživatele (${config.maxFilesPerUser})`);
  }

  // Validate each file
  for (let i = 0; i < files.length; i++) {
    const fileResult = validateFile(files[i], config);
    if (!fileResult.isValid) {
      errors.push(`${files[i].name}: ${fileResult.errors.join(', ')}`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Sanitizes filename for safe storage with Supabase Storage compatibility
 */
export function sanitizeFileName(fileName: string): string {
  // Remove directory traversal attempts
  const baseName = fileName.replace(/.*[\/\\]/, '');
  
  // Replace ALL special characters that could cause issues with Supabase Storage
  // Keep only alphanumeric, dots, dashes, and underscores
  const sanitized = baseName
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_{2,}/g, '_') // Replace multiple underscores with single
    .replace(/^_+|_+$/g, ''); // Remove leading/trailing underscores
  
  // Ensure filename isn't empty
  if (!sanitized || sanitized.trim() === '') {
    return 'file';
  }
  
  // Limit length to be safe for storage keys (max 50 chars for filename part)
  if (sanitized.length > 50) {
    const ext = getFileExtension(sanitized);
    const nameWithoutExt = sanitized.substring(0, sanitized.lastIndexOf('.') > 0 ? sanitized.lastIndexOf('.') : sanitized.length);
    return nameWithoutExt.substring(0, 50 - ext.length) + ext;
  }
  
  return sanitized;
}

/**
 * Generates secure file path with user isolation - Supabase Storage compatible
 */
export function generateSecureFilePath(userId: string, originalFileName: string): string {
  const timestamp = Date.now();
  const randomSuffix = Math.random().toString(36).substring(2, 8); // Shorter random suffix
  const sanitizedName = sanitizeFileName(originalFileName);
  
  // Get extension safely
  const extension = getFileExtension(sanitizedName);
  const nameWithoutExt = sanitizedName.includes('.') 
    ? sanitizedName.substring(0, sanitizedName.lastIndexOf('.'))
    : sanitizedName;
  
  // Create shorter, cleaner filename - max total length around 80 chars
  const baseName = nameWithoutExt.substring(0, 20); // Limit base name to 20 chars
  const secureFileName = `${timestamp}_${randomSuffix}_${baseName}${extension}`;
  
  // Final validation - ensure no invalid characters for Supabase
  const cleanFileName = secureFileName.replace(/[^a-zA-Z0-9._-]/g, '_');
  
  return `${userId}/${cleanFileName}`;
}

/**
 * Checks for suspicious file names that might indicate malware or attacks
 */
function hasSuspiciousFileName(fileName: string): boolean {
  const suspiciousPatterns = [
    /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i, // Windows reserved names
    /^\./,  // Hidden files (starting with dot)
    /\.(exe|bat|cmd|com|pif|scr|vbs|js|jar|sh|ps1|php|asp|aspx|jsp|py|pl|rb)$/i, // Executable extensions
    /[<>:"/\\|?*\x00-\x1f]/, // Invalid characters
    /\.{2,}/, // Multiple dots
    /\s{10,}/, // Too many spaces
  ];

  return suspiciousPatterns.some(pattern => pattern.test(fileName));
}

/**
 * Gets file extension safely
 */
function getFileExtension(fileName: string): string {
  const lastDotIndex = fileName.lastIndexOf('.');
  return lastDotIndex > 0 ? fileName.substring(lastDotIndex).toLowerCase() : '';
}

/**
 * Checks if file content matches its declared type (basic check)
 */
export function checkFileSignature(file: File): Promise<boolean> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = function(e) {
      const buffer = e.target?.result as ArrayBuffer;
      if (!buffer) {
        resolve(false);
        return;
      }

      const uint8Array = new Uint8Array(buffer);
      const signature = Array.from(uint8Array.slice(0, 8))
        .map(byte => byte.toString(16).padStart(2, '0'))
        .join('');

      // Check common file signatures
      const isValidSignature = checkSignatureMatch(signature, file.type);
      resolve(isValidSignature);
    };
    reader.onerror = () => resolve(false);
    reader.readAsArrayBuffer(file.slice(0, 8));
  });
}

/**
 * Validates file signature against declared MIME type
 */
function checkSignatureMatch(signature: string, mimeType: string): boolean {
  const signatures: { [key: string]: string[] } = {
    'image/jpeg': ['ffd8ffe0', 'ffd8ffe1', 'ffd8ffe2', 'ffd8ffe3', 'ffd8ffe8'],
    'image/png': ['89504e47'],
    'image/gif': ['47494638'],
    'application/pdf': ['25504446'],
    'text/plain': [], // Text files don't have consistent signatures
    'application/json': [], // JSON files don't have signatures
  };

  const validSignatures = signatures[mimeType];
  if (!validSignatures || validSignatures.length === 0) {
    return true; // No signature validation for this type
  }

  return validSignatures.some(validSig => signature.startsWith(validSig));
} 