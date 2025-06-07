import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ToastProvider } from "@/components/ui/toast";
import { useEffect, useState, Suspense, lazy } from "react";
import { supabase } from "@/integrations/supabase/client";

// Lazy load všech stránek pro rychlejší initial load
import Index from "./pages/Index";
const AgentDetail = lazy(() => import("./pages/AgentDetail"));
const SearchResults = lazy(() => import("./pages/SearchResults"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const AuthCallback = lazy(() => import("./pages/AuthCallback"));
const NewsPage = lazy(() => import("./pages/NewsPage"));
const ArticleDetail = lazy(() => import("./pages/ArticleDetail"));
const CommunityPage = lazy(() => import("./pages/CommunityPage"));
const AcademyPage = lazy(() => import("./pages/AcademyPage"));
const CourseDetail = lazy(() => import("./pages/CourseDetail"));
const ResourceDetail = lazy(() => import("./pages/ResourceDetail"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AgentsPage = lazy(() => import("./pages/AgentsPage"));
const AgentDetailAdmin = lazy(() => import("./pages/AgentDetailAdmin"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContentPage = lazy(() => import("./pages/ContentPage"));
const ToolDetail = lazy(() => import("./pages/ToolDetail"));
const AutomationCalculator = lazy(() => import("./pages/AutomationCalculator"));
const AutomationResult = lazy(() => import("./pages/AutomationResult"));

// Optimalizovaný QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minut
      gcTime: 1000 * 60 * 10, // 10 minut  
    },
  },
});

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (
      pathname.startsWith("/agent") ||
      pathname === "/contact" ||
      pathname.startsWith("/akademie/kurz") ||
      pathname === "/o-nas"
    ) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
}

function generateSessionId() {
  // Jednoduchý UUID v4 generátor
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    var r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// Odložené session tracking - spustí se až po načtení
function useDeferredWebSession() {
  useEffect(() => {
    // Počkáme 3 sekundy pro načtení hero sekce
    const timer = setTimeout(() => {
      const sessionKey = 'web_session_id';
      let sessionId = localStorage.getItem(sessionKey);
      if (!sessionId) {
        sessionId = generateSessionId();
        localStorage.setItem(sessionKey, sessionId);
        // Získání user agentu
        const userAgent = navigator.userAgent;
        // Zaznamenej pouze session_id a user_agent do Supabase
        supabase.from('web_sessions').insert({
          session_id: sessionId,
          user_agent: userAgent
        });
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);
}

// Loading fallback pro lazy loaded komponenty
const PageLoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
      <p className="text-gray-600">Načítám stránku...</p>
    </div>
  </div>
);

function App() {
  useDeferredWebSession();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ToastProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Suspense fallback={<PageLoadingFallback />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/platforma" element={<AgentsPage />} />
                <Route path="/platforma/:slug" element={<AgentDetail />} />
                <Route path="/hledat" element={<SearchResults />} />
                <Route path="/ucet" element={<AuthPage />} />
                <Route path="/prihlaseni" element={<AuthPage />} />
                <Route path="/registrace" element={<AuthPage />} />
                <Route path="/ucet/callback" element={<AuthCallback />} />
                <Route path="/obsah" element={<ContentPage />} />
                <Route path="/novinky" element={<NewsPage />} />
                <Route path="/novinky/:slug" element={<ArticleDetail />} />
                <Route path="/komunita" element={<CommunityPage />} />
                <Route path="/akademie" element={<AcademyPage />} />
                <Route path="/akademie/kurz/:id" element={<CourseDetail />} />
                <Route path="/zdroje/:id" element={<ResourceDetail />} />
                <Route path="/moje-ai" element={<ProfilePage />} />
                <Route path="/kontakt" element={<ContactPage />} />
                <Route path="/o-nas" element={<AboutPage />} />
                <Route path="/nahradi-te" element={<AutomationCalculator />} />
                <Route path="/nahradi-te/vysledek/:id" element={<AutomationResult />} />
                <Route path="/administrace" element={<AdminPage />} />
                <Route path="/administrace/agent/:slug" element={<AgentDetailAdmin />} />
                <Route path="/nastroje/:slug" element={<ToolDetail />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </ToastProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
