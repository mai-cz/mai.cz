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

  // Centrální palety pro modály - čisté, minimalistické, profesionální
  modal: {
    // Základní modal struktura
    container: 'bg-background border-border',
    backdrop: 'bg-black/50',
    
    // Header sekce
    header: {
      background: 'bg-background',
      border: 'border-b border-border',
      title: 'text-foreground font-semibold',
      subtitle: 'text-muted-foreground text-sm',
      closeButton: 'text-muted-foreground hover:text-foreground hover:bg-accent rounded-md',
    },
    
    // Content sekce
    content: {
      background: 'bg-background',
      text: 'text-foreground',
      mutedText: 'text-muted-foreground',
      section: 'bg-muted/20 border border-border rounded-lg',
      sectionTitle: 'text-foreground font-medium',
    },
    
    // Form elementy
    form: {
      label: 'text-foreground font-medium text-sm',
      input: 'bg-background border-border text-foreground placeholder:text-muted-foreground',
      inputFocus: 'focus:border-primary focus:ring-1 focus:ring-primary',
      select: 'bg-background border-border text-foreground',
      textarea: 'bg-background border-border text-foreground placeholder:text-muted-foreground',
    },
    
    // Sidebar/Right panel
    sidebar: {
      background: 'bg-muted/30',
      border: 'border-l border-border',
      section: 'bg-background border border-border rounded-lg',
      title: 'text-foreground font-medium',
      subtitle: 'text-muted-foreground text-sm',
      item: 'bg-background hover:bg-accent border border-border rounded-md transition-colors',
      itemSelected: 'bg-primary/10 border-primary/20 text-primary',
    },
    
    // Footer/Actions
    footer: {
      background: 'bg-muted/20',
      border: 'border-t border-border',
      buttonPrimary: 'bg-primary hover:bg-primary/90 text-primary-foreground',
      buttonSecondary: 'bg-background hover:bg-accent text-foreground border border-border',
      buttonDanger: 'bg-destructive hover:bg-destructive/90 text-destructive-foreground',
    },
    
    // Status indikátory
    status: {
      info: {
        background: 'bg-blue-50 dark:bg-blue-950/30',
        text: 'text-blue-700 dark:text-blue-300',
        border: 'border-blue-200 dark:border-blue-800',
        icon: 'text-blue-600 dark:text-blue-400',
      },
      success: {
        background: 'bg-green-50 dark:bg-green-950/30',
        text: 'text-green-700 dark:text-green-300',
        border: 'border-green-200 dark:border-green-800',
        icon: 'text-green-600 dark:text-green-400',
      },
      warning: {
        background: 'bg-yellow-50 dark:bg-yellow-950/30',
        text: 'text-yellow-700 dark:text-yellow-300',
        border: 'border-yellow-200 dark:border-yellow-800',
        icon: 'text-yellow-600 dark:text-yellow-400',
      },
      error: {
        background: 'bg-red-50 dark:bg-red-950/30',
        text: 'text-red-700 dark:text-red-300',
        border: 'border-red-200 dark:border-red-800',
        icon: 'text-red-600 dark:text-red-400',
      },
    },
    
    // Loading stavy
    loading: {
      background: 'bg-background',
      spinner: 'text-primary',
      text: 'text-foreground',
      progress: 'bg-primary',
      progressBackground: 'bg-muted',
    },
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
  pageContainer: 'text-foreground',
  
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

// Centrální modální palety pro snadné použití
export const modalClasses = {
  // Kompletní modal kontejner
  container: `fixed inset-0 z-50 flex items-center justify-center p-4`,
  backdrop: `fixed inset-0 ${themeColors.modal.backdrop}`,
  panel: `relative ${themeColors.modal.container} rounded-2xl shadow-2xl max-h-[90vh] w-full max-w-6xl`,
  
  // Header komponenty
  header: `${themeColors.modal.header.background} ${themeColors.modal.header.border} p-6 rounded-t-2xl`,
  headerTitle: `${themeColors.modal.header.title} text-2xl`,
  headerSubtitle: `${themeColors.modal.header.subtitle} mt-1`,
  headerClose: `${themeColors.modal.header.closeButton} p-2 transition-colors`,
  
  // Content sekce
  content: `${themeColors.modal.content.background} flex-1 overflow-hidden`,
  contentText: themeColors.modal.content.text,
  contentMuted: themeColors.modal.content.mutedText,
  section: `${themeColors.modal.content.section} p-4`,
  sectionTitle: `${themeColors.modal.content.sectionTitle} mb-3`,
  
  // Form komponenty
  formLabel: `${themeColors.modal.form.label} mb-2 block`,
  formInput: `${themeColors.modal.form.input} ${themeColors.modal.form.inputFocus} w-full px-3 py-2 rounded-md border transition-colors`,
  formTextarea: `${themeColors.modal.form.textarea} ${themeColors.modal.form.inputFocus} w-full px-3 py-2 rounded-md border transition-colors resize-none`,
  formSelect: `${themeColors.modal.form.select} w-full px-3 py-2 rounded-md border`,
  
  // Sidebar/Right panel
  sidebar: `${themeColors.modal.sidebar.background} ${themeColors.modal.sidebar.border} flex-shrink-0`,
  sidebarSection: `${themeColors.modal.sidebar.section} p-4 m-4`,
  sidebarTitle: `${themeColors.modal.sidebar.title} text-lg`,
  sidebarSubtitle: `${themeColors.modal.sidebar.subtitle}`,
  sidebarItem: `${themeColors.modal.sidebar.item} p-3 cursor-pointer`,
  sidebarItemSelected: `${themeColors.modal.sidebar.itemSelected} p-3`,
  
  // Footer/Actions
  footer: `${themeColors.modal.footer.background} ${themeColors.modal.footer.border} p-6 rounded-b-2xl`,
  buttonPrimary: `${themeColors.modal.footer.buttonPrimary} px-6 py-3 rounded-lg font-medium transition-colors`,
  buttonSecondary: `${themeColors.modal.footer.buttonSecondary} px-6 py-3 rounded-lg font-medium transition-colors`,
  buttonDanger: `${themeColors.modal.footer.buttonDanger} px-6 py-3 rounded-lg font-medium transition-colors`,
  
  // Status komponenty
  statusInfo: `${themeColors.modal.status.info.background} ${themeColors.modal.status.info.border} ${themeColors.modal.status.info.text} p-4 rounded-lg border`,
  statusSuccess: `${themeColors.modal.status.success.background} ${themeColors.modal.status.success.border} ${themeColors.modal.status.success.text} p-4 rounded-lg border`,
  statusWarning: `${themeColors.modal.status.warning.background} ${themeColors.modal.status.warning.border} ${themeColors.modal.status.warning.text} p-4 rounded-lg border`,
  statusError: `${themeColors.modal.status.error.background} ${themeColors.modal.status.error.border} ${themeColors.modal.status.error.text} p-4 rounded-lg border`,
  
  // Loading komponenty
  loadingContainer: `${themeColors.modal.loading.background} flex flex-col items-center justify-center h-full space-y-8 p-8`,
  loadingSpinner: `${themeColors.modal.loading.spinner}`,
  loadingText: `${themeColors.modal.loading.text}`,
  loadingProgress: `${themeColors.modal.loading.progress} h-2 rounded-full transition-all duration-500`,
  loadingProgressBg: `${themeColors.modal.loading.progressBackground} rounded-full h-2`,
};

// Utility funkce pro získání modal tříd
export const getModalClasses = (component: keyof typeof modalClasses) => modalClasses[component];

// Utility pro status ikony
export const getStatusIconClass = (status: 'info' | 'success' | 'warning' | 'error') => 
  themeColors.modal.status[status].icon; 