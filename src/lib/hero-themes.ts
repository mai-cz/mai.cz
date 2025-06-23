// Central configuration for hero section color schemes
// This ensures light mode and dark mode are managed separately and consistently

export const heroColorSchemes = {
  light: {
    // Main background gradient - PŮVODNÍ PŘED ZMĚNAMI
    mainGradient: 'bg-gradient-to-br from-white via-slate-50/30 to-blue-50/20',
    
    // Accent layers - PŮVODNÍ JEMNÉ BARVY
    accentLayer1: 'bg-gradient-to-br from-blue-50/15 via-transparent to-transparent',
    accentLayer2: 'bg-gradient-to-tl from-purple-50/10 via-transparent to-transparent',
    
    // Light effects - PŮVODNÍ SUBTLE EFEKTY
    lightEffect1: 'bg-gradient-to-r from-blue-50/20 to-transparent blur-3xl',
    lightEffect2: 'bg-gradient-to-l from-purple-50/15 to-transparent blur-3xl',
    
    // Floating orbs - PŮVODNÍ SUBTLE ORBY
    orb1: 'bg-gradient-radial from-blue-100/20 via-blue-50/8 to-transparent',
    orb2: 'bg-gradient-radial from-purple-100/15 via-purple-50/6 to-transparent',
    
    // Light rays - PŮVODNÍ BARVY
    lightRays: 'bg-gradient-to-br from-white/10 via-transparent to-transparent',
    
    // Particles - PŮVODNÍ JEMNÉ ČÁSTICE
    particles: {
      blue1: 'bg-blue-400/20',
      purple1: 'bg-purple-400/25',
      blue2: 'bg-blue-300/20',
      purple2: 'bg-purple-300/25',
      blue3: 'bg-blue-400/20'
    }
  },
  
  dark: {
    // Main background gradient - PODOBNÝ JAKO /PLATFORMA, NAPOJENO NA NAVBAR
    mainGradient: 'dark:bg-gradient-to-br dark:from-[hsl(240,8%,7%)] dark:via-gray-900 dark:to-blue-950/30',
    
    // Accent layers
    accentLayer1: 'dark:bg-gradient-to-br dark:from-blue-600/15 dark:via-transparent dark:to-purple-600/10',
    accentLayer2: 'dark:bg-gradient-to-tl dark:from-purple-600/12 dark:via-transparent dark:to-blue-600/12',
    
    // Light effects
    lightEffect1: 'dark:bg-gradient-to-r dark:from-blue-500/20 dark:via-blue-600/8 dark:to-transparent',
    lightEffect2: 'dark:bg-gradient-to-l dark:from-purple-500/15 dark:via-purple-600/6 dark:to-transparent',
    
    // Floating orbs
    orb1: 'dark:bg-gradient-radial dark:from-blue-400/12 dark:via-blue-500/6 dark:to-transparent',
    orb2: 'dark:bg-gradient-radial dark:from-purple-400/10 dark:via-purple-500/5 dark:to-transparent',
    
    // Light rays
    lightRays: 'dark:bg-gradient-to-br dark:from-white/3 dark:via-transparent dark:to-transparent',
    
    // Particles
    particles: {
      blue1: 'dark:bg-blue-400/25',
      purple1: 'dark:bg-purple-400/30',
      blue2: 'dark:bg-blue-300/25',
      purple2: 'dark:bg-purple-300/30',
      blue3: 'dark:bg-blue-400/20'
    }
  }
} as const;

// Helper function to combine light and dark mode classes
export const combineThemeClasses = (lightClass: string, darkClass: string): string => {
  return `${lightClass} ${darkClass}`;
};

// Helper to get complete gradient class
export const getHeroGradientClass = (): string => {
  return combineThemeClasses(
    heroColorSchemes.light.mainGradient,
    heroColorSchemes.dark.mainGradient
  );
};

// Helper to get accent layer classes
export const getAccentLayerClass = (layer: 1 | 2): string => {
  const lightLayer = layer === 1 ? heroColorSchemes.light.accentLayer1 : heroColorSchemes.light.accentLayer2;
  const darkLayer = layer === 1 ? heroColorSchemes.dark.accentLayer1 : heroColorSchemes.dark.accentLayer2;
  return combineThemeClasses(lightLayer, darkLayer);
}; 