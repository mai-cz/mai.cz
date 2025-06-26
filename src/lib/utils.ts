import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Utility classes for consistent modal sizing
export const modalSizes = {
  // Kompaktní velikosti pro lepší UX
  sm: "w-[90vw] max-w-md h-auto max-h-[70vh]",
  md: "w-[90vw] max-w-lg h-auto max-h-[75vh]", 
  lg: "w-[92vw] max-w-2xl h-auto max-h-[80vh]",
  xl: "w-[95vw] max-w-4xl h-auto max-h-[85vh]",
  
  // Formulářové modaly
  form: "w-[90vw] max-w-2xl h-auto max-h-[80vh] overflow-y-auto",
  
  // Detailní modaly s více obsahem
  detail: "w-[95vw] max-w-3xl h-auto max-h-[85vh] overflow-hidden flex flex-col",
  
  // Admin modaly pro správu
  admin: "w-[95vw] max-w-4xl h-auto max-h-[85vh] overflow-y-auto",
}
