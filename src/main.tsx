import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/hooks/useTheme";
import { ErrorBoundary } from "@/components/ErrorBoundary";

// Import all pages
import Index from "./pages/Index";
import DashboardPage from "./pages/DashboardPage";
import PlatformPage from "./pages/PlatformPage";
import AgentsPage from "./pages/AgentsPage";
import AgentDetail from "./pages/AgentDetail";
import AgentDetailAdmin from "./pages/AgentDetailAdmin";
import ContentPage from "./pages/ContentPage";
import CommunityPage from "./pages/CommunityPage";
import AuthPage from "./pages/AuthPage";
import AdminPage from "./pages/AdminPage";
import AuthCallback from "./pages/AuthCallback";
import NotFound from "./pages/NotFound";
import NewsPage from "./pages/NewsPage";
import ArticleDetail from "./pages/ArticleDetail";
import ResourceDetail from "./pages/ResourceDetail";
import ToolDetail from "./pages/ToolDetail";
import CourseDetail from "./pages/CourseDetail";
import AcademyPage from "./pages/AcademyPage";
import AutomationCalculator from "./pages/AutomationCalculator";
import AutomationResult from "./pages/AutomationResult";
import SearchResults from "./pages/SearchResults";
import QuickFunctionResultPage from "./pages/QuickFunctionResultPage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import CookiesPage from "./pages/CookiesPage";
import ProfilePage from "./pages/ProfilePage";
import PaymentSuccessPage from "./pages/PaymentSuccessPage";

import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider defaultTheme="system" storageKey="mai-theme">
          <TooltipProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/dashboard/*" element={<DashboardPage />} />
                <Route path="/platforma" element={<PlatformPage />} />
                <Route path="/agenti" element={<AgentsPage />} />
                <Route path="/agent/:slug" element={<AgentDetail />} />
                <Route path="/admin/agent/:slug" element={<AgentDetailAdmin />} />
                <Route path="/obsah" element={<ContentPage />} />
                <Route path="/komunita" element={<CommunityPage />} />
                <Route path="/prihlaseni" element={<AuthPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/auth/callback" element={<AuthCallback />} />
                <Route path="/novinky" element={<NewsPage />} />
                <Route path="/clanek/:slug" element={<ArticleDetail />} />
                <Route path="/resource/:id" element={<ResourceDetail />} />
                <Route path="/tool/:id" element={<ToolDetail />} />
                <Route path="/course/:id" element={<CourseDetail />} />
                <Route path="/akademie" element={<AcademyPage />} />
                <Route path="/kalkulacka-automatizace" element={<AutomationCalculator />} />
                <Route path="/vysledek-automatizace" element={<AutomationResult />} />
                <Route path="/vyhledavani" element={<SearchResults />} />
                <Route path="/funkce/:functionType/vysledek" element={<QuickFunctionResultPage />} />
                <Route path="/kontakt" element={<ContactPage />} />
                <Route path="/o-nas" element={<AboutPage />} />
                <Route path="/ochrana-soukromi" element={<PrivacyPage />} />
                <Route path="/podminky-uziti" element={<TermsPage />} />
                <Route path="/cookies" element={<CookiesPage />} />
                <Route path="/mujprofil" element={<ProfilePage />} />
                <Route path="/payment-success" element={<PaymentSuccessPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
      <Toaster />
      <Sonner />
    </ErrorBoundary>
  </StrictMode>
);
