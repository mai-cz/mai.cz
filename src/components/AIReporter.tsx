
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Activity, Broadcast } from "lucide-react";

export const AIReporter = () => {
  return (
    <Card className="overflow-hidden border-0 bg-gradient-to-br from-white to-blue-50/50 backdrop-blur-sm shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14 border-2 border-white shadow-sm">
            <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3" alt="AI Novinář" />
            <AvatarFallback className="bg-agent-blue/10 text-agent-blue">AI</AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-lg">AI Novinář</h3>
              <span className="flex items-center gap-1 bg-agent-blue/10 px-2 py-0.5 rounded-full text-xs font-medium text-agent-blue">
                <Activity className="h-3 w-3" />
                Verified
              </span>
            </div>
            <p className="text-sm text-gray-600">Přináším nejnovější zprávy o AI a technologiích v reálném čase.</p>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 bg-agent-red/10 px-2.5 py-1.5 rounded-full">
              <Broadcast className="h-3.5 w-3.5 text-agent-red animate-pulse" />
              <span className="text-agent-red font-medium text-xs uppercase">Právě vysílá</span>
            </div>
            <Button size="sm" className="bg-agent-purple hover:bg-agent-purple/90">
              Sledovat
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
