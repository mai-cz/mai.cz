import { useState, useEffect } from "react";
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
import { formatFileSize, getFileIcon, getCurrentPath } from "@/utils/dashboard-utils";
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
import PlatformSearch from "@/components/navigation/PlatformSearch";
import { ChatWidget } from "@/components/chat/ChatWidget";

import { QuickFunctionSlidePanel } from '../components/QuickFunctionSlidePanel';
import { QuickFunctionDetailModal } from '../components/QuickFunctionDetailModal';
import SubscriptionPlans from "@/components/subscription/SubscriptionPlans";
import CommunityFeed from "@/components/community/CommunityFeed";
import CommunityChat from "@/components/community/CommunityChat";
import CommunitySidebar from "@/components/community/CommunitySidebar";
import SubscriptionPage from "@/components/dashboard/SubscriptionPage";
import GuidesPage from "@/components/dashboard/GuidesPage";
import CommunityPage from "@/components/dashboard/CommunityPage";
import CreateAgentPage from "@/components/dashboard/CreateAgentPage";
import ConfigureAgentPage from "@/components/dashboard/ConfigureAgentPage";
import QuickFunctionsPage from "@/components/dashboard/QuickFunctionsPage";
import OverviewPage from "@/components/dashboard/OverviewPage";
import HistoryPage from "@/components/dashboard/HistoryPage";
import MyDataPage from "@/components/dashboard/MyDataPage";
import { DashboardLoading } from "@/components/ui/dashboard-loading";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";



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

  useEffect(() => {
    fetchUser(loadUserActivities);
  }, []);

  // Load data based on current page
  useEffect(() => {
    if (!user) return;
    
    const currentPath = getCurrentPath(location.pathname);
    
    switch (currentPath) {
      case "overview":
        // Load basic data for overview
        if (quickFunctionHistory.length === 0) {
          loadQuickFunctionHistory(user.id);
        }
        break;
      case "moje-data":
        // Load data management related info
        if (uploadedFiles.length === 0) loadUserFiles(user.id);
        if (userUrls.length === 0) loadUserUrls(user.id);
        if (userTexts.length === 0) loadUserTexts(user.id);
        break;
      case "history":
        // Load history data
        if (quickFunctionHistory.length === 0) {
          loadQuickFunctionHistory(user.id);
        }
        break;
    }
  }, [user, location.pathname]);

  // Loading component for individual pages
  const PageLoading = () => (
    <div className="flex items-center justify-center h-64">
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <span className="text-gray-600">Načítám stránku...</span>
      </div>
    </div>
  );

  // Menu hover handler - simplified for now
  const handleMenuHover = (pageId: string) => {
    // Hover functionality can be added back later
  };

  const renderContent = () => {
    switch (getCurrentPath(location.pathname)) {
      case "overview":
        return <OverviewPage 
          user={user}
          uploadedFiles={uploadedFiles}
          userUrls={userUrls}
          userTexts={userTexts}
          userActivities={userActivities}
          quickFunctionHistory={quickFunctionHistory}
          isLoadingActivities={isLoadingActivities}
          isLoadingHistory={isLoadingHistory}
          userOnboardingData={userOnboardingData}
        />;
      case "history":
        return <HistoryPage 
          userActivities={userActivities}
          quickFunctionHistory={quickFunctionHistory}
          isLoadingActivities={isLoadingActivities}
          isLoadingHistory={isLoadingHistory}
          setSelectedHistoryItem={setSelectedHistoryItem}
          setIsDetailModalOpen={setIsDetailModalOpen}
        />;
      case "create-agent":
        return <CreateAgentPage />;
      case "configure-agent":
        return <ConfigureAgentPage />;
      case "quick-functions":
        return <QuickFunctionsPage openSlidePanel={openSlidePanel} userOnboardingData={userOnboardingData} />;
      case "moje-data":
        return <MyDataPage 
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
        />;
      case "guides":
        return <GuidesPage />;
      case "subscription":
        return <SubscriptionPage />;
      case "community":
        return <CommunityPage />;
      default:
        return null;
    }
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
      <nav className="py-4 border-b border-border bg-background sticky top-0 z-40" role="navigation" aria-label="Dashboard navigace">
        <div className="flex items-center justify-between px-6">
          {/* Logo vlevo - zarovnané s levým menu */}
          <div className="flex items-center gap-2" style={{ paddingLeft: "1.5rem" }}>
            <Logo size="md" showBeta={true} />
          </div>
          
          {/* Vyhledávání uprostřed (pouze desktop) */}
          <div className="hidden md:flex flex-1 justify-center max-w-md mx-8">
            <PlatformSearch />
          </div>
          
          {/* Pravá část: Postavit Agenty tlačítko, notifikace, UserMenu */}
          <div className="flex items-center gap-3">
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
          
          {/* Mobile Search - pouze na malých obrazovkách */}
          <div className="md:hidden px-5 pb-3">
            <PlatformSearch />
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
                          <div className="flex-1">
                            <div className={cn(
                              "font-semibold text-sm",
                              isActive 
                                ? "text-white" 
                                : "text-stone-900 dark:text-stone-100"
                            )}>
                              {item.label}
                            </div>
                            <div className={cn(
                              "text-xs leading-tight",
                              isActive 
                                ? "text-stone-200" 
                                : "text-stone-500 dark:text-stone-400"
                            )}>
                              {item.description}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </nav>
        </div>

        {/* Main content area - full height, scrollable */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 px-16 py-10 bg-background overflow-y-auto">
            <Routes>
                <Route index element={<OverviewPage 
                  user={user}
                  uploadedFiles={uploadedFiles}
                  userUrls={userUrls}
                  userTexts={userTexts}
                  userActivities={userActivities}
                  quickFunctionHistory={quickFunctionHistory}
                  isLoadingActivities={isLoadingActivities}
                  isLoadingHistory={isLoadingHistory}
                  userOnboardingData={userOnboardingData}
                />} />
                <Route path="historie" element={<HistoryPage 
                  userActivities={userActivities}
                  quickFunctionHistory={quickFunctionHistory}
                  isLoadingActivities={isLoadingActivities}
                  isLoadingHistory={isLoadingHistory}
                  setSelectedHistoryItem={setSelectedHistoryItem}
                  setIsDetailModalOpen={setIsDetailModalOpen}
                />} />
                <Route path="vytvorit-agenta" element={<CreateAgentPage />} />
                <Route path="agent/:slug" element={<ConfigureAgentPage />} />
                <Route path="rychle-funkce" element={<QuickFunctionsPage openSlidePanel={openSlidePanel} userOnboardingData={userOnboardingData} />} />
                <Route path="moje-data" element={<MyDataPage 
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
                />} />
                <Route path="navody" element={<GuidesPage />} />
                <Route path="predplatne" element={<SubscriptionPage />} />
                <Route path="komunita" element={<CommunityPage />} />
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
