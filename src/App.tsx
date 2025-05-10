
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AgentDetail from "./pages/AgentDetail";
import SearchResults from "./pages/SearchResults";
import GuidesPage from "./pages/GuidesPage";
import NewsPage from "./pages/NewsPage";
import AcademyPage from "./pages/AcademyPage";
import CourseDetail from "./pages/CourseDetail";
import ArticleDetail from "./pages/ArticleDetail";
import AuthPage from "./pages/AuthPage";
import AuthCallback from "./pages/AuthCallback";
import AuthLayout from "./components/AuthLayout";
import * as React from "react";

// Create a client
const queryClient = new QueryClient();

const App = () => {
  return (
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/agent/:id" element={<AgentDetail />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/marketplace" element={<Index />} />
              <Route path="/guides" element={<GuidesPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/news/:id" element={<ArticleDetail />} />
              <Route path="/academy" element={<AcademyPage />} />
              <Route path="/academy/:id" element={<CourseDetail />} />
              <Route path="/academy/course/:id" element={<CourseDetail />} />
              <Route path="/academy/article/:id" element={<ArticleDetail />} />
              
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
        </TooltipProvider>
      </QueryClientProvider>
    </React.StrictMode>
  );
};

export default App;
