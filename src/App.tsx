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
import ChatbotConfig from "./pages/admin/ChatbotConfig";
import NotFound from "./pages/NotFound";
import AgentsPage from "./pages/AgentsPage";
import PlatformPage from "./pages/PlatformPage";
import AgentDetailAdmin from "./pages/AgentDetailAdmin";
import AboutPage from "./pages/AboutPage";
import ContentPage from "./pages/ContentPage";
import ToolDetail from "./pages/ToolDetail";
import AutomationCalculator from "./pages/AutomationCalculator";
import AutomationResult from "./pages/AutomationResult";
import CookiesPage from "./pages/CookiesPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import DashboardPage from "./pages/DashboardPage";
import QuickFunctionResultPage from "./pages/QuickFunctionResultPage";
import DocumentationPage from "./pages/DocumentationPage";
import MarketplaceSharedPost from "./pages/MarketplaceSharedPost";
import MarketplaceAnalysisDetail from "./pages/MarketplaceAnalysisDetail";
import PricingPage from "./pages/PricingPage";
import WebRedesignPage from "./pages/WebRedesignPage";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

const queryClient = new QueryClient();

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Always scroll to top on route change for these pages
    if (
      pathname === "/" ||
      pathname.startsWith("/agenti") ||
      pathname === "/platforma" ||
      pathname === "/obsah" ||
      pathname === "/komunita" ||
      pathname === "/kontakt" ||
      pathname === "/o-nas" ||
      pathname === "/cenik" ||
      pathname.startsWith("/akademie") ||
      pathname.startsWith("/novinky") ||
      pathname === "*" // 404 page
    ) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
}

function generateSessionId() {
  // Jednoduchý UUID v4 generátor
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

function useWebSession() {
  useEffect(() => {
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
  }, []);
}

function App() {
  useWebSession();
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
              <Route path="/platforma" element={<PlatformPage />} />
              <Route path="/agenti" element={<AgentsPage />} />
              <Route path="/agenti/:slug" element={<AgentDetail />} />
              <Route path="/hledat" element={<SearchResults />} />
              <Route path="/search" element={<SearchResults />} />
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
              <Route path="/mujprofil" element={<ProfilePage />} />
              <Route path="/kontakt" element={<ContactPage />} />
              <Route path="/o-nas" element={<AboutPage />} />
              <Route path="/riziko" element={<AutomationCalculator />} />
              <Route path="/riziko/vysledek/:id" element={<AutomationResult />} />
              <Route path="/administrace" element={<AdminPage />} />
              <Route path="/administrace/agent/:slug" element={<AgentDetailAdmin />} />
              <Route path="/admin/chatbot-config" element={<ChatbotConfig />} />
              <Route path="/nastroje/:slug" element={<ToolDetail />} />
              <Route path="/cookies" element={<CookiesPage />} />
              <Route path="/soukromi" element={<PrivacyPage />} />
              <Route path="/podminky" element={<TermsPage />} />
              <Route path="/dashboard/*" element={<DashboardPage />} />
              <Route path="/quick-function-result/:id" element={<QuickFunctionResultPage />} />
              <Route path="/dokumentace" element={<DocumentationPage />} />
              <Route path="/marketplace/post/:id" element={<MarketplaceSharedPost />} />
              <Route path="/marketplace/shared/:shareToken" element={<MarketplaceSharedPost />} />
              <Route path="/marketplace/analysis/:analysisId" element={<MarketplaceAnalysisDetail />} />
              <Route path="/cenik" element={<PricingPage />} />
              <Route path="/web" element={<WebRedesignPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
