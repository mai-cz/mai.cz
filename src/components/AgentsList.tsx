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

  // Agent Card Component
  const AgentSection = ({ agent, index }: { agent: any; index: number }) => {
    const isEven = index % 2 === 0;
    const agentFeatures = getAgentFeatures(agent);
    const agentOutputs = getAgentOutputs(agent);
    
    return (
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        viewport={{ once: true }}
        className="py-8 sm:py-10"
      >
        <div className="container mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-6xl mx-auto">
            <div className={`grid lg:grid-cols-2 gap-8 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
              
              {/* Content */}
              <div className={`${!isEven ? 'lg:col-start-2' : ''}`}>
                <div className="space-y-5">
                  {/* Header - clean and visual */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      {(agent.name === "AI Grafik" || agent.name === "Monstera Agent" || agent.name === "Reality a Auto Asistent" || agent.name === "Sociální showman" || agent.name === "E-shop Mág") && (
                        <div className="w-16 h-16 rounded-xl overflow-hidden shadow-lg border-2 border-white dark:border-gray-800">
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
                      <div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50 mb-2">
                          <span className="text-sm">{getCategoryEmoji(agent.category)}</span>
                          <span className="text-[11px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">{agent.category}</span>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white tracking-[-0.02em] leading-tight">
                          {agent.name}
                        </h2>
                      </div>
                    </div>
                    
                    <p className="text-[14px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                      {agent.description}
                    </p>
                  </div>

                  {/* Value metrics - visual cards */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/30 dark:to-emerald-900/10 rounded-xl p-3 border border-emerald-200/50 dark:border-emerald-800/50">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-full -mr-8 -mt-8"></div>
                      <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400 mb-2 relative z-10" />
                      <div className="text-xl font-bold text-emerald-900 dark:text-emerald-100 mb-0.5 tracking-tight relative z-10">
                        {agent.timeSavingsPerMonth}h
                      </div>
                      <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium relative z-10">měsíčně</div>
                    </div>
                    
                    <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/30 dark:to-blue-900/10 rounded-xl p-3 border border-blue-200/50 dark:border-blue-800/50">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/10 rounded-full -mr-8 -mt-8"></div>
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400 mb-2 block relative z-10">Kč</span>
                      <div className="text-xl font-bold text-blue-900 dark:text-blue-100 mb-0.5 tracking-tight relative z-10">
                        {agent.moneySavingsPerMonth.toLocaleString()}
                      </div>
                      <div className="text-[10px] text-blue-700 dark:text-blue-400 font-medium relative z-10">úspora</div>
                    </div>
                    
                    <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/30 dark:to-purple-900/10 rounded-xl p-3 border border-purple-200/50 dark:border-purple-800/50">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/10 rounded-full -mr-8 -mt-8"></div>
                      <TrendingUp className="h-4 w-4 text-purple-600 dark:text-purple-400 mb-2 relative z-10" />
                      <div className="text-xl font-bold text-purple-900 dark:text-purple-100 mb-0.5 tracking-tight relative z-10">
                        {agent.roi}%
                      </div>
                      <div className="text-[10px] text-purple-700 dark:text-purple-400 font-medium relative z-10">ROI</div>
                    </div>
                  </div>

                  {/* Features - simplified with icons */}
                  <div className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800/80">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-md bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                        <CheckCircle className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
                      </div>
                      <h4 className="text-[13px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">Co umí</h4>
                    </div>
                    <div className="space-y-2">
                      {agentFeatures.slice(0, 3).map((func, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-[12px] text-gray-600 dark:text-gray-400">
                          <span className="text-green-600 dark:text-green-400 font-bold">•</span>
                          <span className="leading-relaxed">{func}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA - prominent */}
                  <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                    <Button 
                      className="flex-1 bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 hover:from-gray-800 hover:to-gray-700 dark:hover:from-gray-100 dark:hover:to-white text-white dark:text-gray-950 rounded-xl h-11 font-semibold text-[14px] shadow-lg hover:shadow-xl transition-all"
                      onClick={handleTryAgent}
                    >
                      <PlayCircle className="h-4 w-4 mr-2" />
                      Vyzkoušet zdarma
                    </Button>
                    <Link to={`/agenti/${agent.slug}`} className="sm:w-auto">
                      <Button variant="outline" className="w-full h-11 rounded-xl border-2 border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 font-semibold text-[14px] transition-all hover:border-gray-400 dark:hover:border-gray-600">
                        Více detailů
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Visual placeholder / Video preview */}
              <div className={`${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                {(agent.name === "AI Grafik" || agent.name === "Monstera Agent") ? (
                  <div className="aspect-video rounded-lg overflow-hidden shadow-md border border-gray-200/80 dark:border-gray-800/80 bg-gradient-to-br from-gray-900 to-black">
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
                  <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-800/50 dark:to-gray-850/30 rounded-lg flex items-center justify-center shadow-md border border-gray-200/80 dark:border-gray-800/80">
                    <div className="text-center">
                      <div className="text-6xl mb-2 opacity-70">{getCategoryEmoji(agent.category)}</div>
                      <div className="text-gray-600 dark:text-gray-400 font-medium text-[12px]">Demo ukázka</div>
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
      <section className="bg-transparent py-12">
        <div className="container mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-6xl mx-auto space-y-12">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="grid lg:grid-cols-2 gap-10 items-center">
                  <div className="space-y-5">
                    <Skeleton className="h-6 w-28 rounded" />
                    <Skeleton className="h-10 w-3/4" />
                    <Skeleton className="h-16 w-full" />
                    <div className="grid grid-cols-3 gap-3">
                      <Skeleton className="h-20 w-full rounded-lg" />
                      <Skeleton className="h-20 w-full rounded-lg" />
                      <Skeleton className="h-20 w-full rounded-lg" />
                    </div>
                    <div className="flex gap-2.5">
                      <Skeleton className="h-10 flex-1 rounded-md" />
                      <Skeleton className="h-10 flex-1 rounded-md" />
                    </div>
                  </div>
                  <Skeleton className="aspect-video w-full rounded-lg" />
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
      <section className="bg-transparent py-20">
        <div className="container mx-auto px-4 sm:px-6 md:px-8">
          <div className="text-center max-w-md mx-auto">
            <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Search className="h-7 w-7 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2 tracking-[-0.01em]">
              Žádní agenti nenalezeni
            </h3>
            <p className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">
              Zkuste upravit vyhledávací kritéria nebo filtery.
            </p>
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
        <DialogContent className="sm:max-w-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 rounded-lg p-0">
          <div className="p-8">
            <DialogHeader className="text-center mb-6">
              <DialogTitle className="text-xl font-semibold text-gray-900 dark:text-white mb-1.5 tracking-[-0.01em]">
                Začněte zdarma
              </DialogTitle>
              <DialogDescription className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">
                Vytvořte si účet a vyzkoušejte AI agenty
              </DialogDescription>
            </DialogHeader>

            {!showRegistrationForm ? (
              <div className="space-y-3">
                <Button
                  onClick={handleGoogleAuth}
                  className="w-full h-10 bg-white border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md font-medium text-[13px] transition-all"
                >
                  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Pokračovat s Google
                </Button>
                
                <div className="relative py-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200 dark:border-gray-800" />
                  </div>
                  <div className="relative flex justify-center text-[12px]">
                    <span className="px-2 bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 font-normal">nebo</span>
                  </div>
                </div>
                
                <Button
                  onClick={() => setShowRegistrationForm(true)}
                  className="w-full h-10 bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-950 rounded-md font-medium text-[13px] shadow-sm hover:shadow transition-all"
                >
                  Vytvořit účet emailem
                </Button>
              </div>
            ) : (
              <form onSubmit={handleRegistration} className="space-y-4">
                <div>
                  <Label htmlFor="email" className="text-[13px] font-medium text-gray-900 dark:text-white">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="mt-1.5 h-9 text-[13px] rounded-md border-gray-300 dark:border-gray-700 focus:ring-1 focus:ring-gray-400"
                  />
                </div>
                <div>
                  <Label htmlFor="password" className="text-[13px] font-medium text-gray-900 dark:text-white">Heslo</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="mt-1.5 h-9 text-[13px] rounded-md border-gray-300 dark:border-gray-700 focus:ring-1 focus:ring-gray-400"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isRegistering}
                  className="w-full h-10 bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-950 rounded-md font-medium text-[13px] shadow-sm hover:shadow transition-all"
                >
                  {isRegistering ? "Vytváření účtu..." : "Vytvořit účet"}
                </Button>
                <Button
                  type="button"
                  onClick={() => setShowRegistrationForm(false)}
                  variant="ghost"
                  className="w-full h-9 rounded-md font-medium text-[13px]"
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