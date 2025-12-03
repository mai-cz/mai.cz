import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Clock, TrendingUp, CheckCircle, Star, PlayCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AgentsListProps {
  searchQuery: string;
  selectedCategory: string;
  sortBy: string;
  categories: string[];
  setCategories: (categories: string[]) => void;
}

const AgentsList = ({ searchQuery, selectedCategory, sortBy, categories, setCategories }: AgentsListProps) => {
  const [agents, setAgents] = useState<any[]>([]);
  const [filteredAgents, setFilteredAgents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  const { user, signUpWithPassword, signInWithOAuth } = useAuth();
  const navigate = useNavigate();

  // Agent name mappings according to required order and renames
  const agentNameMappings: { [key: string]: { newName: string; order: number } } = {
    "AI Grafik": { newName: "AI Grafik", order: 1 },
    "Monstera Agent": { newName: "Monstera Agent", order: 2 },
    "Marketplace Prodejce": { newName: "Monstera Agent", order: 2 },
    "Reality & Auto Asistent": { newName: "Reality a Auto Asistent", order: 3 },
    "Sociální Showman": { newName: "Sociální showman", order: 4 },
    "E-shop Copy Architect": { newName: "E-shop Mág", order: 5 },
    "Reklamní Komando": { newName: "Reklamní komando", order: 6 },
    "AI Výkupář / Sběrač příležitostí": { newName: "AI Výkupář / Sběrač příležitostí", order: 7 },
    "Zákaznický AI Supporter": { newName: "Zákaznický AI Supporťák", order: 8 },
    "Tržní Analytik & Konkurence Radar": { newName: "Tržní analytik a konkurence radar", order: 9 },
    "Rok v prodeji – Sezónní Plánovač": { newName: "Byznys stratég", order: 10 },
    "AI Recenzní Architekt": { newName: "Recenzní architekt", order: 11 }
  };

  // Get real agent data functions
  const getAgentFeatures = (agent: Tables<"agents">) => {
    if (agent.features) {
      return agent.features.split(' • ').filter(feature => feature.trim().length > 0);
    }
    return [
      "24/7 dostupnost",
      "Instantní odpovědi", 
      "Učení z vašich dat"
    ];
  };

  const getAgentOutputs = (agent: Tables<"agents">) => {
    if (agent.outputs) {
      return agent.outputs.split(' • ').filter(output => output.trim().length > 0);
    }
    return ["Připravený obsah pro použití"];
  };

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
          rating: a.rating ?? null,
          usageCount: a.usage_count ?? null,
          createdAt: a.created_at,
          updatedAt: a.updated_at ?? undefined,
          slug: a.slug,
          features: a.features,
          inputs: a.inputs,
          outputs: a.outputs,
        }));

        // Apply name mappings and sort by required order
        const mappedAgents = agentsCamel.map(agent => {
          const mapping = agentNameMappings[agent.name];
          if (mapping) {
            return {
              ...agent,
              name: mapping.newName,
              originalName: agent.name,
              sortOrder: mapping.order
            };
          }
          return { ...agent, sortOrder: 999 }; // Put unmapped agents at the end
        });

        // Sort by required order
        mappedAgents.sort((a, b) => a.sortOrder - b.sortOrder);

        setAgents(mappedAgents);
        setCategories(Array.from(new Set(mappedAgents.map((ag) => ag.category))));
      }
      setLoading(false);
    };
    fetchAgents();
  }, [setCategories]);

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
    
    // Sort by selected criteria - custom order is preserved from initial sort
    if (sortBy !== "custom") {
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
    } else {
      // For custom order, maintain the sortOrder from mapping
      filtered.sort((a, b) => a.sortOrder - b.sortOrder);
    }
    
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

  // Handle try for free
  const handleTryAgent = () => {
    if (user) {
      navigate('/dashboard/vytvořit-agenta');
    } else {
      setShowAuthModal(true);
      setShowRegistrationForm(false);
    }
  };

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistering(true);
    
    try {
      await signUpWithPassword(email, password);
      setShowAuthModal(false);
      navigate('/dashboard/vytvořit-agenta');
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setIsRegistering(false);
    }
  };

  const handleGoogleAuth = async () => {
    try {
      await signInWithOAuth("google");
      setShowAuthModal(false);
      navigate('/dashboard/vytvořit-agenta');
    } catch (error) {
      console.error('Google auth error:', error);
    }
  };

  // Full-width Agent Section Component
  const AgentSection = ({ agent, index }: { agent: any; index: number }) => {
    const isEven = index % 2 === 0;
    const agentFeatures = getAgentFeatures(agent);
    const agentOutputs = getAgentOutputs(agent);
    
    return (
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        viewport={{ once: true }}
        className={`py-20 ${isEven ? 'bg-white dark:bg-gray-950' : 'bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:bg-gradient-to-br dark:from-blue-950/20 dark:via-gray-900 dark:to-blue-950/30'}`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
              
              {/* Content */}
              <div className={!isEven ? 'lg:col-start-2' : ''}>
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant="secondary" className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                    {getCategoryEmoji(agent.category)} {agent.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{agent.rating}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 mb-4">
                  {(agent.name === "AI Grafik" || agent.name === "Monstera Agent" || agent.name === "Reality a Auto Asistent" || agent.name === "Sociální showman" || agent.name === "E-shop Mág") && (
                    <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg">
                      <img 
                        src={
                          agent.name === "AI Grafik" ? "/ai-grafik.png" :
                          agent.name === "Monstera Agent" ? "/monstera-agent.png" :
                          agent.name === "Reality a Auto Asistent" ? "/automoto-agent.png" :
                          agent.name === "Sociální showman" ? "/socialni-showman.png" :
                          agent.name === "E-shop Mág" ? "/eshop-mag.png" :
                          "/monstera-agent.png"
                        }
                        alt={agent.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <h2 className="text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                    {agent.name}
                  </h2>
                </div>
                
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {agent.description}
                </p>

                {/* Real utility info from database */}
                <div className="mb-8 space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Klíčové funkce</h4>
                      <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        {agentFeatures.slice(0, 3).map((func, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500 dark:text-green-400 flex-shrink-0" />
                            {func}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Výstupy</h4>
                      <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        {agentOutputs.slice(0, 3).map((output, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <div className="h-2 w-2 bg-blue-400 dark:bg-blue-500 rounded-full flex-shrink-0"></div>
                            {output}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Value metrics */}
                <div className="grid grid-cols-3 gap-6 mb-8">
                  <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl">
                    <Clock className="h-6 w-6 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-emerald-800 dark:text-emerald-300 mb-1">
                      {agent.timeSavingsPerMonth}h
                    </div>
                    <div className="text-sm text-emerald-600 dark:text-emerald-400">ušetří měsíčně</div>
                  </div>
                  
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400 mx-auto mb-2 block">Kč</span>
                    <div className="text-2xl font-bold text-blue-800 dark:text-blue-300 mb-1">
                      {agent.moneySavingsPerMonth.toLocaleString()}
                    </div>
                    <div className="text-sm text-blue-600 dark:text-blue-400">úspora měsíčně</div>
                  </div>
                  
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
                    <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-800 dark:text-blue-300 mb-1">
                      {agent.roi}%
                    </div>
                    <div className="text-sm text-blue-600 dark:text-blue-400">ROI</div>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg" 
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
                    onClick={handleTryAgent}
                  >
                    <PlayCircle className="h-5 w-5 mr-2" />
                    Vyzkoušet zdarma
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                  <Link to={`/agenti/${agent.slug}`} className="flex-1">
                    <Button variant="outline" size="lg" className="w-full dark:border-gray-600 dark:text-white dark:hover:bg-gray-800">
                      Více detailů
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Visual placeholder / Video preview */}
              <div className={`${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                {(agent.name === "AI Grafik" || agent.name === "Monstera Agent") ? (
                  <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 border border-gray-200/50 dark:border-gray-700/50">
                    <iframe
                      src={
                        agent.name === "AI Grafik" 
                          ? "https://www.youtube.com/embed/q8iy2YO6pnc?autoplay=0&rel=0&modestbranding=1"
                          : "https://www.youtube.com/embed/iYorPBnI9KU?start=147&autoplay=0&rel=0&modestbranding=1"
                      }
                      title={`${agent.name} - Demo ukázka`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-3xl flex items-center justify-center shadow-xl">
                    <div className="text-center">
                      <div className="text-6xl mb-4">{getCategoryEmoji(agent.category)}</div>
                      <div className="text-gray-500 dark:text-gray-400 font-medium">Demo ukázka</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    );
  };

  // Loading state
  if (loading) {
    return (
      <section className="bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-900 dark:to-blue-950/30 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-3xl p-8 mb-8 shadow-sm">
                <div className="animate-pulse">
                  <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                      <Skeleton className="h-6 w-32 mb-4" />
                      <Skeleton className="h-12 w-full mb-6" />
                      <Skeleton className="h-6 w-full mb-8" />
                      <div className="grid grid-cols-3 gap-6 mb-8">
                        <Skeleton className="h-24 w-full" />
                        <Skeleton className="h-24 w-full" />
                        <Skeleton className="h-24 w-full" />
                      </div>
                      <div className="flex gap-4">
                        <Skeleton className="h-12 flex-1" />
                        <Skeleton className="h-12 flex-1" />
                      </div>
                    </div>
                    <Skeleton className="aspect-video w-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // No agents found
  if (filteredAgents.length === 0) {
    return (
      <section className="bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-900 dark:to-blue-950/30 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-8 w-8 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Žádní agenti nenalezeni
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                Zkuste upravit vyhledávací kritéria nebo filtery.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Agents list
  return (
    <>
      {filteredAgents.map((agent, index) => (
        <AgentSection key={agent.id} agent={agent} index={index} />
      ))}
      
      {/* Auth Modal */}
      <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
        <DialogContent className="sm:max-w-md border-0 bg-transparent p-0">
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <DialogHeader className="text-center mb-6">
              <DialogTitle className="text-2xl font-bold text-gray-900">
                Začněte zdarma
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Vytvořte si účet a vyzkoušejte AI agenty bez závazků
              </DialogDescription>
            </DialogHeader>

            {!showRegistrationForm ? (
              <div className="space-y-4">
                <Button
                  onClick={handleGoogleAuth}
                  className="w-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                  size="lg"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Pokračovat s Google
                </Button>
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">nebo</span>
                  </div>
                </div>
                
                <Button
                  onClick={() => setShowRegistrationForm(true)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  size="lg"
                >
                  Vytvořit účet emailem
                </Button>
              </div>
            ) : (
              <form onSubmit={handleRegistration} className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="password">Heslo</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="mt-1"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isRegistering}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  size="lg"
                >
                  {isRegistering ? "Vytváření účtu..." : "Vytvořit účet"}
                </Button>
                <Button
                  type="button"
                  onClick={() => setShowRegistrationForm(false)}
                  variant="ghost"
                  className="w-full"
                >
                  Zpět
                </Button>
              </form>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AgentsList; 