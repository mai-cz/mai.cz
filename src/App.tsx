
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
import CourseDetail from "./pages/CourseDetail"; // Přidejte import
import ArticleDetail from "./pages/ArticleDetail";
import AuthPage from "./pages/AuthPage";
import AuthCallback from "./pages/AuthCallback";
import AuthLayout from "./components/AuthLayout";

const queryClient = new QueryClient();

const App = () => (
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
          <Route path="/academy/:id" element={<CourseDetail />} /> {/* Přidejte novou cestu */}
          <Route path="/academy/course/:id" element={<CourseDetail />} /> {/* Alternativní cesta */}
          <Route path="/academy/:id" element={<ArticleDetail />} />
          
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
);

export default App;
