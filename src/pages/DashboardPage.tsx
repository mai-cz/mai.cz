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
  Calendar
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
import { useWelcomeModal } from "@/hooks/useWelcomeModal";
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
import { WelcomeModal } from "@/components/onboarding/WelcomeModal";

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
const MyDataPage = lazy(() => import("@/components/dashboard/MyDataPage"));
const BrandMemoryPage = lazy(() => import("@/components/dashboard/BrandMemoryPage"));
const GuidesPage = lazy(() => import("@/components/dashboard/GuidesPage"));
const SubscriptionPage = lazy(() => import("@/components/dashboard/SubscriptionPage"));
const CommunityPage = lazy(() => import("@/components/dashboard/CommunityPage"));

// **OPTIMALIZACE**: Lazy load těžkých komponent s delayem pro méně používané stránky
const MarketplaceProdejceAgent = lazy(() => 
  new Promise(resolve => {
    setTimeout(() => {
      resolve(import("@/components/dashboard/MarketplaceProdejceAgent"));
    }, 100); // 100ms delay pro méně kritické komponenty
  }).then((module: any) => ({ default: module.default }))
);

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

// **OPTIMALIZACE**: Specific loading states pro různé stránky
const PageSuspenseLoading = ({ message = "Načítám stránku..." }: { message?: string }) => (
  <div className="flex items-center justify-center h-64">
    <div className="flex items-center gap-3">
      <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      <span className="text-gray-600">{message}</span>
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

  // Extract welcome modal functionality to custom hook
  const { showWelcomeModal, handleWelcomeModalClose } = useWelcomeModal(user, userOnboardingData);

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
      {/* Custom navbar for dashboard */}
      <nav className="py-4 border-b border-border bg-white dark:bg-background sticky top-0 z-40" role="navigation" aria-label="Dashboard navigace">
        <div className="flex items-center justify-between">
          {/* Logo vlevo - zarovnané s levým menu */}
          <div className="flex items-center gap-2" style={{ paddingLeft: "32px" }}>
            <div className="flex items-center gap-2">
              {/* Light mode logo */}
              <img 
                src="/favicon.png" 
                alt="MAI Logo" 
                className="object-contain dark:hidden"
                style={{ width: "28px", height: "28px" }}
              />
              {/* Dark mode logo */}
              <img 
                src="/logoblack.png" 
                alt="MAI Logo" 
                className="object-contain hidden dark:block"
                style={{ width: "28px", height: "28px" }}
              />
              <div className="relative">
                {/* Light mode text */}
                <span 
                  className="font-black tracking-tight bg-gradient-to-r from-blue-800 via-blue-900 to-black bg-clip-text text-transparent dark:hidden"
                  style={{
                    backgroundImage: 'linear-gradient(to right, #1e40af 0%, #1e3a8a 10%, #000000 100%)', 
                    fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif', 
                    letterSpacing: '-0.02em',
                    fontSize: "1.375rem"
                  }}
                >
                  MAI
                </span>
                {/* Dark mode text */}
                <span 
                  className="font-black tracking-tight bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent hidden dark:block"
                  style={{
                    backgroundImage: 'linear-gradient(to right, #ffffff 0%, #f5f5f5 50%, #d1d5db 100%)', 
                    fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif', 
                    letterSpacing: '-0.02em',
                    fontSize: "1.375rem"
                  }}
                >
                  MAI
                </span>
                {/* Czech flag as superscript */}
                <span className="absolute -top-0.5 -right-5 text-xs opacity-80 hover:opacity-100 transition-all duration-300 transform hover:scale-110" title="Český produkt">🇨🇿</span>
              </div>
            </div>
          </div>
          

          
          {/* Pravá část: Kredity, Postavit Agenty tlačítko, notifikace, UserMenu */}
          <div className="flex items-center gap-3 pr-6">
            <CreditsBalance 
              variant="minimal" 
              onClick={() => navigate("/dashboard/predplatne")}
            />
            
            <Button 
              className="bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white font-medium px-6 py-2 shadow-md hover:shadow-lg transition-all duration-200"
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
      
      {/* Main dashboard container - full width, full height */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left sidebar - fixed width, full height */}
        <div className="w-64 bg-white dark:bg-stone-950 border-r border-stone-200 dark:border-stone-800 flex flex-col">
          <div className="flex-shrink-0 p-6">
              <h1 className="text-xl font-bold text-stone-900 dark:text-white">Dashboard</h1>
              <p className="text-sm text-stone-600 dark:text-stone-400">AI Agenti a nástroje</p>
          </div>
          


          <nav className="flex-1 px-5 pb-4 overflow-y-auto">
            <div className="space-y-4">
              {menuSections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-2 uppercase tracking-wide">
                    {section.title}
                  </h2>
                  <div className="space-y-0.5">
                    {section.items.map((item) => {
                      const isActive = getCurrentPath(location.pathname) === item.id;
                      return (
                        <Link
                          key={item.id}
                          to={item.path}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-150 group",
                            isActive
                              ? "bg-stone-800 dark:bg-stone-700 text-white"
                              : "text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800/50 hover:text-stone-900 dark:hover:text-stone-100"
                          )}
                          onMouseEnter={() => handleMenuHover(item.id)}
                        >
                          <item.icon className={cn(
                            "h-4 w-4",
                            isActive 
                              ? "text-white" 
                              : "text-stone-500 dark:text-stone-400 group-hover:text-stone-600 dark:group-hover:text-stone-300"
                          )} />
                          <span className="text-sm font-medium">{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </nav>
        </div>
        
        {/* Main content area - flex-1, scrollable */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 px-16 py-10 bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:from-background dark:via-background dark:to-background overflow-y-auto">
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
                <Route path="rychle-funkce" element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám rychlé funkce..." />}>
                    <QuickFunctionsPage openSlidePanel={openSlidePanel} userOnboardingData={userOnboardingData} />
                  </Suspense>
                } />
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
                {/* **OPTIMALIZACE**: Monstera agent pouze při potřebě */}
                <Route path="monstera" element={
                  <Suspense fallback={<PageSuspenseLoading message="Načítám Monstera..." />}>
                    <MarketplaceProdejceAgent agentSlug="monstera" onBack={() => navigate("/dashboard")} />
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

      {/* Welcome Modal */}
      {showWelcomeModal && (
        <WelcomeModal
          user={user}
          onClose={handleWelcomeModalClose}
        />
      )}
    </div>
  );
};

export default DashboardPage;
