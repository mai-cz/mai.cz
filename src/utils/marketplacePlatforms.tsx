import React from 'react';

/**
 * Utility functions for marketplace platforms
 */

/**
 * Get display name for Czech platforms
 */
export const getPlatformDisplayName = (platform: string): string => {
  const platformNames: Record<string, string> = {
    // Czech-specific platforms
    'sauto.cz': 'Sauto.cz',
    'tipcars.cz': 'Tipcars.cz',
    'auto.cz': 'Auto.cz',
    'AAA Auto': 'AAA Auto',
    'motobazar.cz': 'Motobazar.cz',
    'auto-dily.cz': 'Auto-díly.cz',
    'motodily.cz': 'Motodíly.cz',
    'sreality.cz': 'Sreality.cz',
    'reality.cz': 'Reality.cz',
    'ulovdomov.cz': 'Ulovdomov.cz',
    'realitymix.cz': 'Realitymix.cz',
    'flatzone.cz': 'Flatzone.cz',
    'vinted.cz': 'Vinted.cz',
    'aukro.cz': 'Aukro.cz',
    'bazos.cz': 'Bazos.cz',
    'hyperinzerce.cz': 'Hyperinzerce.cz',
    'luxusni-bazar.cz': 'Luxusní-bazar.cz',
    'sportbazar.cz': 'Sportbazar.cz',
    'cyklobazar.cz': 'Cyklobazar.cz',
    'antikvariaty.cz': 'Antikvariaty.cz',
    'GameExpres.cz': 'GameExpres.cz',
    // Generic platforms
    'Facebook Marketplace': 'Facebook Marketplace',
    'Instagram': 'Instagram',
    'bazos': 'Bazos.cz',
    'facebook': 'Facebook Marketplace',
    'instagram': 'Instagram',
    'sbazar': 'Sbazar.cz',
    'pinterest': 'Pinterest',
    'linkedin': 'LinkedIn',
    'google': 'Google',
    'tiktok': 'TikTok'
  };
  
  return platformNames[platform] || platform;
};

/**
 * Get icon for platform type
 */
export const getPlatformIcon = (platform: string) => {
  const platformLower = platform.toLowerCase();
  
  // Automotive platforms
  if (platformLower.includes('auto') || platformLower.includes('sauto') || platformLower.includes('tipcars') || platformLower.includes('motobazar')) {
    return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/></svg>;
  }
  
  // Real estate platforms
  if (platformLower.includes('reality') || platformLower.includes('sreality') || platformLower.includes('ulovdomov') || platformLower.includes('flatzone')) {
    return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>;
  }
  
  // Fashion platforms
  if (platformLower.includes('vinted') || platformLower.includes('oblečení')) {
    return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>;
  }
  
  // Sports platforms
  if (platformLower.includes('sport') || platformLower.includes('cyklo') || platformLower.includes('bike')) {
    return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M17.5 5.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zM9.5 7.5c.28 0 .5.22.5.5s-.22.5-.5.5-.5-.22-.5-.5.22-.5.5-.5z"/></svg>;
  }
  
  // Social media platforms
  if (platformLower.includes('facebook') || platformLower.includes('instagram')) {
    return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>;
  }
  
  // Books platforms
  if (platformLower.includes('antikvariat') || platformLower.includes('kniha')) {
    return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/></svg>;
  }
  
  // Gaming platforms
  if (platformLower.includes('game') || platformLower.includes('gaming')) {
    return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H8v3H6v-3H3v-2h3V8h2v3h3v2zm4.5 2c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4-3c-.83 0-1.5-.67-1.5-1.5S18.67 9 19.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>;
  }
  
  // General marketplace icon
  return <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>;
};

/**
 * Get platform type/category description
 */
export const getPlatformType = (platform: string): string => {
  const platformLower = platform.toLowerCase();
  
  if (platformLower.includes('auto') || platformLower.includes('sauto') || platformLower.includes('tipcars') || platformLower.includes('motobazar')) {
    return 'Automobilový';
  }
  if (platformLower.includes('reality') || platformLower.includes('sreality') || platformLower.includes('ulovdomov') || platformLower.includes('flatzone')) {
    return 'Nemovitosti';
  }
  if (platformLower.includes('vinted')) {
    return 'Móda & Oblečení';
  }
  if (platformLower.includes('sport') || platformLower.includes('cyklo')) {
    return 'Sport & Fitness';
  }
  if (platformLower.includes('facebook') || platformLower.includes('instagram')) {
    return 'Sociální síť';
  }
  if (platformLower.includes('antikvariat') || platformLower.includes('kniha')) {
    return 'Knihy';
  }
  if (platformLower.includes('game')) {
    return 'Gaming';
  }
  
  return 'Univerzální';
}; 