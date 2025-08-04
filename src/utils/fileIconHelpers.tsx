import React from 'react';
import { 
  File, 
  FileText, 
  Image, 
  FileSpreadsheet,
  FileVideo,
  FileAudio,
  Archive,
  Code,
  FileImage,
  FileMinus,
  FileType
} from 'lucide-react';

/**
 * Enhanced file icon helpers
 * Provides consistent file type icons across the application
 * Extracted and enhanced from dashboard-utils for better modularity
 */

export type FileIconSize = 'sm' | 'md' | 'lg' | 'xl';
export type FileIconVariant = 'default' | 'colored';

interface FileIconConfig {
  icon: React.ComponentType<{ className?: string }>;
  color?: string;
  category: string;
}

/**
 * Comprehensive file type mapping
 */
const FILE_TYPE_MAPPING: Record<string, FileIconConfig> = {
  // Images
  'image/jpeg': { icon: Image, color: 'text-green-600', category: 'image' },
  'image/jpg': { icon: Image, color: 'text-green-600', category: 'image' },
  'image/png': { icon: Image, color: 'text-green-600', category: 'image' },
  'image/gif': { icon: Image, color: 'text-green-600', category: 'image' },
  'image/webp': { icon: Image, color: 'text-green-600', category: 'image' },
  'image/svg': { icon: FileImage, color: 'text-green-600', category: 'image' },
  
  // Documents
  'application/pdf': { icon: FileText, color: 'text-red-600', category: 'document' },
  'text/plain': { icon: FileText, color: 'text-gray-600', category: 'document' },
  'application/msword': { icon: FileText, color: 'text-blue-600', category: 'document' },
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': { icon: FileText, color: 'text-blue-600', category: 'document' },
  
  // Spreadsheets
  'application/vnd.ms-excel': { icon: FileSpreadsheet, color: 'text-green-700', category: 'spreadsheet' },
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': { icon: FileSpreadsheet, color: 'text-green-700', category: 'spreadsheet' },
  'text/csv': { icon: FileSpreadsheet, color: 'text-green-700', category: 'spreadsheet' },
  
  // Video
  'video/mp4': { icon: FileVideo, color: 'text-purple-600', category: 'video' },
  'video/avi': { icon: FileVideo, color: 'text-purple-600', category: 'video' },
  'video/mov': { icon: FileVideo, color: 'text-purple-600', category: 'video' },
  'video/webm': { icon: FileVideo, color: 'text-purple-600', category: 'video' },
  
  // Audio
  'audio/mp3': { icon: FileAudio, color: 'text-orange-600', category: 'audio' },
  'audio/wav': { icon: FileAudio, color: 'text-orange-600', category: 'audio' },
  'audio/ogg': { icon: FileAudio, color: 'text-orange-600', category: 'audio' },
  
  // Archives
  'application/zip': { icon: Archive, color: 'text-yellow-600', category: 'archive' },
  'application/rar': { icon: Archive, color: 'text-yellow-600', category: 'archive' },
  'application/x-tar': { icon: Archive, color: 'text-yellow-600', category: 'archive' },
  
  // Code
  'text/javascript': { icon: Code, color: 'text-yellow-500', category: 'code' },
  'text/typescript': { icon: Code, color: 'text-blue-500', category: 'code' },
  'text/html': { icon: Code, color: 'text-orange-500', category: 'code' },
  'text/css': { icon: Code, color: 'text-blue-400', category: 'code' },
  'application/json': { icon: Code, color: 'text-green-500', category: 'code' },
};

/**
 * Size mapping for icons
 */
const SIZE_MAPPING: Record<FileIconSize, string> = {
  sm: 'h-3 w-3',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
  xl: 'h-6 w-6',
};

/**
 * Get file icon configuration by MIME type
 */
export const getFileIconConfig = (fileType: string): FileIconConfig => {
  // Try exact match first
  if (FILE_TYPE_MAPPING[fileType]) {
    return FILE_TYPE_MAPPING[fileType];
  }
  
  // Try category-based matching
  if (fileType.startsWith('image/')) {
    return { icon: Image, color: 'text-green-600', category: 'image' };
  }
  if (fileType.startsWith('video/')) {
    return { icon: FileVideo, color: 'text-purple-600', category: 'video' };
  }
  if (fileType.startsWith('audio/')) {
    return { icon: FileAudio, color: 'text-orange-600', category: 'audio' };
  }
  if (fileType.includes('pdf')) {
    return { icon: FileText, color: 'text-red-600', category: 'document' };
  }
  if (fileType.includes('sheet') || fileType.includes('excel') || fileType.includes('csv')) {
    return { icon: FileSpreadsheet, color: 'text-green-700', category: 'spreadsheet' };
  }
  if (fileType.includes('word') || fileType.includes('document')) {
    return { icon: FileText, color: 'text-blue-600', category: 'document' };
  }
  if (fileType.includes('zip') || fileType.includes('rar') || fileType.includes('archive')) {
    return { icon: Archive, color: 'text-yellow-600', category: 'archive' };
  }
  
  // Default fallback
  return { icon: File, color: 'text-gray-600', category: 'unknown' };
};

/**
 * Enhanced file icon component with size and color options
 */
interface FileIconProps {
  fileType: string;
  size?: FileIconSize;
  variant?: FileIconVariant;
  className?: string;
}

export const FileIcon: React.FC<FileIconProps> = ({ 
  fileType, 
  size = 'md', 
  variant = 'default',
  className = '' 
}) => {
  const config = getFileIconConfig(fileType);
  const IconComponent = config.icon;
  const sizeClass = SIZE_MAPPING[size];
  
  const iconClassName = [
    sizeClass,
    variant === 'colored' ? config.color : '',
    className
  ].filter(Boolean).join(' ');
  
  return <IconComponent className={iconClassName} />;
};

/**
 * Get file category for grouping/filtering
 */
export const getFileCategory = (fileType: string): string => {
  return getFileIconConfig(fileType).category;
};

/**
 * Check if file type is supported for preview/processing
 */
export const isImageFile = (fileType: string): boolean => {
  return fileType.startsWith('image/');
};

export const isDocumentFile = (fileType: string): boolean => {
  return getFileCategory(fileType) === 'document';
};

export const isVideoFile = (fileType: string): boolean => {
  return fileType.startsWith('video/');
};

export const isAudioFile = (fileType: string): boolean => {
  return fileType.startsWith('audio/');
};

/**
 * Legacy compatibility function (matches original signature)
 * For gradual migration from dashboard-utils
 */
export const getFileIcon = (fileType: string, size: FileIconSize = 'md') => {
  return <FileIcon fileType={fileType} size={size} />;
};