
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  
  return (
    <div className="relative overflow-hidden">
      {/* Background gradient */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-agent-purple/30 via-agent-blue/20 to-white z-0"
        aria-hidden="true"
      />
      
      <div className="container relative z-10 py-20 md:py-28">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">
            Discover Intelligent AI Agents
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-10">
            Find the perfect AI assistants to supercharge your workflow and boost productivity
          </p>
          
          {/* Search bar */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <Input
              type="text"
              placeholder="Search for AI agents, tools, or categories..."
              className="pl-10 py-6 text-lg border-gray-300 focus-visible:ring-agent-purple shadow-md"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button 
              className="absolute right-1.5 top-1.5 bg-agent-purple hover:bg-agent-purple/90"
            >
              Search
            </Button>
          </div>
          
          {/* Popular categories */}
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" className="rounded-full border-gray-300">Development</Button>
            <Button variant="outline" className="rounded-full border-gray-300">Writing</Button>
            <Button variant="outline" className="rounded-full border-gray-300">Design</Button>
            <Button variant="outline" className="rounded-full border-gray-300">Analytics</Button>
            <Button variant="outline" className="rounded-full border-gray-300">Productivity</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
