
import CommunityFeed from "../CommunityFeed";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, TrendingUp, Clock } from "lucide-react";

const DiscussionsSection = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-blue-900">247</p>
                <p className="text-sm text-blue-700">Aktivních diskuzí</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-green-900">89</p>
                <p className="text-sm text-green-700">Nových témat dnes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold text-purple-900">12 min</p>
                <p className="text-sm text-purple-700">Průměrná doba odpovědi</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Obecné diskuze
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Místo pro všechny diskuze o AI agentech, automatizaci a souvisejících tématech
          </p>
        </CardHeader>
        <CardContent>
          <CommunityFeed />
        </CardContent>
      </Card>
    </div>
  );
};

export default DiscussionsSection;
