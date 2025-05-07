
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };
  
  return (
    <div className="relative overflow-hidden">
      {/* Background gradient and pattern */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-agent-purple/20 via-agent-blue/15 to-white z-0"
        aria-hidden="true"
      />
      <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDUgTCAyMCA1IE0gNSAwIEwgNSAyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIG9wYWNpdHk9IjAuMyIgc3Ryb2tlLXdpZHRoPSIwLjUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiIC8+PC9zdmc+')]" />
      
      <div className="container relative z-10 py-24 md:py-32">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent leading-tight">
            Objevte Inteligentní AI Agenty
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed">
            Najděte perfektní AI asistenty pro zlepšení vašeho pracovního postupu a zvýšení produktivity
          </p>
          
          {/* Search bar */}
          <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto mb-10 drop-shadow-sm">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <Input
              type="text"
              placeholder="Hledejte AI agenty, nástroje nebo kategorie..."
              className="pl-12 py-7 text-lg border border-gray-200 focus-visible:ring-agent-purple shadow-sm rounded-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button 
              type="submit"
              className="absolute right-2 top-2 bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white font-medium px-6 py-6"
            >
              Hledat
            </Button>
          </form>
          
          {/* Popular categories */}
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" className="rounded-full border-gray-300 hover:border-agent-purple/50 hover:bg-agent-purple/5 hover:text-agent-purple font-medium">Vývoj</Button>
            <Button variant="outline" className="rounded-full border-gray-300 hover:border-agent-purple/50 hover:bg-agent-purple/5 hover:text-agent-purple font-medium">Psaní</Button>
            <Button variant="outline" className="rounded-full border-gray-300 hover:border-agent-purple/50 hover:bg-agent-purple/5 hover:text-agent-purple font-medium">Design</Button>
            <Button variant="outline" className="rounded-full border-gray-300 hover:border-agent-purple/50 hover:bg-agent-purple/5 hover:text-agent-purple font-medium">Analytika</Button>
            <Button variant="outline" className="rounded-full border-gray-300 hover:border-agent-purple/50 hover:bg-agent-purple/5 hover:text-agent-purple font-medium">Produktivita</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
