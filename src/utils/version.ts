// Utility pro získání verze aplikace
export const getAppVersion = (): string => {
  // V production bude verze nastavena při buildu
  return import.meta.env.VITE_APP_VERSION || '1.0.0';
};

// Formátování verze pro zobrazení
export const formatVersion = (version: string): string => {
  return `v${version}`;
}; 