import React from "react";
import { Image, FileText, FileSpreadsheet, File } from "lucide-react";

/**
 * Formats file size from bytes to human readable format
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Returns appropriate icon for file type
 */
export const getFileIcon = (fileType: string) => {
  if (fileType.startsWith('image/')) return <Image className="h-4 w-4" />;
  if (fileType.includes('pdf')) return <FileText className="h-4 w-4" />;
  if (fileType.includes('sheet') || fileType.includes('excel')) return <FileSpreadsheet className="h-4 w-4" />;
  return <File className="h-4 w-4" />;
};

/**
 * Gets current path from location pathname for dashboard navigation
 */
export const getCurrentPath = (pathname: string): string => {
  if (pathname === "/dashboard") return "overview";
  if (pathname.includes("/historie")) return "history";
  if (pathname.includes("/vytvorit-agenta")) return "create-agent";
  if (pathname.includes("/agent/")) return "configure-agent";
  if (pathname.includes("/rychle-funkce")) return "quick-functions";
  if (pathname.includes("/moje-data")) return "my-data";
  if (pathname.includes("/brand-memory")) return "brand-memory";
  if (pathname.includes("/predplatne")) return "subscription";
  if (pathname.includes("/navody")) return "guides";
  if (pathname.includes("/komunita")) return "community";
  return "overview";
}; 