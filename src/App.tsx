import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ToastProvider } from "@/components/ui/toast";
import Index from "./pages/Index";
import AgentDetail from "./pages/AgentDetail";
import SearchResults from "./pages/SearchResults";
import AuthPage from "./pages/AuthPage";
import AuthCallback from "./pages/AuthCallback";
import NewsPage from "./pages/NewsPage";
import ArticleDetail from "./pages/ArticleDetail";
import CommunityPage from "./pages/CommunityPage";
import AcademyPage from "./pages/AcademyPage";
import CourseDetail from "./pages/CourseDetail";
import ResourceDetail from "./pages/ResourceDetail";
import SavedResourcesPage from "./pages/SavedResourcesPage";
import ContactPage from "./pages/ContactPage";
import AdminPage from "./pages/AdminPage";
import NotFound from "./pages/NotFound";
import AgentsPage from "./pages/AgentsPage";
import { useEffect } from "react";

const queryClient = new QueryClient();

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname.startsWith("/agent") || pathname === "/contact") {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ToastProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/agents" element={<AgentsPage />} />
              <Route path="/agent/:id" element={<AgentDetail />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/prihlaseni" element={<AuthPage />} />
              <Route path="/registrace" element={<AuthPage />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/news/:slug" element={<ArticleDetail />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/academy" element={<AcademyPage />} />
              <Route path="/academy/course/:id" element={<CourseDetail />} />
              <Route path="/resources/:id" element={<ResourceDetail />} />
              <Route path="/saved" element={<SavedResourcesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
