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

  // Stripe clean design
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header - Stripe clean */}
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-6 sm:mb-8 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
              <span className="text-sm">▶️</span>
              <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Demo ukázka</span>
            </div>
            
            <h2 className="text-[2rem] sm:text-3xl md:text-4xl font-semibold text-gray-950 dark:text-white mb-4 tracking-[-0.03em] leading-[1.2]">
              Podívejte se, jak funguje
            </h2>
            
            <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
              Praktická ukázka toho, jak agent řeší reálné problémy vašeho byznysu
            </p>
          </div>

          {/* Video Container - Stripe style */}
          <div className="relative max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-sm bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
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

          {/* Bottom content - Stripe clean */}
          <div className="text-center mt-8 sm:mt-10">
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center text-[12px] text-gray-500 dark:text-gray-500">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-gray-400 dark:text-gray-600" />
                <span className="font-normal">Registrace zdarma</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-gray-400 dark:text-gray-600" />
                <span className="font-normal">Rychlá aktivace</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-gray-400 dark:text-gray-600" />
                <span className="font-normal">Český support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgentVideoSection;
