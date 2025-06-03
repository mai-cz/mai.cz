
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import AgentCard from "@/components/AgentCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const initialQuery = queryParams.get("q") || "";
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [results, setResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load agents from Supabase
  useEffect(() => {
    const fetchAgents = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("agents")
        .select("*");
      
      if (!error && data) {
        // Convert to expected format with slug
        const agentsWithSlug = data.map((agent) => ({
          ...agent,
          slug: agent.slug || agent.id, // fallback to id if slug is missing
        }));
        
        // Filter based on search query
        const lowercaseQuery = initialQuery.toLowerCase();
        const matchedAgents = agentsWithSlug.filter(
          (agent) =>
            agent.name.toLowerCase().includes(lowercaseQuery) ||
            agent.description.toLowerCase().includes(lowercaseQuery) ||
            agent.category.toLowerCase().includes(lowercaseQuery)
        );
        
        // Sort by ROI
        setResults(matchedAgents.sort((a, b) => (b.roi || 0) - (a.roi || 0)));
      }
      setLoading(false);
    };
    
    fetchAgents();
  }, [initialQuery]);

  // Handle new search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    const scrollY = window.scrollY;
    setIsSearching(true);
    
    navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    
    setTimeout(() => {
      window.scrollTo(0, scrollY);
      setIsSearching(false);
    }, 0);
  };

  // Update search query when URL changes
  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-gray-800">
          Výsledky vyhledávání
        </h1>

        <div className="max-w-3xl mb-8 sm:mb-12">
          <form onSubmit={handleSearch} className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <Input
              type="text"
              placeholder="Hledejte AI asistenty pro vaše podnikání..."
              className="pl-12 py-5 sm:py-7 text-base sm:text-lg border border-gray-200 focus-visible:ring-gray-400 shadow-sm rounded-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button
              type="submit"
              className="absolute right-2 top-2 bg-gray-800 hover:bg-gray-700 text-white font-medium px-4 sm:px-6 py-4 sm:py-6"
              disabled={isSearching}
            >
              Hledat
            </Button>
          </form>
        </div>

        <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6">
          {loading ? "Načítání..." : `Nalezeno ${results.length} výsledků pro "${initialQuery}"`}
        </p>

        <div className="min-h-[200px]">
          {loading ? (
            <div className="text-center py-12 sm:py-16">
              <p className="text-gray-600">Načítání výsledků...</p>
            </div>
          ) : results.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {results.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 sm:py-16 bg-gray-50 rounded-xl">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">
                Žádné výsledky nenalezeny
              </h2>
              <p className="text-gray-600">
                Zkuste prosím jiný vyhledávací dotaz nebo procházejte naše kategorie.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SearchResults;
