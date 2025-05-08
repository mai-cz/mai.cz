
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { agents } from "@/data/agents";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AgentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [agent, setAgent] = useState(agents.find((a) => a.id === id));

  useEffect(() => {
    // Pokud nenajdeme agenta, přesměrujeme na hlavní stránku
    if (!agent) {
      navigate("/");
    }
    
    // Rolování na začátek stránky při načtení
    window.scrollTo(0, 0);
  }, [agent, navigate]);

  if (!agent) return null;

  const getBorderColorClass = (color: string) => {
    switch (color) {
      case "purple":
        return "border-agent-purple/20";
      case "blue":
        return "border-agent-blue/20";
      case "red":
        return "border-agent-red/20";
      case "orange":
        return "border-agent-orange/20";
      default:
        return "border-gray-200";
    }
  };

  const getBackgroundGradient = (color: string) => {
    switch (color) {
      case "purple":
        return "from-agent-purple/10 to-agent-purple/5";
      case "blue":
        return "from-agent-blue/10 to-agent-blue/5";
      case "red":
        return "from-agent-red/10 to-agent-red/5";
      case "orange":
        return "from-agent-orange/10 to-agent-orange/5";
      default:
        return "from-gray-100 to-gray-50";
    }
  };

  const getButtonColorClass = (color: string) => {
    switch (color) {
      case "purple":
        return "bg-gradient-to-r from-agent-purple to-agent-purple/90 hover:opacity-90";
      case "blue":
        return "bg-gradient-to-r from-agent-blue to-agent-blue/90 hover:opacity-90";
      case "red":
        return "bg-gradient-to-r from-agent-red to-agent-red/90 hover:opacity-90";
      case "orange":
        return "bg-gradient-to-r from-agent-orange to-agent-orange/90 hover:opacity-90";
      default:
        return "bg-gradient-to-r from-gray-800 to-gray-700 hover:opacity-90";
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="container py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
          <Button 
            variant="outline" 
            onClick={() => navigate("/")} 
            className="mb-4 sm:mb-6 flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Zpět na hlavní stránku
          </Button>

          <div className={`bg-gradient-to-b ${getBackgroundGradient(agent.color)} p-4 sm:p-6 md:p-8 rounded-xl ${getBorderColorClass(agent.color)} border shadow-sm`}>
            <div className="flex flex-col md:flex-row md:items-center gap-4 sm:gap-6">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gradient-to-br from-${agent.color === "purple" ? "agent-purple" : agent.color === "blue" ? "agent-blue" : agent.color === "red" ? "agent-red" : "agent-orange"}/20 to-${agent.color === "purple" ? "agent-purple" : agent.color === "blue" ? "agent-blue" : agent.color === "red" ? "agent-red" : "agent-orange"}/5 flex items-center justify-center shadow-sm`}>
                <span className="text-3xl sm:text-4xl font-bold">{agent.name.charAt(0)}</span>
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start flex-col md:flex-row gap-2 sm:gap-4">
                  <div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">{agent.name}</h1>
                    <div className="flex items-center flex-wrap gap-2 sm:gap-3 mt-2">
                      <Badge variant="outline" className={`font-medium ${getBorderColorClass(agent.color)}`}>
                        {agent.category}
                      </Badge>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="ml-1 font-medium">{agent.rating}</span>
                      </div>
                      <span className="text-sm text-gray-500 font-medium">
                        {agent.usageCount.toLocaleString()} použití
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8">
              <h2 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">O agentovi</h2>
              <p className="text-gray-600 leading-relaxed">
                {agent.description}
              </p>
              
              <div className="mt-8 sm:mt-12 max-w-md">
                <Button className={`w-full ${getButtonColorClass(agent.color)} font-medium text-base sm:text-lg py-5 sm:py-6`}>
                  Vyzkoušet agenta
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-8 sm:mt-12">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Funkce a možnosti</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="p-4 sm:p-6 rounded-xl border border-gray-200 hover:border-gray-300 transition-all hover:shadow-sm">
                <h3 className="font-semibold mb-2">Rychlé odpovědi</h3>
                <p className="text-gray-600">Agent poskytuje okamžité odpovědi na vaše dotazy.</p>
              </div>
              <div className="p-4 sm:p-6 rounded-xl border border-gray-200 hover:border-gray-300 transition-all hover:shadow-sm">
                <h3 className="font-semibold mb-2">Analýza dat</h3>
                <p className="text-gray-600">Zpracování a interpretace komplexních informací.</p>
              </div>
              <div className="p-4 sm:p-6 rounded-xl border border-gray-200 hover:border-gray-300 transition-all hover:shadow-sm">
                <h3 className="font-semibold mb-2">Personalizace</h3>
                <p className="text-gray-600">Přizpůsobení odpovědí podle vašich potřeb.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AgentDetail;
