// Centrální konfigurace barevného schématu pro light/dark mode
export const themeColors = {
  // Základní barevné schéma
  base: {
    light: {
      background: 'bg-background',
      foreground: 'text-foreground',
      card: 'bg-card',
      cardForeground: 'text-card-foreground',
      muted: 'bg-muted',
      mutedForeground: 'text-muted-foreground',
      border: 'border-border',
    },
    dark: {
      // Používáme stejné semantic třídy - Tailwind automaticky aplikuje dark mode
      background: 'bg-background',
      foreground: 'text-foreground',
      card: 'bg-card',
      cardForeground: 'text-card-foreground',
      muted: 'bg-muted',
      mutedForeground: 'text-muted-foreground',
      border: 'border-border',
    }
  },

  // Barevné varianty pro různé stavy a komponenty
  variants: {
    // Hlavní nadpisy
    heading: {
      primary: 'text-foreground',
      secondary: 'text-muted-foreground',
    },

    // Pozadí pro zvýrazněné sekce
    highlights: {
      blue: 'bg-blue-50 dark:bg-blue-950/30',
      purple: 'bg-purple-50 dark:bg-purple-950/30',
      green: 'bg-green-50 dark:bg-green-950/30',
      yellow: 'bg-yellow-50 dark:bg-yellow-950/30',
      orange: 'bg-orange-50 dark:bg-orange-950/30',
    },

    // Texty pro zvýrazněné sekce
    highlightTexts: {
      blue: 'text-blue-700 dark:text-blue-300',
      purple: 'text-purple-700 dark:text-purple-300',
      green: 'text-green-700 dark:text-green-300',
      yellow: 'text-yellow-700 dark:text-yellow-300',
    },

    // Bordery pro zvýrazněné sekce
    highlightBorders: {
      blue: 'border-blue-200 dark:border-blue-800',
      purple: 'border-purple-200 dark:border-purple-800',
      green: 'border-green-200 dark:border-green-800',
      yellow: 'border-yellow-200 dark:border-yellow-800',
      orange: 'border-orange-200 dark:border-orange-800',
    },

    // Ikony pozadí
    iconBackgrounds: {
      blue: 'bg-blue-500/10 dark:bg-blue-500/20',
      purple: 'bg-purple-500/10 dark:bg-purple-500/20',
      green: 'bg-green-500/10 dark:bg-green-500/20',
      gray: 'bg-muted',
    },

    // Hover stavy
    hover: {
      card: 'hover:bg-accent/50 dark:hover:bg-accent/30',
      border: 'hover:border-accent-foreground/20 dark:hover:border-accent-foreground/30',
    },

    // Badge colors
    badges: {
      top: 'bg-green-500/10 text-green-700 border-green-200 dark:bg-green-500/20 dark:text-green-300 dark:border-green-800',
      high: 'bg-blue-500/10 text-blue-700 border-blue-200 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-800',
      medium: 'bg-yellow-500/10 text-yellow-700 border-yellow-200 dark:bg-yellow-500/20 dark:text-yellow-300 dark:border-yellow-800',
      default: 'bg-muted text-muted-foreground border-border',
      blue: 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300',
      purple: 'bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300',
      green: 'bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300',
      yellow: 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300',
      orange: 'bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300',
    },

    // Icons
    icons: {
      blue: 'text-blue-600 dark:text-blue-400',
      purple: 'text-purple-600 dark:text-purple-400',
      green: 'text-green-600 dark:text-green-400',
      yellow: 'text-yellow-600 dark:text-yellow-400',
      muted: 'text-muted-foreground',
    },
  },

  // Utility funkce pro získání tříd podle kontextu
  getColorClasses: (context: 'page' | 'card' | 'highlight', variant?: string) => {
    switch (context) {
      case 'page':
        return {
          background: 'bg-background',
          text: 'text-foreground',
          muted: 'text-muted-foreground',
        };
      case 'card':
        return {
          background: 'bg-card',
          text: 'text-card-foreground',
          border: 'border-border',
          hover: 'hover:bg-accent/50',
        };
      case 'highlight':
        const color = variant || 'blue';
        return {
          background: themeColors.variants.highlights[color as keyof typeof themeColors.variants.highlights],
          text: themeColors.variants.highlightTexts[color as keyof typeof themeColors.variants.highlightTexts],
          border: themeColors.variants.highlightBorders[color as keyof typeof themeColors.variants.highlightBorders],
        };
      default:
        return {
          background: 'bg-background',
          text: 'text-foreground',
        };
    }
  },
};

// Utility funkce pro jednoduché použití
export const getThemeClasses = themeColors.getColorClasses;

// Předpřipravené kombinace tříd pro rychlé použití
export const commonThemeClasses = {
  // Hlavní kontejner stránky
  pageContainer: 'bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100 dark:from-background dark:via-background dark:to-background text-foreground',
  
  // Card komponenty
  card: 'bg-card border-border',
  cardHover: 'hover:shadow-md transition-shadow',
  border: 'border-border',
  
  // Headingy
  headingPrimary: 'text-foreground',
  headingSecondary: 'text-muted-foreground',
  
  // Muted text
  textMuted: 'text-muted-foreground',
  
  // Zvýrazněné sekce
  highlightBlue: 'bg-blue-50 dark:bg-blue-950/30',
  highlightPurple: 'bg-purple-50 dark:bg-purple-950/30',
  
  // Ikony pozadí
  iconBgBlue: 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400',
  iconBgMuted: 'bg-muted text-muted-foreground',
  
  // Prázdný stav
  emptyState: 'text-muted-foreground bg-muted/20',
};

// Utility functions for dynamic class application
export const getHighlightClass = (color: keyof typeof themeColors.variants.highlights) => 
  themeColors.variants.highlights[color];

export const getBorderClass = (color: keyof typeof themeColors.variants.highlightBorders) => 
  themeColors.variants.highlightBorders[color];

export const getIconClass = (color: keyof typeof themeColors.variants.icons) => 
  themeColors.variants.icons[color];

export const getBadgeClass = (color: keyof typeof themeColors.variants.badges) => 
  themeColors.variants.badges[color];

// Pre-prepared class combinations for common patterns
export const combinedClasses = {
  cardWithHighlight: (color: keyof typeof themeColors.variants.highlights) => 
    `${commonThemeClasses.card} ${getHighlightClass(color)} ${getBorderClass(color)}`,
  
  iconInCard: (color: keyof typeof themeColors.variants.icons) => 
    `w-5 h-5 ${getIconClass(color)}`,
    
  badgeVariant: (color: keyof typeof themeColors.variants.badges) => 
    `px-2 py-1 rounded-full text-xs font-medium ${getBadgeClass(color)}`,
}; 