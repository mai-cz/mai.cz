
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Play } from "lucide-react";

interface AgentVideoSectionProps {
  videoUrl: string;
  agentName: string;
}

const AgentVideoSection = ({ videoUrl, agentName }: AgentVideoSectionProps) => {
  return (
    <section className="mb-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Jak {agentName} funguje</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Podívejte se na praktickou ukázku toho, jak agent řeší reálné problémy vašeho byznysu
        </p>
      </div>
      
      <Card className="max-w-4xl mx-auto overflow-hidden shadow-lg">
        <CardContent className="p-0">
          <div className="relative aspect-video bg-gray-100">
            <iframe
              src={videoUrl}
              title={`${agentName} - Ukázka funkcí`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            {/* Fallback for when video doesn't load */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
              <div className="text-center">
                <Play className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Video ukázka</h3>
                <p className="text-gray-600">Praktická demonstrace {agentName}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default AgentVideoSection;
