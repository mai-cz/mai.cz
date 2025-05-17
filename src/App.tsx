import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import * as React from "react";

// Lazy-loaded components - zlepšuje dobu prvního načtení
const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AgentDetail = lazy(() => import("./pages/AgentDetail"));
const SearchResults = lazy(() => import("./pages/SearchResults"));
const NewsPage = lazy(() => import("./pages/NewsPage"));
const AcademyPage = lazy(() => import("./pages/AcademyPage"));
const CommunityPage = lazy(() => import("./pages/CommunityPage"));
const CourseDetail = lazy(() => import("./pages/CourseDetail"));
const ArticleDetail = lazy(() => import("./pages/ArticleDetail"));
const ResourceDetail = lazy(() => import("./pages/ResourceDetail"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const AuthCallback = lazy(() => import("./pages/AuthCallback"));
const AuthLayout = lazy(() => import("./components/AuthLayout"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const SavedResourcesPage = lazy(() => import("./pages/SavedResourcesPage"));

// Jednoduchá loading komponenta
const Loading = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
  </div>
);

// Scroll restoration component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    // Optimalizované scrollování - bez animace pro rychlejší odezvu
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
};

// Předběžné načtení hlavních komponent
const Prefetch = () => {
  useEffect(() => {
    // Načtení hlavních podstránek po načtení hlavní stránky
    const prefetchImportant = () => {
      // Předběžné načtení často navštěvovaných stránek
      import("./pages/AgentDetail");
      import("./pages/SearchResults");
    };
    
    // Načtení po idle čase - když už je stránka načtená
    if (window.requestIdleCallback) {
      window.requestIdleCallback(prefetchImportant, { timeout: 2000 });
    } else {
      setTimeout(prefetchImportant, 1000);
    }
  }, []);
  
  return null;
};

// Optimalizace QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minut
      retry: 1,
    },
  },
});

const App = () => {
  return (
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <div className="bg-white">
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <ScrollToTop />
              <Prefetch />
              <Suspense fallback={<Loading />}>
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Index />} />
                  <Route path="/agent/:id" element={<AgentDetail />} />
                  <Route path="/search" element={<SearchResults />} />
                  <Route path="/marketplace" element={<Index />} />
                  <Route path="/news" element={<NewsPage />} />
                  <Route path="/news/:id" element={<ArticleDetail />} />
                  <Route path="/academy" element={<AcademyPage />} />
                  <Route path="/academy/:id" element={<CourseDetail />} />
                  <Route path="/academy/course/:id" element={<CourseDetail />} />
                  <Route path="/academy/article/:id" element={<ArticleDetail />} />
                  <Route path="/academy/resource/:id" element={<ResourceDetail />} />
                  <Route path="/community" element={<CommunityPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/saved-resources" element={<SavedResourcesPage />} />
                  
                  {/* Auth Routes */}
                  <Route path="/prihlaseni" element={<AuthPage />} />
                  <Route path="/registrace" element={<AuthPage />} />
                  <Route path="/auth/callback" element={<AuthCallback />} />
                  
                  {/* Protected Routes */}
                  <Route element={<AuthLayout />}>
                    {/* Add your protected routes here */}
                    {/* <Route path="/dashboard" element={<Dashboard />} /> */}
                  </Route>
                  
                  {/* Catch-all route */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </div>
        </TooltipProvider>
      </QueryClientProvider>
    </React.StrictMode>
  );
};

export default App;
