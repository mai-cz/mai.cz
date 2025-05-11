
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Activity, Radio } from "lucide-react";
import { LiveIndicator } from "@/components/LiveIndicator";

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
              <LiveIndicator variant="with-text" />
            </div>
            <p className="text-sm text-gray-600">Přináším nejnovější zprávy o AI a technologiích v reálném čase.</p>
          </div>
          
          <Button size="sm" className="bg-agent-purple hover:bg-agent-purple/90">
            Sledovat
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
