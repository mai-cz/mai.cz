
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";
import { ToastProvider } from "@/components/ui/toast";
import AuthLayout from "@/components/AuthLayout";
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

const queryClient = new QueryClient();

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key");
}

function App() {
  return (
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <ToastProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/agents" element={<AgentsPage />} />
                <Route path="/agent/:id" element={<AgentDetail />} />
                <Route path="/search" element={<SearchResults />} />
                <Route path="/auth" element={<AuthPage />} />
                <Route path="/auth/callback" element={<AuthCallback />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/news/:slug" element={<ArticleDetail />} />
                <Route path="/community" element={<CommunityPage />} />
                <Route path="/academy" element={<AcademyPage />} />
                <Route path="/academy/course/:id" element={<CourseDetail />} />
                <Route path="/resources/:id" element={<ResourceDetail />} />
                <Route path="/saved" element={<AuthLayout><SavedResourcesPage /></AuthLayout>} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/admin" element={<AuthLayout><AdminPage /></AuthLayout>} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </ToastProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
}

export default App;
