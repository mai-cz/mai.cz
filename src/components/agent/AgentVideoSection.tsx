import React, { useState, useEffect } from "react";
import { Play, Car, Calculator, MessageCircle, FileText, CheckCircle, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface AgentVideoSectionProps {
  videoUrl: string;
  agentName: string;
  agent?: any;
}

const AgentVideoSection = ({ videoUrl, agentName, agent }: AgentVideoSectionProps) => {
  console.log('AgentVideoSection rendering with:', { videoUrl, agentName, agent: agent?.slug });
  
  const navigate = useNavigate();

  // Test if component renders at all
  if (!agent) {
    console.warn('AgentVideoSection: No agent provided');
    return null;
  }

  // Special handling for specific agents
  const getVideoUrl = () => {
    if (agent?.slug === 'monstera' || agentName?.toLowerCase().includes('monstera')) {
      return 'https://www.youtube.com/embed/iYorPBnI9KU?start=147&autoplay=0&rel=0&modestbranding=1';
    }
    if (agent?.slug === 'ai-grafik' || agentName?.toLowerCase().includes('ai grafik')) {
      return 'https://www.youtube.com/embed/q8iy2YO6pnc?autoplay=0&rel=0&modestbranding=1';
    }
    return videoUrl;
  };

  const finalVideoUrl = getVideoUrl();

  // Spotify clean design
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header - Spotify clean */}
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-gray-800 mb-6 sm:mb-8 shadow-sm">
              <Play className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Demo ukázka</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-5 sm:mb-6 tracking-tight">
              Podívejte se, jak{" "}
              <span className="text-blue-600 dark:text-blue-400">
                {agentName}
              </span>{" "}
              funguje
            </h2>
            
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Praktická ukázka toho, jak agent řeší reálné problémy vašeho byznysu. 
              Jednoduchý proces, který vám ušetří hodiny práce.
            </p>
          </div>

          {/* Video Container - Spotify style */}
          <div className="relative max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg bg-white dark:bg-gray-900">
              {finalVideoUrl && finalVideoUrl.includes('youtube.com/embed/') ? (
                <iframe
                  src={finalVideoUrl}
                  title={`${agentName} - Demo ukázka`}
                  className="w-full h-full absolute inset-0 z-10"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-center max-w-md mx-auto px-6">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 dark:from-blue-400 dark:to-purple-400 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                      <Play className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                      Video demo připravujeme
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                      Zatím si můžete prohlédnout funkce agenta a vyzkoušet ho zdarma. 
                      Demo video bude brzy dostupné.
                    </p>
                    <Button 
                      onClick={() => navigate('/dashboard')}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 dark:from-blue-500 dark:to-purple-500 dark:hover:from-blue-600 dark:hover:to-purple-600 text-white px-6 py-3"
                    >
                      Vyzkoušet agenta
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Bottom content - Spotify clean */}
          <div className="text-center mt-10 sm:mt-12">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Registrace zdarma</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Rychlá aktivace</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Český support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgentVideoSection;
