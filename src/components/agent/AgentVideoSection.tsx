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

  // For now, just render a simple visible section to test
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 border-t border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-6 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-700 bg-blue-50 dark:bg-blue-950/50 px-4 py-2">
              <Play className="h-4 w-4 mr-2" />
              Demo ukázka
            </Badge>
            
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Podívejte se, jak{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                {agentName}
              </span>{" "}
              funguje
            </h2>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Praktická ukázka toho, jak agent řeší reálné problémy vašeho byznysu. 
              Jednoduchý proces, který vám ušetří hodiny práce.
            </p>
          </div>

          {/* Video Container */}
          <div className="relative max-w-4xl mx-auto">
            {/* Video wrapper with enhanced styling */}
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 border border-gray-200/50 dark:border-gray-700/50">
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

            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-r from-blue-500/20 to-purple-500/20 dark:from-blue-400/30 dark:to-purple-400/30 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-r from-purple-500/20 to-blue-500/20 dark:from-purple-400/30 dark:to-blue-400/30 rounded-full blur-xl"></div>
          </div>

          {/* Bottom content */}
          <div className="text-center mt-12">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                <CheckCircle className="h-5 w-5" />
                <span className="text-sm font-medium">Zdarma k vyzkoušení</span>
              </div>
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <CheckCircle className="h-5 w-5" />
                <span className="text-sm font-medium">Bez registrace</span>
              </div>
              <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                <CheckCircle className="h-5 w-5" />
                <span className="text-sm font-medium">Okamžité výsledky</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgentVideoSection;
