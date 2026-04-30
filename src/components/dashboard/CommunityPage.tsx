import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CommunityFeed from "@/components/community/CommunityFeed";
import CommunityChat from "@/components/community/CommunityChat";
import CommunityProfiles from "@/components/community/CommunityProfiles";
import BugReportSection from "@/components/community/sections/BugReportSection";
import UseCaseSection from "@/components/community/sections/UseCaseSection";
import { Users, MessageSquare, Lightbulb, AlertCircle, Zap, Sparkles } from "lucide-react";

const CommunityPage = () => {
  const [activeTab, setActiveTab] = useState("predstavte-se");

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Scroll to top when tab changes
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }, [activeTab]);

  const tabItems = [
    {
      value: "predstavte-se",
      icon: Users,
      label: "Představte se"
    },
    {
      value: "diskuze",
      icon: MessageSquare,
      label: "Diskuze"
    },
    {
      value: "use-casy",
      icon: Lightbulb,
      label: "Use-casy"
    },
    {
      value: "problemy",
      icon: AlertCircle,
      label: "Problémy"
    },
    {
      value: "live-chat",
      icon: Zap,
      label: "Live Chat",
      hasIndicator: true
    }
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <div className="max-w-6xl mx-auto px-4 pb-12">

        {/* Hero - AI Studio Style */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 flex items-center justify-center shadow-sm">
              <Users className="h-4 w-4" />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              KOMUNITA
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-950 dark:text-white tracking-tight">
            Spojte se s ostatními
          </h1>
          <p className="text-base text-gray-600 dark:text-gray-400 mt-2 font-normal max-w-2xl">
            Sdílejte zkušenosti, inspirujte se a učte se od ostatních
          </p>
        </div>

        {/* Simple Tabs - AI Studio Style */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="inline-flex h-auto p-1 bg-gray-100 dark:bg-gray-800 rounded-lg mb-6">
            {tabItems.map((tab) => {
              const Icon = tab.icon;
              return (
                <TabsTrigger 
                  key={tab.value}
                  value={tab.value} 
                  className={`
                    relative flex items-center gap-2 px-4 py-2.5 rounded-md
                    text-sm font-medium transition-all
                    ${activeTab === tab.value 
                      ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  
                  {/* Live indicator */}
                  {tab.hasIndicator && (
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  )}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {/* Tab Content */}
          <div className="mt-6">
            <TabsContent value="predstavte-se" className="mt-0">
              <CommunityProfiles />
            </TabsContent>

            <TabsContent value="diskuze" className="mt-0">
              <CommunityFeed />
            </TabsContent>

            <TabsContent value="use-casy" className="mt-0">
              <UseCaseSection />
            </TabsContent>

            <TabsContent value="problemy" className="mt-0">
              <BugReportSection />
            </TabsContent>

            <TabsContent value="live-chat" className="mt-0">
              <CommunityChat />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default CommunityPage; 