
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Activity, Radio } from "lucide-react";
import { LiveIndicator } from "@/components/LiveIndicator";

export const AIReporter = () => {
  return (
    <div className="flex items-center gap-2 p-1.5 bg-gradient-to-br from-white to-blue-50/50 backdrop-blur-sm rounded-lg">
      <Avatar className="h-8 w-8 border-2 border-white shadow-sm">
        <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3" alt="AI Novinář" />
        <AvatarFallback className="bg-agent-blue/10 text-agent-blue text-xs">AI</AvatarFallback>
      </Avatar>
      
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-sm">AI Novinář</h3>
          <div className="flex items-center gap-1 text-xs bg-agent-purple/10 text-agent-purple px-1.5 py-0.5 rounded-full">
            <Radio className="h-3 w-3" />
            <span>Live</span>
          </div>
        </div>
      </div>
    </div>
  );
};
