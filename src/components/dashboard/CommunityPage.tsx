import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CommunityFeed from "@/components/community/CommunityFeed";
import CommunityChat from "@/components/community/CommunityChat";
import CommunityProfiles from "@/components/community/CommunityProfiles";
import BugReportSection from "@/components/community/sections/BugReportSection";
import UseCaseSection from "@/components/community/sections/UseCaseSection";
import { commonThemeClasses } from "@/lib/theme-colors";

const CommunityPage = () => {
  const [activeTab, setActiveTab] = useState("predstavte-se");

  // Scroll to top when component mounts (when navigating to community page)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Scroll to top when tab changes within community page
  useEffect(() => {
    // Use setTimeout to ensure the tab content is rendered first
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }, [activeTab]);

  const tabItems = [
    {
      value: "predstavte-se",
      icon: "👋",
      label: "Představte se",
      description: "Poznejte členy komunity",
      count: null
    },
    {
      value: "diskuze",
      icon: "💬",
      label: "Diskuze",
      description: "Obecné diskuze o AI",
      count: null
    },
    {
      value: "use-casy",
      icon: "🧠",
      label: "Use-casy",
      description: "Reálné implementace",
      count: null
    },
    {
      value: "problemy",
      icon: "🛠️",
      label: "Problémy",
      description: "Hlášení chyb a návrhů",
      count: null
    },
    {
      value: "live-chat",
      icon: "⚡",
      label: "Live Chat",
      description: "Živá diskuze",
      count: null,
      hasIndicator: true
    }
  ];

  return (
    <div className={`min-h-screen ${commonThemeClasses.pageContainer}`}>
      <div className="max-w-7xl mx-auto space-y-8 px-4 py-6">

        {/* Premium Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-gray-200/60 dark:border-gray-700/60 shadow-lg rounded-2xl p-2 h-auto">
            {tabItems.map((tab) => (
              <TabsTrigger 
                key={tab.value}
                value={tab.value} 
                className={`
                  group relative flex flex-col items-center gap-3 py-6 px-4 min-h-[90px]
                  rounded-xl border-0 font-medium transition-all duration-300 ease-out
                  ${activeTab === tab.value 
                    ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25 scale-[1.02] transform' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50/80 dark:hover:bg-gray-800/40 hover:text-gray-900 dark:hover:text-gray-100 hover:scale-[1.01] transform'
                  }
                `}
              >
                {/* Background glow effect for active tab */}
                {activeTab === tab.value && (
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl opacity-20 blur-xl transform scale-110" />
                )}
                
                {/* Icon container */}
                <div className={`
                  relative z-10 flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300
                  ${activeTab === tab.value 
                    ? 'bg-white/20 text-white scale-110 transform' 
                    : 'bg-gray-100/80 dark:bg-gray-700/60 text-gray-700 dark:text-gray-300 group-hover:bg-blue-50 group-hover:text-blue-600 dark:group-hover:bg-blue-900/20 dark:group-hover:text-blue-400'
                  }
                `}>
                  <span className="text-xl">{tab.icon}</span>
                  
                  {/* Live indicator for live chat */}
                  {tab.hasIndicator && (
                    <div className={`
                      absolute -top-1 -right-1 w-3 h-3 rounded-full animate-pulse
                      ${activeTab === tab.value ? 'bg-white' : 'bg-green-500'}
                    `} />
                  )}
                </div>
                
                {/* Text content */}
                <div className="relative z-10 text-center space-y-1">
                  <div className={`
                    font-semibold text-sm leading-tight
                    ${activeTab === tab.value ? 'text-white' : 'text-gray-900 dark:text-gray-100'}
                  `}>
                    {tab.label}
                  </div>
                  
                  {/* Description - hidden on mobile for cleaner look */}
                  <div className={`
                    text-xs leading-tight hidden sm:block
                    ${activeTab === tab.value 
                      ? 'text-white/80' 
                      : 'text-gray-500 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'
                    }
                  `}>
                    {tab.description}
                  </div>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Tab Content with enhanced spacing */}
          <div className="mt-8">
            <TabsContent value="predstavte-se" className="mt-0 space-y-6">
              <CommunityProfiles />
            </TabsContent>

            <TabsContent value="diskuze" className="mt-0 space-y-6">
              <CommunityFeed />
            </TabsContent>

            <TabsContent value="use-casy" className="mt-0 space-y-6">
              <UseCaseSection />
            </TabsContent>

            <TabsContent value="problemy" className="mt-0 space-y-6">
              <BugReportSection />
            </TabsContent>

            <TabsContent value="live-chat" className="mt-0 space-y-6">
              <CommunityChat />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default CommunityPage; 