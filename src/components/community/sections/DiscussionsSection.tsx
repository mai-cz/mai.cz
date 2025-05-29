
import CommunityFeed from "../CommunityFeed";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

const DiscussionsSection = () => {
  return (
    <div className="space-y-6">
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
