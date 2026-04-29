import { useState, useEffect, lazy, Suspense } from "react";
import { Link, useLocation, useNavigate, Routes, Route, Navigate } from "react-router-dom";
import { 
  Brain, 
  Database, 
  BookOpen, 
  CreditCard, 
  Users, 
  Plus,
  Settings,
  BarChart3,
  FileText,
  Home,
  Upload,
  Type,
  LinkIcon,
  File,
  Image,
  FileSpreadsheet,
  Zap,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  ShoppingBag,
  Megaphone,
  Download,
  Trash2,
  ExternalLink,
  Shield,
  Clock,
  History,
  Bell,
  Sparkles,
  Copy,
  Mail,
  Linkedin,
  MessageSquare,
  Newspaper,
  Heart,
  Share2,
  TrendingUp,
  Calendar,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { 
  UploadedFile,
  UserUrl,
  UserText,
  UserActivity,
  QuickFunctionHistory,
  MenuSection,
  MenuItem,
  UserOnboardingData,
  SlidePanelState
} from "@/types/dashboard";
import { menuSections } from "@/config/dashboard-menu";
import { formatFileSize, getFileIcon, getCurrentPath, scrollToTop } from "@/utils/dashboard-utils";
import { useUserActivities } from "@/hooks/useUserActivities";
import { useSlidePanel } from "@/hooks/useSlidePanel";
import { useAuthOnboarding } from "@/hooks/useAuthOnboarding";
import { useUserData } from "@/hooks/useUserData";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { supabase } from "../lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { useErrorHandler } from "@/hooks/useErrorHandler";
import Logo from "@/components/Logo";
import UserMenu from "@/components/navigation/UserMenu";
import NotificationDropdown from "@/components/navigation/NotificationDropdown";
import CreditsBalance from "@/components/credits/CreditsBalance";

import { ChatWidget } from "@/components/chat/ChatWidget";


import { QuickFunctionSlidePanel } from '../components/QuickFunctionSlidePanel';
import { QuickFunctionDetailModal } from '../components/QuickFunctionDetailModal';
import { DashboardLoading } from "@/components/ui/dashboard-loading";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";

// **OPTIMALIZACE**: Lazy load velkých komponent
const OverviewPage = lazy(() => import("@/components/dashboard/OverviewPage"));
const HistoryPage = lazy(() => import("@/components/dashboard/HistoryPage"));
const CreateAgentPage = lazy(() => import("@/components/dashboard/CreateAgentPage"));
const ConfigureAgentPage = lazy(() => import("@/components/dashboard/ConfigureAgentPage"));
const QuickFunctionsPage = lazy(() => import("@/components/dashboard/QuickFunctionsPage"));
const StudioPage = lazy(() => import("@/components/studio/StudioPage"));
const TextStudio = lazy(() => import("@/components/studio/text/TextStudio"));
const ImageStudio = lazy(() => import("@/components/studio/image/ImageStudio"));
const VideoStudio = lazy(() => import("@/components/studio/video/VideoStudio"));
const MyDataPage = lazy(() => import("@/components/dashboard/MyDataPage"));
const BrandMemoryPage = lazy(() => import("@/components/dashboard/BrandMemoryPage"));
const GuidesPage = lazy(() => import("@/components/dashboard/GuidesPage"));
const SubscriptionPage = lazy(() => import("@/components/dashboard/SubscriptionPage"));
const CommunityPage = lazy(() => import("@/components/dashboard/CommunityPage"));

// **OPTIMALIZACE**: Lazy load těžkých komponent s delayem pro méně používané stránky
const MarketplaceProdejceAgent = lazy(() => import("@/components/dashboard/MarketplaceProdejceAgent"));



// **OPTIMALIZACE**: Rychlé skeleton loading komponenty
const QuickSkeleton = () => (
  <div className="animate-pulse">
    <div className="h-8 bg-muted rounded w-48 mb-4"></div>
    <div className="space-y-3">
      <div className="h-4 bg-muted rounded"></div>
      <div className="h-4 bg-muted rounded w-3/4"></div>
      <div className="h-4 bg-muted rounded w-1/2"></div>
    </div>
  </div>
);

// **OPTIMALIZACE**: Specific loading states pro různé stránky - Spotify Style
const PageSuspenseLoading = ({ message = "Načítám stránku..." }: { message?: string }) => (
  <div className="flex items-center justify-center h-64">
    <div className="flex items-center gap-3">
      <div className="w-6 h-6 border-2 border-slate-700 dark:border-slate-400 border-t-transparent rounded-full animate-spin"></div>
      <span className="text-sm text-gray-600 dark:text-gray-400">{message}</span>
    </div>
  </div>
);

const DashboardPage = () => {
  // Extract authentication and onboarding functionality to custom hook
  const {
    user,
    userOnboardingData,
    isInitialLoading,
    showOnboarding,
    hasOnboardingBeenChecked,
    fetchUser,
    loadUserOnboardingData,
    handleOnboardingComplete
  } = useAuthOnboarding();

  // Extract user activities functionality to custom hook
  const {
    userActivities,
    quickFunctionHistory,
    isLoadingActivities,
    isLoadingHistory,
    loadUserActivities,
    logActivity,
    loadQuickFunctionHistory
  } = useUserActivities();

  // Extract slide panel functionality to custom hook
  const { slidePanel, openSlidePanel, closeSlidePanel } = useSlidePanel();

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<QuickFunctionHistory | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [activeHistoryTab, setActiveHistoryTab] = useState("activities");
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const errorHandler = useErrorHandler();

  // Extract user data functionality to custom hook
  const {
    // State - data collections
    uploadedFiles,
    userUrls,
    userTexts,
    
    // State - inputs
    urlInput,
    setUrlInput,
    textInput,
    setTextInput,
    
    // State - upload progress
    uploadProgress,
    isUploading,
    
    // State - loading indicators
    isLoadingFiles,
    isLoadingUrls,
    isLoadingTexts,
    isSavingUrl,
    isSavingText,
    
    // Actions - loading data
    loadUserFiles,
    loadUserUrls,
    loadUserTexts,
    
    // Actions - saving data
    saveUrl,
    saveText,
    
    // Actions - deleting data
    deleteFile,
    deleteUrl,
    deleteText,
    updateText,
    
    // Actions - downloading
    downloadFile,
    
    // Actions - form handlers
    handleUrlSubmit,
    handleTextSubmit,
    handleFileUpload,
  } = useUserData({ 
    user, 
    toast, 
    errorHandler, 
    logActivity 
  });

  // **OPTIMALIZACE**: Prioritní načítání - nejdřív user, pak postupně data
  useEffect(() => {
    // **RYCHLOST**: Fetch user okamžitě
    fetchUser();
  }, []);

  // **SCROLL TO TOP**: Centrální scroll to top při přechodu mezi stránkami dashboardu
  useEffect(() => {
    // Scroll to top při každé změně cesty v dashboardu
    scrollToTop('smooth');
  }, [location.pathname]);

  // **OPTIMALIZACE**: Progressive data loading - načítej jen to co potřebuješ
  useEffect(() => {
    if (!user) return;
    
    const currentPath = getCurrentPath(location.pathname);
    
    // **RYCHLOST**: Okamžité načtení minimálních dat pro overview
    if (currentPath === "overview" || currentPath === "" || currentPath === "/") {
      // Pro overview stačí jen základní aktivity (na pozadí)
      if (userActivities.length === 0 && !isLoadingActivities) {
        // Načti jen 5 nejnovějších aktivit pro rychlý start
        loadUserActivities(user.id).catch(console.error);
      }
      // History načti až po chvilce
      setTimeout(() => {
        if (quickFunctionHistory.length === 0 && !isLoadingHistory) {
          loadQuickFunctionHistory(user.id).catch(console.error);
        }
      }, 500);
      return;
    }
    
    // **OPTIMALIZACE**: Selektivní načítání jen pro aktuální stránku
    const loadPageData = async () => {
      switch (currentPath) {
        case "moje-data":
          // Data načti postupně, ne všechno najednou
          if (uploadedFiles.length === 0 && !isLoadingFiles) {
            loadUserFiles(user.id).catch(console.error);
          }
          // URL a texty s mírným zpožděním
          setTimeout(() => {
            if (userUrls.length === 0 && !isLoadingUrls) {
              loadUserUrls(user.id).catch(console.error);
            }
          }, 200);
          setTimeout(() => {
            if (userTexts.length === 0 && !isLoadingTexts) {
              loadUserTexts(user.id).catch(console.error);
            }
          }, 400);
          break;
          
        case "history":
          // Pro historii načti všechny typy dat postupně
          if (quickFunctionHistory.length === 0) {
            loadQuickFunctionHistory(user.id).catch(console.error);
          }
          if (userActivities.length === 0) {
            setTimeout(() => {
              loadUserActivities(user.id).catch(console.error);
            }, 300);
          }
          break;
          
        case "rychle-funkce":
          // Pro rychlé funkce stačí jen history
          if (quickFunctionHistory.length === 0) {
            loadQuickFunctionHistory(user.id).catch(console.error);
          }
          break;
          
        // Ostatní stránky načtou data podle potřeby
      }
    };
    
    loadPageData();
  }, [user, location.pathname]);

  // Menu hover handler - simplified for now
  const handleMenuHover = (pageId: string) => {
    // **OPTIMALIZACE**: Možné prefetch při hover, zatím vypnuto pro performance
    // TODO: Implementovat prefetch strategii
  };

  if (isInitialLoading) {
    return <DashboardLoading message="Načítám Vaše AI..." />; // Loading or redirect
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Onboarding Wizard */}
      {showOnboarding && user && (
        <OnboardingWizard 
          user={user} 
          onComplete={handleOnboardingComplete}
        />
      )}
      {/* Custom navbar for dashboard - Spotify Style */}
      <nav className="h-16 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md sticky top-0 z-40" role="navigation" aria-label="Dashboard navigace">
        <div className="flex items-center justify-between h-full px-6">
          {/* Logo vlevo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <img 
                src="/favicon.png" 
                alt="MAI Logo" 
                className="object-contain w-7 h-7"
              />
              <span className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                MAI
              </span>
            </div>
          </Link>
          {/* Pravá část: Kredity, Postavit Agenty tlačítko, notifikace, UserMenu */}
          <div className="flex items-center gap-3">
            <CreditsBalance 
              variant="minimal" 
              onClick={() => navigate("/dashboard/predplatne")}
            />
            
            <Button 
              className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-semibold px-6 h-10 rounded-full shadow-sm hover:shadow-md transition-all duration-200"
              onClick={() => navigate("/dashboard/vytvorit-agenta")}
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Postavit Agenty
            </Button>
            
            <NotificationDropdown />
            
            <UserMenu />
          </div>
        </div>
      </nav>
      
      {/* Main dashboard container - Stripe Style */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left sidebar - Stripe Clean */}
        <div className={cn(
          "relative bg-gray-50 dark:bg-gray-900 flex flex-col border-r border-gray-200 dark:border-gray-800 transition-all duration-300 overflow-hidden",
          isSidebarCollapsed ? "w-20" : "w-64"
        )}>
          {/* Subtle decorative background elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full -mr-16 -mt-16 pointer-events-none"></div>
          <div className="absolute bottom-20 left-0 w-24 h-24 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 rounded-full -ml-12 pointer-events-none"></div>
          
          <div className={cn(
            "flex-shrink-0 border-b border-gray-200 dark:border-gray-800 transition-all duration-300 relative z-10",
            isSidebarCollapsed ? "px-4 py-6" : "px-6 py-6"
          )}>
            {!isSidebarCollapsed ? (
              <>
                <h1 className="text-lg font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">Dashboard</h1>
                <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-1 font-normal">AI Agenti a nástroje</p>
              </>
            ) : (
              <div className="flex justify-center">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 flex items-center justify-center shadow-sm">
                  <Brain className="h-4 w-4 text-white dark:text-gray-900" />
                </div>
              </div>
            )}
          </div>

          <nav className="flex-1 px-3 py-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-gray-800 scrollbar-track-transparent relative z-10">
            <div className="space-y-6">
              {menuSections.map((section) => (
                <div key={section.title}>
                  {!isSidebarCollapsed && (
                    <h2 className="text-[10px] font-semibold text-gray-500 dark:text-gray-500 mb-2 px-3 uppercase tracking-wider">
                      {section.title}
                    </h2>
                  )}
                  <div className="space-y-0.5">
                    {section.items.map((item) => {
                      const isActive = getCurrentPath(location.pathname) === item.id;
                      return (
                        <Link
                          key={item.id}
                          to={item.path}
                          className={cn(
                            "group flex items-center gap-3 rounded-lg text-left transition-all duration-200",
                            isSidebarCollapsed ? "px-3 py-2.5 justify-center" : "px-3 py-2",
                            isActive
                              ? "bg-white dark:bg-gray-800 text-gray-950 dark:text-white shadow-sm border border-gray-200 dark:border-gray-700"
                              : "text-gray-600 dark:text-gray-400 hover:text-gray-950 dark:hover:text-white hover:bg-white/50 dark:hover:bg-gray-800/50"
                          )}
                          onMouseEnter={() => handleMenuHover(item.id)}
                          title={isSidebarCollapsed ? item.label : undefined}
                        >
                          <item.icon className={cn(
                            "h-[18px] w-[18px] flex-shrink-0 transition-colors",
                            isActive 
                              ? "text-gray-950 dark:text-white" 
                              : "text-gray-400 dark:text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300"
                          )} />
                          {!isSidebarCollapsed && (
                            <span className={cn(
                              "text-[13px] transition-colors",
                              isActive ? "font-semibold" : "font-normal"
                            )}>{item.label}</span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </nav>

          <div className={cn(
            "flex-shrink-0 border-t border-gray-200 dark:border-gray-800 p-4 relative z-10",
            isSidebarCollapsed ? "justify-center" : ""
          )}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className={cn(
                "w-full hover:bg-white/50 dark:hover:bg-gray-800/50 transition-all duration-200 text-gray-600 dark:text-gray-400 h-9 rounded-lg",
                isSidebarCollapsed ? "justify-center px-2" : "justify-start"
              )}
            >
              {isSidebarCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <>
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  <span className="text-[12px] font-normal">Skrýt menu</span>
                </>
              )}
            </Button>
          </div>
        </div>
        
        {/* Main content area - Spotify Clean */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 px-8 py-8 bg-white dark:bg-gray-950 overflow-y-auto">
            <Routes>
                {/* **OPTIMALIZACE**: Wrap každou route v Suspense */}
                <Route index element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám přehled..." />}>
                    <OverviewPage 
                      user={user}
                      uploadedFiles={uploadedFiles}
                      userUrls={userUrls}
                      userTexts={userTexts}
                      userActivities={userActivities}
                      quickFunctionHistory={quickFunctionHistory}
                      isLoadingActivities={isLoadingActivities}
                      isLoadingHistory={isLoadingHistory}
                      userOnboardingData={userOnboardingData}
                    />
                  </Suspense>
                } />
                <Route path="historie" element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám historii..." />}>
                    <HistoryPage 
                      userActivities={userActivities}
                      quickFunctionHistory={quickFunctionHistory}
                      isLoadingActivities={isLoadingActivities}
                      isLoadingHistory={isLoadingHistory}
                      setSelectedHistoryItem={setSelectedHistoryItem}
                      setIsDetailModalOpen={setIsDetailModalOpen}
                    />
                  </Suspense>
                } />
                <Route path="vytvorit-agenta" element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám agenty..." />}>
                    <CreateAgentPage />
                  </Suspense>
                } />
                <Route path="agent/:slug" element={
                  <Suspense fallback={<PageSuspenseLoading message="Konfiguruji agenta..." />}>
                    <ConfigureAgentPage />
                  </Suspense>
                } />
                <Route path="studio" element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám AI Studio..." />}>
                    <StudioPage />
                  </Suspense>
                } />
                <Route path="studio/text" element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám Text Studio..." />}>
                    <TextStudio />
                  </Suspense>
                } />
                <Route path="studio/image" element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám Obrázek Studio..." />}>
                    <ImageStudio />
                  </Suspense>
                } />
                <Route path="studio/video" element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám Video Studio..." />}>
                    <VideoStudio />
                  </Suspense>
                } />
                <Route path="rychle-funkce" element={<Navigate to="/dashboard/studio" replace />} />
                <Route path="rychle-funkce/*" element={<Navigate to="/dashboard/studio" replace />} />
                <Route path="moje-data" element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám vaše data..." />}>
                    <MyDataPage 
                      uploadedFiles={uploadedFiles}
                      userUrls={userUrls}
                      userTexts={userTexts}
                      urlInput={urlInput}
                      textInput={textInput}
                      uploadProgress={uploadProgress}
                      isUploading={isUploading}
                      isLoadingFiles={isLoadingFiles}
                      isLoadingUrls={isLoadingUrls}
                      isLoadingTexts={isLoadingTexts}
                      isSavingUrl={isSavingUrl}
                      isSavingText={isSavingText}
                      setUrlInput={setUrlInput}
                      setTextInput={setTextInput}
                      handleUrlSubmit={handleUrlSubmit}
                      handleTextSubmit={handleTextSubmit}
                      handleFileUpload={handleFileUpload}
                      downloadFile={downloadFile}
                      deleteFile={deleteFile}
                      deleteUrl={deleteUrl}
                      deleteText={deleteText}
                      formatFileSize={formatFileSize}
                      getFileIcon={getFileIcon}
                      updateText={updateText}
                    />
                  </Suspense>
                } />
                <Route path="moje-znacka" element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám Moji Značku..." />}>
                    <BrandMemoryPage />
                  </Suspense>
                } />
                <Route path="navody" element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám návody..." />}>
                    <GuidesPage />
                  </Suspense>
                } />
                <Route path="predplatne" element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám předplatné..." />}>
                    <SubscriptionPage />
                  </Suspense>
                } />
                <Route path="komunita" element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám komunitu..." />}>
                    <CommunityPage />
                  </Suspense>
                } />

                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
          </div>
        </div>
      </div>
      
      {/* Chat Widget */}
      <ChatWidget />
      
      {/* Quick Function Detail Modal */}
      <QuickFunctionDetailModal
        isOpen={isDetailModalOpen}
        onOpenChange={setIsDetailModalOpen}
        item={selectedHistoryItem}
      />

      {/* Quick Function Slide Panel */}
      <QuickFunctionSlidePanel
        type={slidePanel.type as any}
        title={slidePanel.title}
        description={slidePanel.description}
        icon={slidePanel.icon}
        isOpen={slidePanel.isOpen}
        onClose={closeSlidePanel}
        onContentGenerated={() => user && loadQuickFunctionHistory(user.id)}
        preFilledData={slidePanel.preFilledData}
      />

    </div>
  );
};

export default DashboardPage;
