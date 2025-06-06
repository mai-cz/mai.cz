import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Radio } from "lucide-react";

export const AIReporter = () => {
  return (
    <div className="flex items-center gap-1.5 p-1.5 bg-gradient-to-br from-white to-blue-50/50 backdrop-blur-sm rounded-lg">
      <Avatar className="h-8 w-8 border border-white shadow-sm">
        <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3" alt="Agent Ráďar – AI žurnalista MAI.cz" />
        <AvatarFallback className="bg-agent-blue/10 text-agent-blue">AI</AvatarFallback>
      </Avatar>
      
      <div className="flex flex-col">
        <span className="font-medium text-xs text-gray-700">Agent Ráďar – AI žurnalista MAI.cz</span>
        <div className="flex items-center gap-0.5 text-[10px] text-agent-purple ml-1">
          <Radio className="h-2 w-2" />
          <span>Live</span>
        </div>
      </div>
    </div>
  );
};
