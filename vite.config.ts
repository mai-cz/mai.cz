import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunk pro hlavní knihovny
          vendor: ['react', 'react-dom'],
          // UI knihovny odděleně
          ui: ['@radix-ui/react-slot', '@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu'],
          // Router a queries
          routing: ['react-router-dom', '@tanstack/react-query'],
          // Supabase a auth
          backend: ['@supabase/supabase-js'],
          // Utility knihovny
          utils: ['clsx', 'tailwind-merge', 'date-fns', 'zod'],
          // Framer motion a animace
          animations: ['framer-motion'],
        },
      },
    },
    // Optimalizované chunking
    chunkSizeWarningLimit: 1000,
    // Preload modules
    modulePreload: {
      polyfill: true,
    },
  },
  // Optimalizované dependencies - odstraníme problematické exclude
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      '@supabase/supabase-js',
    ],
    exclude: [
      // Pouze velké knihovny co se skutečně mají načíst později
      'framer-motion',
    ],
  },
}));
