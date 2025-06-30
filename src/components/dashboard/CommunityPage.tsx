import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CommunityFeed from "@/components/community/CommunityFeed";
import CommunityChat from "@/components/community/CommunityChat";
import CommunityProfiles from "@/components/community/CommunityProfiles";
import BugReportSection from "@/components/community/sections/BugReportSection";
import UseCaseSection from "@/components/community/sections/UseCaseSection";
import { commonThemeClasses } from "@/lib/theme-colors";

const CommunityPage = () => {
  const [activeTab, setActiveTab] = useState("predstavte-se");

  return (
    <div className={`min-h-screen ${commonThemeClasses.pageContainer}`}>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Premium Header - zmenšena výška pro větší plochu obsahu */}
        <div className="relative text-center py-3 mb-3">
          <div className="relative z-10">
            <h1 className={`text-2xl md:text-3xl font-bold ${commonThemeClasses.headingPrimary} mb-2 tracking-tight`}>
              AI Komunita
            </h1>
            <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-2 rounded-full"></div>
            <p className={`text-sm ${commonThemeClasses.textMuted} max-w-md mx-auto leading-relaxed font-medium`}>
              Praktické zkušenosti a řešení pro váš business
            </p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/10 to-transparent dark:via-blue-950/5 -z-10 rounded-xl"></div>
        </div>

        {/* Premium Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className={`grid w-full grid-cols-5 ${commonThemeClasses.card} shadow-sm border-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm`}>
            <TabsTrigger 
              value="predstavte-se" 
              className="flex items-center gap-2"
            >
              <span className="text-lg">👋</span>
              Představte se
            </TabsTrigger>
            <TabsTrigger 
              value="diskuze" 
              className="flex items-center gap-2"
            >
              <span className="text-lg">💬</span>
              Diskuze
            </TabsTrigger>
            <TabsTrigger 
              value="use-casy" 
              className="flex items-center gap-2"
            >
              <span className="text-lg">🧠</span>
              Use-casy
            </TabsTrigger>
            <TabsTrigger 
              value="problemy" 
              className="flex items-center gap-2"
            >
              <span className="text-lg">🛠️</span>
              Problémy
            </TabsTrigger>
            <TabsTrigger 
              value="live-chat" 
              className="flex items-center gap-2 relative"
            >
              <span className="text-lg">⚡</span>
              Live Chat
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </TabsTrigger>
          </TabsList>

          {/* Tab Content */}
          <TabsContent value="predstavte-se" className="mt-4">
            <CommunityProfiles />
          </TabsContent>

          <TabsContent value="diskuze" className="mt-4">
            <CommunityFeed />
          </TabsContent>

          <TabsContent value="use-casy" className="mt-4">
            <UseCaseSection />
          </TabsContent>

          <TabsContent value="problemy" className="mt-4">
            <BugReportSection />
          </TabsContent>

          <TabsContent value="live-chat" className="mt-4">
            <CommunityChat />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CommunityPage; 