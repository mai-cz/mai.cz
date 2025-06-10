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
          'dashboard': [
            './src/components/dashboard/OverviewPage.tsx',
            './src/components/dashboard/HistoryPage.tsx',
            './src/components/dashboard/MyDataPage.tsx',
          ],
          'dashboard-tools': [
            './src/components/dashboard/QuickFunctionsPage.tsx',
            './src/components/dashboard/CreateAgentPage.tsx',
            './src/components/dashboard/ConfigureAgentPage.tsx',
          ],
          'dashboard-misc': [
            './src/components/dashboard/CommunityPage.tsx',
            './src/components/dashboard/GuidesPage.tsx',
            './src/components/dashboard/SubscriptionPage.tsx',
          ],
          'community': [
            './src/components/community/CommunityFeed.tsx',
            './src/components/community/CommunityChat.tsx',
            './src/components/community/CommunitySidebar.tsx',
          ],
          'vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui': ['@radix-ui/react-dialog', '@radix-ui/react-tabs', '@radix-ui/react-toast'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      '@supabase/supabase-js',
    ],
  },
}));
