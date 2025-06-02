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
import ProfilePage from "./pages/ProfilePage";
import ContactPage from "./pages/ContactPage";
import AdminPage from "./pages/AdminPage";
import NotFound from "./pages/NotFound";
import AgentsPage from "./pages/AgentsPage";
import AgentDetailAdmin from "./pages/AgentDetailAdmin";
import { useEffect } from "react";

const queryClient = new QueryClient();

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (
      pathname.startsWith("/agent") ||
      pathname === "/contact" ||
      pathname.startsWith("/akademie/kurz")
    ) {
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
              <Route path="/agenti" element={<AgentsPage />} />
              <Route path="/agenti/:id" element={<AgentDetail />} />
              <Route path="/hledat" element={<SearchResults />} />
              <Route path="/ucet" element={<AuthPage />} />
              <Route path="/prihlaseni" element={<AuthPage />} />
              <Route path="/registrace" element={<AuthPage />} />
              <Route path="/ucet/callback" element={<AuthCallback />} />
              <Route path="/novinky" element={<NewsPage />} />
              <Route path="/novinky/:slug" element={<ArticleDetail />} />
              <Route path="/komunita" element={<CommunityPage />} />
              <Route path="/akademie" element={<AcademyPage />} />
              <Route path="/akademie/kurz/:id" element={<CourseDetail />} />
              <Route path="/zdroje/:id" element={<ResourceDetail />} />
              <Route path="/moje-ai" element={<ProfilePage />} />
              <Route path="/kontakt" element={<ContactPage />} />
              <Route path="/administrace" element={<AdminPage />} />
              <Route path="/administrace/agent/:id" element={<AgentDetailAdmin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
