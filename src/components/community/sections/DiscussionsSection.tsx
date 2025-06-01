import CommunityFeed from "../CommunityFeed";
import { MessageSquare, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const DiscussionsSection = () => {
  return (
    <div className="space-y-6">
      {/* Header bez Card wrapperu */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-black/5 rounded-lg">
            <MessageSquare className="h-6 w-6 text-black" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Obecné diskuze</h1>
            <p className="text-gray-600 text-sm mt-1">
              Místo pro všechny diskuze o AI agentech, automatizaci a souvisejících tématech
            </p>
          </div>
        </div>
        <Button className="bg-black hover:bg-neutral-800 text-white">
          <Plus className="h-4 w-4 mr-2 text-white" />
          Nová diskuze
        </Button>
      </div>

      {/* Feed bez Card wrapperu - přímo CommunityFeed */}
      <CommunityFeed />
    </div>
  );
};

export default DiscussionsSection;
