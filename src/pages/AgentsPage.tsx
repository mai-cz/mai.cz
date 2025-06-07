
import { useState, useEffect } from "react";
import { agents, categories } from "@/data/agents";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Grid, List, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import EnhancedAgentCard from "@/components/EnhancedAgentCard";
import { useIsMobile } from "@/hooks/use-mobile";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Helmet } from "react-helmet";

/**
 * Stránka přehledu AI agentů
 * - Semantic HTML, SEO, přístupnost
 * - Optimalizace dotazů a renderu
 */
const AgentsPage = () => {
  const [agents, setAgents] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("roi");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filteredAgents, setFilteredAgents] = useState<any[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const isMobile = useIsMobile();
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<string[]>([]);

  // Načti agenty ze Supabase
  useEffect(() => {
    const fetchAgents = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("agents")
        .select("*");
      if (!error && data) {
        // Převod na camelCase pro kompatibilitu s EnhancedAgentCard
        const agentsCamel = data.map((a: Tables<"agents">) => ({
          id: a.id,
          name: a.name,
          description: a.description,
          category: a.category,
          roi: a.roi,
          timeSavingsPerMonth: a.time_savings_per_month,
          moneySavingsPerMonth: a.money_savings_per_month,
          imageUrl: a.image_url,
          color: a.color,
          rating: a.rating ?? undefined,
          usageCount: a.usage_count ?? undefined,
          createdAt: a.created_at,
          updatedAt: a.updated_at ?? undefined,
          slug: a.slug,
        }));
        setAgents(agentsCamel);
        // Kategorie
        setCategories(Array.from(new Set(agentsCamel.map((ag) => ag.category))));
      }
      setLoading(false);
    };
    fetchAgents();
  }, []);

  // Filter and sort agents
  useEffect(() => {
    let filtered = [...agents];
    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (agent) =>
          agent.name.toLowerCase().includes(query) ||
          agent.description.toLowerCase().includes(query) ||
          agent.category.toLowerCase().includes(query)
      );
    }
    // Category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (agent) => agent.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "roi":
          return b.roi - a.roi;
        case "name":
          return a.name.localeCompare(b.name);
        case "time-savings":
          return b.timeSavingsPerMonth - a.timeSavingsPerMonth;
        case "money-savings":
          return b.moneySavingsPerMonth - a.moneySavingsPerMonth;
        default:
          return 0;
      }
    });
    setFilteredAgents(filtered);
  }, [searchQuery, selectedCategory, sortBy, agents]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      {/* SEO & meta tagy */}
      <Helmet>
        <title>AI Agenti – Platforma pro automatizaci | MAI.cz</title>
        <meta name="description" content="Prozkoumejte našu kolekci specializovaných AI agentů pro marketing, e-commerce, podporu zákazníků a automatizaci. Ušetřete až 15 hodin týdně." />
        <meta property="og:title" content="AI Agenti – Platforma pro automatizaci | MAI.cz" />
        <meta property="og:description" content="Prozkoumejte našu kolekci specializovaných AI agentů pro marketing, e-commerce, podporu zákazníků a automatizaci. Ušetřete až 15 hodin týdně." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mai.cz/platforma" />
        <meta property="og:image" content="https://mai.cz/meta-img-agents.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="cs_CZ" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Agenti – Platforma pro automatizaci | MAI.cz" />
        <meta name="twitter:description" content="Prozkoumejte našu kolekci specializovaných AI agentů pro marketing, e-commerce, podporu zákazníků a automatizaci." />
        <meta name="twitter:image" content="https://mai.cz/meta-img-agents.png" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://mai.cz/platforma" />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <header>
          <Navbar />
        </header>
        <main className="flex-grow" id="main-content">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-white via-slate-50 to-gray-100 py-12 sm:py-16" aria-labelledby="agents-hero-title">
            <div className="container px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <motion.h1 
                  id="agents-hero-title"
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-slate-900">
                    Agenti pracují za Vás
                  </span>
                </motion.h1>
                <motion.p 
                  className="text-lg text-slate-600 mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  Šetří váš čas, vytvářejí hodnotu a dávají svobodu Vám i vaší firmě. I když spíte.
                </motion.p>
                {/* Search Bar */}
                <motion.div 
                  className="relative max-w-2xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input
                    type="text"
                    placeholder="Hledejte agenty podle názvu, kategorie nebo popisu..."
                    className="pl-12 py-4 text-lg border-slate-200 focus-visible:ring-slate-800 shadow-sm rounded-xl bg-white"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Hledat agenty"
                  />
                </motion.div>
              </div>
            </div>
          </section>
          {/* Filters and Controls */}
          <section className="bg-white border-b border-slate-200 sticky top-0 z-10" aria-label="Filtry a řazení agentů">
            <div className="container px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Results count */}
                <div className="flex items-center gap-4">
                  <p className="text-slate-700 font-medium">
                    {loading ? "Načítání..." : `${filteredAgents.length} agentů nalezeno`}
                  </p>
                  {(searchQuery || selectedCategory !== "all") && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("all");
                      }}
                      className="text-slate-500 hover:text-slate-700"
                    >
                      Vymazat filtry
                    </Button>
                  )}
                </div>
                {/* Controls */}
                <div className="flex items-center gap-3">
                  {/* Mobile filter toggle */}
                  {isMobile && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsFilterOpen(!isFilterOpen)}
                      className="lg:hidden border-slate-200"
                      aria-label="Zobrazit filtry"
                    >
                      <SlidersHorizontal className="h-4 w-4" />
                    </Button>
                  )}
                  {/* Desktop filters */}
                  <div className={`${isMobile && !isFilterOpen ? 'hidden' : 'flex'} items-center gap-3 ${isMobile ? 'flex-col w-full' : ''}`}>
                    {/* Category filter */}
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-40 border-slate-200">
                        <SelectValue placeholder="Kategorie" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Všechny kategorie</SelectItem>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category.toLowerCase()}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {/* Sort filter */}
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-40 border-slate-200">
                        <SelectValue placeholder="Řadit podle" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="roi">ROI (nejvyšší)</SelectItem>
                        <SelectItem value="name">Název (A-Z)</SelectItem>
                        <SelectItem value="time-savings">Úspora času</SelectItem>
                        <SelectItem value="money-savings">Úspora peněz</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {/* View mode toggle */}
                  <div className="bg-slate-100 p-1 rounded-md flex items-center">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-1.5 rounded ${
                        viewMode === "grid" 
                          ? "bg-white text-slate-800 shadow-sm" 
                          : "text-slate-500 hover:text-slate-700"
                      } transition-colors`}
                      aria-label="Zobrazit v mřížce"
                    >
                      <Grid className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-1.5 rounded ${
                        viewMode === "list" 
                          ? "bg-white text-slate-800 shadow-sm" 
                          : "text-slate-500 hover:text-slate-700"
                      } transition-colors`}
                      aria-label="Zobrazit v seznamu"
                    >
                      <List className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Agents Grid */}
          <section className="container px-4 sm:px-6 lg:px-8 py-8" aria-label="Výpis AI agentů">
            {loading ? (
              <div className={`grid gap-6 ${
                viewMode === "grid"
                  ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid-cols-1 lg:grid-cols-2 gap-4"
              }`}>
                {[...Array(8)].map((_, i) => (
                  <Card key={i} className="overflow-hidden border-slate-200 shadow-sm bg-white h-full flex flex-col animate-pulse">
                    {/* Obrázek skeleton */}
                    <div className="w-full h-48 bg-slate-100" />
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between mb-2">
                        <Skeleton className="h-5 w-24" />
                        <Skeleton className="h-5 w-10" />
                      </div>
                      <Skeleton className="h-7 w-full mb-2" />
                      <Skeleton className="h-4 w-full mb-1" />
                      <Skeleton className="h-4 w-3/4" />
                    </CardHeader>
                    <CardContent className="pt-0 pb-3 flex-grow">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-3/4" />
                        </div>
                        <div className="border-t border-gray-100 pt-4 mt-4 grid grid-cols-2 gap-3">
                          {[1, 2, 3, 4].map((j) => (
                            <div key={j}>
                              <Skeleton className="h-3 w-20 mb-1" />
                              <Skeleton className="h-5 w-16" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="pt-2 pb-5">
                      <Skeleton className="h-10 w-full" />
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : filteredAgents.length > 0 ? (
              <motion.div 
                className={`grid gap-6 ${
                  viewMode === "grid" 
                    ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
                    : "grid-cols-1 lg:grid-cols-2 gap-4"
                }`}
                variants={container}
                initial="hidden"
                animate="show"
              >
                {filteredAgents.map((agent, index) => (
                  <motion.div
                    key={agent.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                  >
                    <EnhancedAgentCard agent={agent} viewMode={viewMode} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-16">
                <div className="max-w-md mx-auto">
                  <Filter className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-700 mb-2">
                    Žádní agenti nenalezeni
                  </h3>
                  <p className="text-slate-500">
                    Zkuste upravit vyhledávací kritéria nebo filtery.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                    }}
                    className="mt-4 border-slate-200"
                  >
                    Vymazat všechny filtry
                  </Button>
                </div>
              </div>
            )}
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AgentsPage;
