
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Sparkles, Globe, Zap, Users, Lightbulb } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };
  
  return (
    <div className="relative overflow-hidden py-16 md:py-24 lg:py-32">
      {/* Modern animated background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Main gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/40"></div>
        
        {/* Large blob shapes */}
        <div className="absolute top-0 -right-64 w-[40rem] h-[40rem] bg-gradient-to-br from-agent-purple/20 to-agent-blue/10 rounded-full blur-3xl animate-pulse-slow opacity-70"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-tr from-agent-orange/10 to-agent-red/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1.5s" }}></div>
        <div className="absolute top-1/2 left-1/3 w-60 h-60 bg-gradient-to-r from-agent-blue/10 to-agent-purple/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2.7s" }}></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDUgTCAyMCA1IE0gNSAwIEwgNSAyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIG9wYWNpdHk9IjAuMiIgc3Ryb2tlLXdpZHRoPSIwLjUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiIC8+PC9zdmc+')]" style={{ opacity: 0.15 }}></div>
      </div>
      
      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-agent-purple/10 to-agent-blue/10 text-agent-purple mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Objevte sílu AI</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-agent-purple via-agent-blue to-agent-purple bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient">AI co funguje,</span>
            <br /> 
            <span className="relative">
              žádný hype
              <span className="absolute -right-8 top-0 text-xl md:text-2xl lg:text-3xl -rotate-12 text-agent-orange">!</span>
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl md:text-3xl text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto">
            Najděte perfektní AI asistenty pro zlepšení vašeho pracovního postupu a zvýšení produktivity
          </p>
          
          {/* Search bar - improved responsive version */}
          <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto mb-10 sm:mb-12 drop-shadow-lg">
            <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <Input 
              type="text" 
              placeholder="Hledejte AI agenty, nástroje nebo kategorie..." 
              className="pl-14 pr-32 py-7 text-lg border-0 focus-visible:ring-agent-purple shadow-xl rounded-full" 
              value={searchQuery} 
              onChange={e => setSearchQuery(e.target.value)} 
            />
            <Button 
              type="submit" 
              className="absolute right-2 top-2 bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white font-medium px-6 py-4 rounded-full"
            >
              Hledat
            </Button>
          </form>
          
          {/* Feature badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-purple-100 rounded-full shadow-sm">
              <Zap className="h-4 w-4 text-agent-purple" />
              <span className="text-sm text-gray-700">800+ AI agentů</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-blue-100 rounded-full shadow-sm">
              <Globe className="h-4 w-4 text-agent-blue" />
              <span className="text-sm text-gray-700">Globální podpora</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-orange-100 rounded-full shadow-sm">
              <Users className="h-4 w-4 text-agent-orange" />
              <span className="text-sm text-gray-700">250k+ uživatelů</span>
            </div>
          </div>
          
          {/* Popular categories - enhanced scrollable design */}
          <div className="mt-8">
            <h3 className="text-gray-500 font-medium mb-4 flex items-center justify-center gap-2">
              <Lightbulb className="h-4 w-4" />
              Populární kategorie
            </h3>
            <div className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-3 overflow-x-auto pb-6 sm:pb-0 px-4 sm:px-0 -mx-4 sm:mx-0">
              <Button variant="outline" className="rounded-full border border-purple-200 bg-white hover:border-agent-purple/80 hover:bg-agent-purple/5 hover:text-agent-purple font-medium whitespace-nowrap shadow-sm transition-all">Vývoj</Button>
              <Button variant="outline" className="rounded-full border border-purple-200 bg-white hover:border-agent-purple/80 hover:bg-agent-purple/5 hover:text-agent-purple font-medium whitespace-nowrap shadow-sm transition-all">Psaní</Button>
              <Button variant="outline" className="rounded-full border border-purple-200 bg-white hover:border-agent-purple/80 hover:bg-agent-purple/5 hover:text-agent-purple font-medium whitespace-nowrap shadow-sm transition-all">Design</Button>
              <Button variant="outline" className="rounded-full border border-purple-200 bg-white hover:border-agent-purple/80 hover:bg-agent-purple/5 hover:text-agent-purple font-medium whitespace-nowrap shadow-sm transition-all">Analytika</Button>
              <Button variant="outline" className="rounded-full border border-purple-200 bg-white hover:border-agent-purple/80 hover:bg-agent-purple/5 hover:text-agent-purple font-medium whitespace-nowrap shadow-sm transition-all">Produktivita</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
