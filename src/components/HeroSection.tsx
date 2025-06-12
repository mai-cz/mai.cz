import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Sparkles, Globe, Zap, Users, Lightbulb, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/hledat?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="relative overflow-hidden py-16 md:py-24 lg:py-32">
      {/* Modern animated background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Main gradient background - mobile: více bílé zleva, desktop: původní */}
        <div className="absolute inset-0 sm:bg-gradient-to-br sm:from-white sm:via-blue-50/30 sm:to-purple-50/40" style={{ background: 'linear-gradient(to right, white 0%, white 70%, #eff6ff 100%)' }}></div>
        
        {/* Large blob shapes */}
        <div className="absolute top-0 -right-64 w-[40rem] h-[40rem] bg-gradient-to-br from-agent-purple/20 to-agent-blue/10 rounded-full blur-3xl animate-pulse-slow opacity-70"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-tr from-agent-orange/10 to-agent-red/10 rounded-full blur-3xl animate-pulse-slow" style={{
          animationDelay: "1.5s"
        }}></div>
        <div className="absolute top-1/2 left-1/3 w-60 h-60 bg-gradient-to-r from-agent-blue/10 to-agent-purple/5 rounded-full blur-3xl animate-pulse-slow" style={{
          animationDelay: "2.7s"
        }}></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDUgTCAyMCA1IE0gNSAwIEwgNSAyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIG9wYWNpdHk9IjAuMiIgc3Ryb2tlLXdpZHRoPSIwLjUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiIC8+PC9zdmc+')]" style={{
          opacity: 0.15
        }}></div>
      </div>
      
      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white mb-6">
            <Sparkles className="h-4 w-4 text-black" />
            <span className="text-sm font-medium text-black">Ovládněte AI dříve, než to bude naopak</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-agent-purple via-agent-blue to-agent-purple bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient">Pracovní OS nové éry.</span>
            <br /> 
            <span className="relative">
              Agenti, co myslí a jednají jako ty.
              <span className="absolute -right-8 top-0 text-xl md:text-2xl lg:text-3xl -rotate-12 text-agent-orange"></span>
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto md:text-2xl">
            Nepotřebuješ víc nástrojů. Potřebuješ systém, který myslí jako ty.
          </p>
          
          {/* Improved search and CTA layout */}
          <div className="max-w-2xl mx-auto mb-12">
            {/* Search bar */}
            <form onSubmit={handleSearch} className="relative mb-6">
              <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <Input 
                type="text" 
                placeholder="Hledejte AI agenty, nástroje nebo kategorie..." 
                className="pl-14 pr-4 py-6 text-lg border-2 border-gray-200 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-blue-500 shadow-lg rounded-2xl bg-white/90 backdrop-blur-sm transition-all duration-300 hover:border-gray-300"
                value={searchQuery} 
                onChange={e => setSearchQuery(e.target.value)} 
              />
            </form>
            
            {/* CTA Button - separated and prominent */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={() => navigate('/agenti')} 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                Vyzkoušej zdarma
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                onClick={() => navigate('/platforma')}
                className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 hover:bg-gray-50 font-semibold px-8 py-6 text-lg rounded-2xl transition-all duration-300"
              >
                Jak to funguje
              </Button>
            </div>
          </div>
          
          {/* Feature badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-purple-100 rounded-full shadow-sm">
              <Zap className="h-4 w-4 text-agent-purple" />
              <span className="text-sm text-gray-700">100+ AI agentů</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-blue-100 rounded-full shadow-sm">
              <Globe className="h-4 w-4 text-agent-blue" />
              <span className="text-sm text-gray-700">Čeština</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-orange-100 rounded-full shadow-sm">
              <Users className="h-4 w-4 text-agent-orange" />
              <span className="text-sm text-gray-700">1000+ uživatelů</span>
            </div>
          </div>
          
          {/* Updated target audience based on agent categories */}
          <div className="mt-8">
            <h3 className="text-gray-500 font-medium mb-4 flex items-center justify-center gap-2">
              <Lightbulb className="h-4 w-4" />
              Pro koho je to určeno?
            </h3>
            <div className="flex flex-wrap justify-center gap-2 pb-4 px-0">
              <Button variant="outline" className="rounded-full border border-purple-200 bg-white hover:bg-black hover:text-white hover:border-black font-medium whitespace-nowrap shadow-sm transition-all text-sm px-4 py-2">
                E-shop majitele
              </Button>
              <Button variant="outline" className="rounded-full border border-purple-200 bg-white hover:bg-black hover:text-white hover:border-black font-medium whitespace-nowrap shadow-sm transition-all text-sm px-4 py-2">
                Bazaristy
              </Button>
              <Button variant="outline" className="rounded-full border border-purple-200 bg-white hover:bg-black hover:text-white hover:border-black font-medium whitespace-nowrap shadow-sm transition-all text-sm px-4 py-2">
                Marketéry
              </Button>
              <Button variant="outline" className="rounded-full border border-purple-200 bg-white hover:bg-black hover:text-white hover:border-black font-medium whitespace-nowrap shadow-sm transition-all text-sm px-4 py-2">
                Realitní makléře
              </Button>
              <Button variant="outline" className="rounded-full border border-purple-200 bg-white hover:bg-black hover:text-white hover:border-black font-medium whitespace-nowrap shadow-sm transition-all text-sm px-4 py-2">
                Podnikatele
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;