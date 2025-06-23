import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, MessagesSquare, Shield, Plus, MessageSquare, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CommunityPostListAdmin from "@/components/admin/CommunityPostListAdmin";

export const CommunityTab: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="mb-16">
      <Card className="rounded-2xl shadow border mb-8">
        <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-agent-blue/10 to-agent-purple/10 dark:from-agent-blue/20 dark:to-agent-purple/20 rounded-t-lg">
          <CardTitle className="text-lg font-bold text-agent-blue">Správa komunity</CardTitle>
          <Button 
            className="bg-primary hover:bg-primary/80 text-primary-foreground"
            size="sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nový příspěvek
          </Button>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="flex flex-wrap gap-4">
            <Button 
              variant="outline" 
              className="w-full bg-primary hover:bg-primary/80 text-primary-foreground"
              size="sm"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Moderovat diskuze
            </Button>
            <Button 
              variant="outline" 
              className="w-full bg-primary hover:bg-primary/80 text-primary-foreground"
              size="sm"
            >
              <Users className="w-4 h-4 mr-2" />
              Spravovat uživatele
            </Button>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Nedávné příspěvky</h3>
            <CommunityPostListAdmin />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}; 