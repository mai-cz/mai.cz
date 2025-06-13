import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, MessagesSquare, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CommunityPostListAdmin from "@/components/admin/CommunityPostListAdmin";

export const CommunityTab: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="mb-16">
      <Card className="rounded-2xl shadow-md mb-8">
        <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-agent-blue/10 to-agent-purple/10 rounded-t-lg">
          <CardTitle className="text-xl font-bold text-agent-blue">Správa komunity</CardTitle>
          <Button 
            onClick={() => navigate('/komunita')}
            className="bg-gray-800 hover:bg-gray-700 text-white"
          >
            <MessagesSquare className="w-4 h-4 mr-2" /> Přejít do komunity
          </Button>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border border-gray-200 shadow-sm hover:shadow transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <MessageCircle className="w-5 h-5 mr-2 text-agent-blue" /> Příspěvky
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 mb-4">Správa příspěvků a komentářů v komunitě</p>
                <Button 
                  onClick={() => navigate('/komunita')}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white"
                >
                  Spravovat příspěvky
                </Button>
              </CardContent>
            </Card>
            <Card className="border border-gray-200 shadow-sm hover:shadow transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-agent-purple" /> Moderace
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 mb-4">Moderování diskusí a nahlášeného obsahu</p>
                <Button 
                  onClick={() => navigate('/komunita')}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white"
                >
                  Spravovat moderaci
                </Button>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
      
      {/* Community Post List */}
      <Card className="rounded-2xl shadow bg-white">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-agent-blue">Nejnovější příspěvky</CardTitle>
        </CardHeader>
        <CardContent>
          <CommunityPostListAdmin />
        </CardContent>
      </Card>
    </div>
  );
}; 