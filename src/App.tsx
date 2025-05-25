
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
import ResourceDetail from "./pages/ResourceDetail";
import AuthPage from "./pages/AuthPage";
import AuthCallback from "./pages/AuthCallback";
import AuthLayout from "./components/AuthLayout";
import ContactPage from "./pages/ContactPage";
import SavedResourcesPage from "./pages/SavedResourcesPage";
import AdminPage from "./pages/AdminPage";
import * as React from "react";

// Scroll restoration component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    // Simply set the window scroll position to top
    // Using a direct approach without animations
    window.scrollTo(0, 0);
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
                <Route path="/academy/resource/:id" element={<ResourceDetail />} />
                <Route path="/community" element={<CommunityPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/saved-resources" element={<SavedResourcesPage />} />
                <Route path="/admin" element={<AdminPage />} />
                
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
