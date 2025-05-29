
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare, Lightbulb, Users, BookOpen, Target, Zap } from "lucide-react";

interface CommunityNavigationProps {
  children: React.ReactNode;
}

const CommunityNavigation = ({ children }: CommunityNavigationProps) => {
  return (
    <Tabs defaultValue="discussions" className="w-full">
      <TabsList className="w-full mb-8 bg-white shadow-sm border">
        <TabsTrigger value="discussions" className="flex items-center gap-2 flex-1">
          <MessageSquare className="h-4 w-4" />
          <span className="hidden sm:inline">Diskuze</span>
        </TabsTrigger>
        <TabsTrigger value="use-cases" className="flex items-center gap-2 flex-1">
          <Target className="h-4 w-4" />
          <span className="hidden sm:inline">Use-casy</span>
        </TabsTrigger>
        <TabsTrigger value="experiences" className="flex items-center gap-2 flex-1">
          <Lightbulb className="h-4 w-4" />
          <span className="hidden sm:inline">Zkušenosti</span>
        </TabsTrigger>
        <TabsTrigger value="automation" className="flex items-center gap-2 flex-1">
          <Zap className="h-4 w-4" />
          <span className="hidden sm:inline">Automatizace</span>
        </TabsTrigger>
        <TabsTrigger value="learning" className="flex items-center gap-2 flex-1">
          <BookOpen className="h-4 w-4" />
          <span className="hidden sm:inline">Vzdělávání</span>
        </TabsTrigger>
        <TabsTrigger value="chat" className="flex items-center gap-2 flex-1">
          <Users className="h-4 w-4" />
          <span className="hidden sm:inline">Live Chat</span>
        </TabsTrigger>
      </TabsList>
      {children}
    </Tabs>
  );
};

export default CommunityNavigation;
