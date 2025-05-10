
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AgentDetail from "./pages/AgentDetail";
import SearchResults from "./pages/SearchResults";
import NewsPage from "./pages/NewsPage";
import AcademyPage from "./pages/AcademyPage";
import CommunityPage from "./pages/CommunityPage";
import CourseDetail from "./pages/CourseDetail";
import ArticleDetail from "./pages/ArticleDetail";
import AuthPage from "./pages/AuthPage";
import AuthCallback from "./pages/AuthCallback";
import AuthLayout from "./components/AuthLayout";
import * as React from "react";

// Scroll restoration component with mobile optimization
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const scrollLock = useRef(false);
  
  useEffect(() => {
    // Make sure we're not in the middle of menu navigation
    if (scrollLock.current) {
      scrollLock.current = false;
      return;
    }
    
    // Use requestAnimationFrame for smoother scrolling behavior
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: "auto" // Using "auto" instead of "smooth" for better mobile performance
      });
    };
    
    // Delay slightly to ensure any UI transitions complete first
    const timeoutId = setTimeout(() => {
      requestAnimationFrame(scrollToTop);
    }, 10);
    
    return () => clearTimeout(timeoutId);
  }, [pathname]);
  
  return null;
};

// Create a client
const queryClient = new QueryClient();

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
                <Route path="/community" element={<CommunityPage />} />
                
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
            </BrowserRouter>
          </div>
        </TooltipProvider>
      </QueryClientProvider>
    </React.StrictMode>
  );
};

export default App;
