
import React from "react";
import { useParams } from "react-router-dom";
import { useAgents } from "@/hooks/useAgents";
import { useState, useEffect } from "react";
import { AgentWithDetails } from "@/hooks/useAgents";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgentHeroSection from "@/components/agent/AgentHeroSection";
import AgentVideoSection from "@/components/agent/AgentVideoSection";
import AgentDescriptionSection from "@/components/agent/AgentDescriptionSection";
import AgentSpecsSection from "@/components/agent/AgentSpecsSection";
import AgentCapabilitiesSection from "@/components/agent/AgentCapabilitiesSection";
import AgentUseCasesSection from "@/components/agent/AgentUseCasesSection";
import AgentResourcesSection from "@/components/agent/AgentResourcesSection";
import AgentFaqSection from "@/components/agent/AgentFaqSection";
import AgentCtaSection from "@/components/agent/AgentCtaSection";

const AgentDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { fetchAgentWithDetails } = useAgents();
  const [agent, setAgent] = useState<AgentWithDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAgent = async () => {
      if (id) {
        setIsLoading(true);
        const agentData = await fetchAgentWithDetails(id);
        setAgent(agentData);
        setIsLoading(false);
      }
    };

    loadAgent();
  }, [id, fetchAgentWithDetails]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple mx-auto mb-4" />
            <p className="text-gray-600">Načítám detail agenta...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Agent nenalezen</h1>
            <p className="text-gray-600">Požadovaný agent neexistuje nebo byl smazán.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <AgentHeroSection agent={agent} />
        {agent.video_url && <AgentVideoSection videoUrl={agent.video_url} />}
        <AgentDescriptionSection 
          description={agent.description || ''}
          examples={agent.examples}
        />
        <AgentSpecsSection agent={agent} />
        <AgentCapabilitiesSection 
          capabilities={agent.capabilities}
          languages={agent.languages}
        />
        {agent.use_cases.length > 0 && (
          <AgentUseCasesSection useCases={agent.use_cases} />
        )}
        {agent.resources.length > 0 && (
          <AgentResourcesSection resources={agent.resources} />
        )}
        {agent.faq.length > 0 && (
          <AgentFaqSection faq={agent.faq} />
        )}
        <AgentCtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default AgentDetail;
