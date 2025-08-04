import { markdownToHtml } from '@/utils/markdown';
import { VehicleListingResponse, VehicleInfo, ImageAnalysis, PlatformListing } from '../types/panel-types';

/**
 * Utility functions for formatting vehicle listing responses
 * Extracted from QuickFunctionSlidePanel.tsx for better organization
 */

export const formatVehicleListingResponse = (result: VehicleListingResponse): string => {
  const { vehicleInfo, imageAnalysis, platformListings } = result;
  
  let html = `<div class="space-y-8">`;
  
  // Vehicle Overview Section
  html += formatVehicleOverviewSection(vehicleInfo);

  // AI Analysis Section (if available)
  if (imageAnalysis && imageAnalysis.confidence > 0) {
    html += formatImageAnalysisSection(imageAnalysis);
  }

  // Platform Listings Section
  html += formatPlatformListingsSection(platformListings);

  // Professional recommendations
  html += formatRecommendationsSection();

  html += `</div>`;

  return html;
};

const formatVehicleOverviewSection = (vehicleInfo: VehicleInfo): string => {
  return `
    <div class="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
      <h2 class="text-2xl font-bold mb-4 text-blue-900 dark:text-blue-100">🚗 Přehled vozidla</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p class="text-sm text-slate-600 dark:text-slate-400">Vozidlo</p>
          <p class="font-semibold text-slate-900 dark:text-slate-100">${vehicleInfo.brand} ${vehicleInfo.model} ${vehicleInfo.year || ''}</p>
        </div>
        <div>
          <p class="text-sm text-slate-600 dark:text-slate-400">Cena</p>
          <p class="font-semibold text-green-600 dark:text-green-400">${vehicleInfo.price}</p>
        </div>
        <div>
          <p class="text-sm text-slate-600 dark:text-slate-400">Stav</p>
          <p class="font-semibold text-slate-900 dark:text-slate-100">${vehicleInfo.condition}</p>
        </div>
        <div>
          <p class="text-sm text-slate-600 dark:text-slate-400">Typ</p>
          <p class="font-semibold text-slate-900 dark:text-slate-100">${vehicleInfo.vehicleType}</p>
        </div>
      </div>
    </div>
  `;
};

const formatImageAnalysisSection = (imageAnalysis: ImageAnalysis): string => {
  return `
    <div class="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
      <h2 class="text-xl font-bold mb-4 text-purple-900 dark:text-purple-100">🤖 AI Analýza fotografií</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p class="text-sm text-slate-600 dark:text-slate-400">Detekce</p>
          <p class="font-semibold text-slate-900 dark:text-slate-100">${imageAnalysis.brand} ${imageAnalysis.model}</p>
        </div>
        <div>
          <p class="text-sm text-slate-600 dark:text-slate-400">Spolehlivost</p>
          <p class="font-semibold text-blue-600 dark:text-blue-400">${imageAnalysis.confidence}%</p>
        </div>
      </div>
      ${imageAnalysis.highlights?.length > 0 ? `
        <div class="mt-4">
          <p class="text-sm text-slate-600 dark:text-slate-400 mb-2">Pozitiva</p>
          <div class="flex flex-wrap gap-2">
            ${imageAnalysis.highlights.map(h => `<span class="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-1 rounded text-sm">${h}</span>`).join('')}
          </div>
        </div>
      ` : ''}
      ${imageAnalysis.estimatedValue ? `
        <div class="mt-4">
          <p class="text-sm text-slate-600 dark:text-slate-400">AI odhad hodnoty</p>
          <p class="font-semibold text-green-600 dark:text-green-400">${imageAnalysis.estimatedValue}</p>
        </div>
      ` : ''}
    </div>
  `;
};

const formatPlatformListingsSection = (platformListings: Record<string, PlatformListing>): string => {
  let html = `
    <div class="space-y-6">
      <h2 class="text-2xl font-bold text-slate-900 dark:text-slate-100">📱 Inzeráty pro jednotlivé platformy</h2>
  `;

  Object.entries(platformListings).forEach(([platform, listing]: [string, PlatformListing]) => {
    const color = getPlatformColor(platform);
    
    html += `
      <div class="bg-gradient-to-r ${color} p-6 rounded-lg border" data-platform="${platform}">
        <div class="flex justify-between items-start mb-4">
          <h3 class="text-lg font-semibold text-slate-900 dark:text-slate-100">${listing.platform}</h3>
          <div class="flex items-center gap-3">
            <div class="text-sm text-slate-500 dark:text-slate-400">
              ${listing.metadata.charCount}/${listing.metadata.maxChars} znaků
            </div>
            <button 
              class="preview-button px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors flex items-center gap-1"
              data-platform="${platform}"
              data-listing='${JSON.stringify(listing).replace(/'/g, '&apos;')}'
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
              </svg>
              Náhled
            </button>
          </div>
        </div>
        <div class="p-4 rounded border border-gray-200 dark:border-gray-700">
          <div class="prose prose-sm max-w-none dark:prose-invert text-slate-700 dark:text-slate-300">${markdownToHtml(listing.content)}</div>
        </div>
        <div class="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Cílová skupina: ${listing.metadata.audience} • Tón: ${listing.metadata.tone}
        </div>
      </div>
    `;
  });

  html += `</div>`;
  return html;
};

const formatRecommendationsSection = (): string => {
  return `
    <div class="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
      <h3 class="text-lg font-semibold mb-3 text-emerald-900 dark:text-emerald-100">💡 Profesionální doporučení</h3>
      <ul class="space-y-2 text-sm text-slate-700 dark:text-slate-300">
        <li>✅ Použijte kvalitní fotografie z více úhlů</li>
        <li>✅ Zveřejněte inzeráty v pracovní dny dopoledne</li>
        <li>✅ Odpovídejte na dotazy rychle a profesionálně</li>
        <li>✅ Buďte transparentní ohledně stavu vozidla</li>
        <li>✅ Připravte si všechny dokumenty předem</li>
      </ul>
    </div>
  `;
};

const getPlatformColor = (platform: string): string => {
  const platformColors: Record<string, string> = {
    'sauto': 'from-blue-50 to-cyan-50 border-blue-200 dark:from-blue-900/20 dark:to-cyan-900/20 dark:border-blue-800',
    'tipcars': 'from-orange-50 to-red-50 border-orange-200 dark:from-orange-900/20 dark:to-red-900/20 dark:border-orange-800',
    'facebook': 'from-indigo-50 to-blue-50 border-indigo-200 dark:from-indigo-900/20 dark:to-blue-900/20 dark:border-indigo-800',
    'bazos': 'from-green-50 to-emerald-50 border-green-200 dark:from-green-900/20 dark:to-emerald-900/20 dark:border-green-800'
  };
  
  return platformColors[platform] || 'from-gray-50 to-slate-50 border-gray-200 dark:from-gray-900/20 dark:to-slate-900/20 dark:border-gray-800';
};