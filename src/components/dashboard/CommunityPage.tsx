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
      <div className="max-w-7xl mx-auto space-y-4">

        {/* Kompaktní Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className={`grid w-full grid-cols-5 ${commonThemeClasses.card} shadow-sm border-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm h-10`}>
            <TabsTrigger 
              value="predstavte-se" 
              className="flex items-center gap-1 text-sm px-2"
            >
              <span>👋</span>
              Představte se
            </TabsTrigger>
            <TabsTrigger 
              value="diskuze" 
              className="flex items-center gap-1 text-sm px-2"
            >
              <span>💬</span>
              Diskuze
            </TabsTrigger>
            <TabsTrigger 
              value="use-casy" 
              className="flex items-center gap-1 text-sm px-2"
            >
              <span>🧠</span>
              Use-casy
            </TabsTrigger>
            <TabsTrigger 
              value="problemy" 
              className="flex items-center gap-1 text-sm px-2"
            >
              <span>🛠️</span>
              Problémy
            </TabsTrigger>
            <TabsTrigger 
              value="live-chat" 
              className="flex items-center gap-1 text-sm px-2 relative"
            >
              <span>⚡</span>
              Live Chat
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
            </TabsTrigger>
          </TabsList>

          {/* Tab Content */}
          <TabsContent value="predstavte-se" className="mt-2">
            <CommunityProfiles />
          </TabsContent>

          <TabsContent value="diskuze" className="mt-2">
            <CommunityFeed />
          </TabsContent>

          <TabsContent value="use-casy" className="mt-2">
            <UseCaseSection />
          </TabsContent>

          <TabsContent value="problemy" className="mt-2">
            <BugReportSection />
          </TabsContent>

          <TabsContent value="live-chat" className="mt-2">
            <CommunityChat />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CommunityPage; 