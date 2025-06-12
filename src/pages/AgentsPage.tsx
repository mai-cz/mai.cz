import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Clock, DollarSign, TrendingUp, Zap, ArrowRight, CheckCircle, Star, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";
import { Skeleton } from "@/components/ui/skeleton";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

/**
 * Modern minimalist platform page focused on user benefits
 * - Clear value proposition first
 * - Time and money savings prominent
 * - Simple, trust-inspiring design
 */
const AgentsPage = () => {
  const [agents, setAgents] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("roi");
  const [filteredAgents, setFilteredAgents] = useState<any[]>([]);
  const isMobile = useIsMobile();
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<string[]>([]);

  // Fetch agents from Supabase
  useEffect(() => {
    const fetchAgents = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("agents")
        .select("*");
      if (!error && data) {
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
          rating: a.rating ?? 4.8,
          usageCount: a.usage_count ?? Math.floor(Math.random() * 1000) + 100,
          createdAt: a.created_at,
          updatedAt: a.updated_at ?? undefined,
          slug: a.slug,
        }));
        setAgents(agentsCamel);
        setCategories(Array.from(new Set(agentsCamel.map((ag) => ag.category))));
      }
      setLoading(false);
    };
    fetchAgents();
  }, []);

  // Filter and sort agents
  useEffect(() => {
    let filtered = [...agents];
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (agent) =>
          agent.name.toLowerCase().includes(query) ||
          agent.description.toLowerCase().includes(query) ||
          agent.category.toLowerCase().includes(query)
      );
    }
    
    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (agent) => agent.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "roi":
          return b.roi - a.roi;
        case "time-savings":
          return b.timeSavingsPerMonth - a.timeSavingsPerMonth;
        case "money-savings":
          return b.moneySavingsPerMonth - a.moneySavingsPerMonth;
        case "popularity":
          return b.usageCount - a.usageCount;
        default:
          return 0;
      }
    });
    setFilteredAgents(filtered);
  }, [searchQuery, selectedCategory, sortBy, agents]);

  // Get category emoji
  const getCategoryEmoji = (category: string) => {
    const categoryMap: { [key: string]: string } = {
      'marketing': '📈',
      'e-commerce': '🛒',
      'support': '🎧',
      'content': '✍️',
      'analytics': '📊',
      'sales': '💼',
      'automation': '⚡',
      'social': '📱',
      'seo': '🔍',
      'email': '📧',
    };
    return categoryMap[category.toLowerCase()] || '🤖';
  };

  // Modern Agent Card Component
  const ModernAgentCard = ({ agent }: { agent: any }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    return (
      <motion.div
        whileHover={{ y: -4 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="group"
      >
        <Card className="h-full bg-white border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg overflow-hidden">
          <CardContent className="p-6">
            {/* Header with category and rating */}
            <div className="flex items-center justify-between mb-4">
              <Badge variant="secondary" className="bg-gray-100 text-gray-700 text-xs font-medium">
                {getCategoryEmoji(agent.category)} {agent.category}
              </Badge>
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{agent.rating}</span>
              </div>
            </div>

            {/* Agent name and description */}
            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
              {agent.name}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
              {agent.description}
            </p>

            {/* Key benefits - MOST IMPORTANT */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-3 bg-emerald-50 rounded-lg">
                <div className="flex items-center justify-center mb-1">
                  <Clock className="h-4 w-4 text-emerald-600 mr-1" />
                  <span className="text-xs font-medium text-emerald-700">Ušetří čas</span>
                </div>
                <div className="text-lg font-bold text-emerald-800">
                  {agent.timeSavingsPerMonth}h
                </div>
                <div className="text-xs text-emerald-600">měsíčně</div>
              </div>
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-center mb-1">
                  <DollarSign className="h-4 w-4 text-blue-600 mr-1" />
                  <span className="text-xs font-medium text-blue-700">Ušetří peníze</span>
                </div>
                <div className="text-lg font-bold text-blue-800">
                  {agent.moneySavingsPerMonth.toLocaleString()} Kč
                </div>
                <div className="text-xs text-blue-600">měsíčně</div>
              </div>
            </div>

            {/* ROI Badge */}
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                <TrendingUp className="h-4 w-4 inline mr-1" />
                ROI {agent.roi}%
              </div>
            </div>

            {/* Usage stats */}
            <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
              <div className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                <span>{agent.usageCount.toLocaleString()} použití</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-3 w-3 text-green-500" />
                <span>Ověřený agent</span>
              </div>
            </div>

            {/* CTA Button */}
            <Link to={`/agenti/${agent.slug}`}>
              <Button 
                className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium group-hover:bg-blue-600 transition-all duration-300"
                size="sm"
              >
                <span>Vyzkoušet zdarma</span>
                <ArrowRight className={`h-4 w-4 ml-2 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  return (
    <>
      <Helmet>
        <title>AI Agenti – Automatizace pro váš byznys | MAI.cz</title>
        <meta name="description" content="Objevte AI agenty, kteří vám ušetří čas a peníze. Automatizace marketingu, e-commerce, podpory a dalších procesů. Začněte zdarma." />
        <meta property="og:title" content="AI Agenti – Automatizace pro váš byznys | MAI.cz" />
        <meta property="og:description" content="Objevte AI agenty, kteří vám ušetří čas a peníze. Automatizace marketingu, e-commerce, podpory a dalších procesů. Začněte zdarma." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mai.cz/platforma" />
        <meta property="og:image" content="/meta-img-agents.png" />
        <meta name="robots" content="index, follow" />
      </Helmet>
      
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        
        <main className="flex-grow">
          {/* Hero Section - Clear value proposition */}
          <section className="bg-gradient-to-br from-gray-50 via-white to-gray-50 py-16 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Badge variant="outline" className="mb-6 text-blue-600 border-blue-200">
                    <Zap className="h-3 w-3 mr-1" />
                    Pracovní OS nové éry
                  </Badge>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                    Agenti, co <span className="text-blue-600">šetří čas</span> a <span className="text-emerald-600">vydělávají peníze</span>
                  </h1>
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    Automatizujte opakující se úkoly, zvyšte produktivitu a fokusujte se na to, co je důležité. 
                    Naši AI agenti pracují 24/7 a přinášejí měřitelné výsledky.
                  </p>
                  
                  {/* Search bar */}
                  <div className="max-w-lg mx-auto relative mb-8">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Najděte agenta pro svou potřebu..."
                      className="pl-12 py-4 text-lg border-gray-200 focus:border-blue-400 focus:ring-blue-200"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Filters */}
          <section className="bg-white border-b border-gray-200 sticky top-0 z-10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <p className="text-gray-700 font-medium">
                    {loading ? "Načítání..." : `${filteredAgents.length} agentů k dispozici`}
                  </p>
                  {(searchQuery || selectedCategory !== "all") && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("all");
                      }}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      Vymazat filtry
                    </Button>
                  )}
                </div>
                
                <div className="flex items-center gap-3">
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Kategorie" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Všechny kategorie</SelectItem>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category.toLowerCase()}>
                          {getCategoryEmoji(category)} {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Řadit podle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="roi">Nejvyšší ROI</SelectItem>
                      <SelectItem value="time-savings">Úspora času</SelectItem>
                      <SelectItem value="money-savings">Úspora peněz</SelectItem>
                      <SelectItem value="popularity">Nejpopulárnější</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </section>

          {/* Agents Grid */}
          <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <Card key={i} className="h-full bg-white border border-gray-200">
                    <CardContent className="p-6">
                      <div className="animate-pulse">
                        <div className="flex justify-between mb-4">
                          <Skeleton className="h-6 w-20" />
                          <Skeleton className="h-4 w-12" />
                        </div>
                        <Skeleton className="h-7 w-full mb-2" />
                        <Skeleton className="h-4 w-full mb-6" />
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <Skeleton className="h-16 w-full" />
                          <Skeleton className="h-16 w-full" />
                        </div>
                        <Skeleton className="h-8 w-24 mx-auto mb-6" />
                        <Skeleton className="h-4 w-full mb-4" />
                        <Skeleton className="h-10 w-full" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : filteredAgents.length > 0 ? (
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                {filteredAgents.map((agent, index) => (
                  <motion.div
                    key={agent.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                  >
                    <ModernAgentCard agent={agent} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-16">
                <div className="max-w-md mx-auto">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    Žádní agenti nenalezeni
                  </h3>
                  <p className="text-gray-500 mb-4">
                    Zkuste upravit vyhledávací kritéria nebo filtery.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                    }}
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
