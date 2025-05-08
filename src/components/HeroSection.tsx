
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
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
    <div className="relative overflow-hidden">
      {/* Modern background with animated gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-agent-purple/30 via-agent-blue/20 to-white z-0" aria-hidden="true" />
      
      {/* Animated floating shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-[10%] w-64 h-64 rounded-full bg-gradient-to-r from-agent-purple/20 to-agent-blue/10 blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-10 right-[10%] w-72 h-72 rounded-full bg-gradient-to-r from-agent-blue/20 to-agent-purple/10 blur-3xl animate-pulse-slow" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-[40%] left-[60%] w-48 h-48 rounded-full bg-gradient-to-r from-agent-purple/10 to-agent-blue/5 blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }}></div>
      </div>
      
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.15] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDUgTCAyMCA1IE0gNSAwIEwgNSAyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIG9wYWNpdHk9IjAuMyIgc3Ryb2tlLXdpZHRoPSIwLjUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiIC8+PC9zdmc+')]" />
      
      <div className="container relative z-10 py-16 md:py-24 lg:py-32">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent leading-tight">AI co funguje, žádný hype.</h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-8 sm:mb-10 leading-relaxed">
            Najděte perfektní AI asistenty pro zlepšení vašeho pracovního postupu a zvýšení produktivity
          </p>
          
          {/* Search bar - responsive */}
          <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto mb-6 sm:mb-10 px-4 sm:px-0 drop-shadow-sm">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <Input 
              type="text" 
              placeholder="Hledejte AI agenty, nástroje nebo kategorie..." 
              className="pl-12 py-5 sm:py-7 text-base sm:text-lg border border-gray-200 focus-visible:ring-agent-purple shadow-sm rounded-xl" 
              value={searchQuery} 
              onChange={e => setSearchQuery(e.target.value)} 
            />
            <Button 
              type="submit" 
              className="absolute right-2 top-2 bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white font-medium px-4 sm:px-6 py-4 sm:py-6"
            >
              Hledat
            </Button>
          </form>
          
          {/* Popular categories - scrollable on mobile */}
          <div className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-3 overflow-x-auto pb-4 sm:pb-0 px-4 sm:px-0 -mx-4 sm:mx-0">
            <Button variant="outline" className="rounded-full border-gray-300 hover:border-agent-purple/50 hover:bg-agent-purple/5 hover:text-agent-purple font-medium whitespace-nowrap">Vývoj</Button>
            <Button variant="outline" className="rounded-full border-gray-300 hover:border-agent-purple/50 hover:bg-agent-purple/5 hover:text-agent-purple font-medium whitespace-nowrap">Psaní</Button>
            <Button variant="outline" className="rounded-full border-gray-300 hover:border-agent-purple/50 hover:bg-agent-purple/5 hover:text-agent-purple font-medium whitespace-nowrap">Design</Button>
            <Button variant="outline" className="rounded-full border-gray-300 hover:border-agent-purple/50 hover:bg-agent-purple/5 hover:text-agent-purple font-medium whitespace-nowrap">Analytika</Button>
            <Button variant="outline" className="rounded-full border-gray-300 hover:border-agent-purple/50 hover:bg-agent-purple/5 hover:text-agent-purple font-medium whitespace-nowrap">Produktivita</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
