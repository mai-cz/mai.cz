
import React, { useState, useEffect } from "react";
import { useAgents } from "@/hooks/useAgents";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Search, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AgentsPage = () => {
  const navigate = useNavigate();
  const { agents, isLoading } = useAgents();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const categories = Array.from(new Set(agents.map(agent => agent.category)));

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || agent.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple mx-auto mb-4" />
            <p className="text-gray-600">Načítám agenty...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50/60">
        <div className="container py-10 px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-agent-blue to-agent-purple bg-clip-text text-transparent">
              AI Agenti
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Objevte naši kolekci specializovaných AI agentů navržených pro automatizaci různých procesů
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8 space-y-4 md:space-y-0 md:flex md:gap-4 md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Hledat agenty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedCategory === "" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("")}
              >
                Všechny
              </Button>
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Agents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAgents.map((agent) => (
              <Card 
                key={agent.id} 
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border-0 shadow-md"
                onClick={() => navigate(`/agenti/${agent.id}`)}
              >
                <CardContent className="p-6">
                  {agent.image_url && (
                    <div className="mb-4 overflow-hidden rounded-lg">
                      <img
                        src={agent.image_url}
                        alt={agent.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary" className="bg-agent-purple/10 text-agent-purple">
                      {agent.category}
                    </Badge>
                    <div className="flex items-center text-xs text-gray-500">
                      <span>{agent.speed}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-2 group-hover:text-agent-purple transition-colors">
                    {agent.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {agent.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      {agent.tokens?.toLocaleString()} tokenů
                    </div>
                    <div className="flex items-center text-agent-purple font-medium group-hover:translate-x-1 transition-transform">
                      Prozkoumat
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredAgents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg mb-4">
                {searchTerm || selectedCategory 
                  ? "Nenalezeni žádní agenti odpovídající vašim kritériím."
                  : "Zatím nejsou k dispozici žádní agenti."
                }
              </p>
              {(searchTerm || selectedCategory) && (
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("");
                  }}
                >
                  Zrušit filtry
                </Button>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AgentsPage;
