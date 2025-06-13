import React, { useState, useEffect } from "react";
import { Play } from "lucide-react";

interface AgentVideoSectionProps {
  videoUrl: string;
  agentName: string;
}

const AgentVideoSection = ({ videoUrl, agentName }: AgentVideoSectionProps) => {
  const [isVideoLoading, setIsVideoLoading] = useState(true);
  const [isVideoError, setIsVideoError] = useState(false);
  
  // Kontrola, zda je URL videa platná
  useEffect(() => {
    if (!videoUrl || !videoUrl.includes('youtube.com/embed/')) {
      setIsVideoError(true);
    } else {
      setIsVideoError(false);
    }
  }, [videoUrl]);
  
  // Funkce pro načtení videa
  const handleVideoLoad = () => {
    setIsVideoLoading(false);
  };
  
  // Funkce pro zachycení chyby videa
  const handleVideoError = () => {
    setIsVideoError(true);
  };

  return (
    <section className="mb-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Video ukázka</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Podívejte se na praktickou ukázku toho, jak agent řeší reálné problémy vašeho byznysu
        </p>
      </div>
      <div className="max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-xl bg-white/80 border border-gray-100 relative aspect-video flex items-center justify-center">
        {!isVideoError && (
          <iframe
            src={videoUrl}
            title={`${agentName} - Ukázka funkcí`}
            className="w-full h-full absolute inset-0 z-10"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onLoad={handleVideoLoad}
            onError={handleVideoError}
          />
        )}
        {(isVideoLoading || isVideoError) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 z-20">
            <div className="flex flex-col items-center">
              <Play className="h-16 w-16 text-blue-600 mb-4 opacity-80" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {isVideoError ? "Video není dostupné" : "Načítání videa..."}
              </h3>
              <p className="text-gray-600">
                {isVideoError 
                  ? "Zkontrolujte URL adresu videa"
                  : `Praktická demonstrace ${agentName}`
                }
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AgentVideoSection;
