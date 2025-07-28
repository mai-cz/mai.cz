import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Bot, Zap, Loader2 } from "lucide-react";

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const initialQuery = queryParams.get("q") || "";
  
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [agents, setAgents] = useState<any[]>([]);
  const [functions, setFunctions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  console.log('SearchResults: initialQuery =', initialQuery);

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery);
    }
  }, [initialQuery]);

  const performSearch = async (query: string) => {
    console.log('Performing search for:', query);
    setLoading(true);
    setAgents([]);
    setFunctions([]);

    try {
      // Search agents
      const { data: agentsData } = await supabase
        .from("agents")
        .select("*");

      if (agentsData) {
        const filteredAgents = agentsData.filter(agent => {
          const searchText = [
            agent.name || '',
            agent.description || '',
            agent.category || ''
          ].join(' ').toLowerCase();
          return searchText.includes(query.toLowerCase());
        });
        
        console.log('Found agents:', filteredAgents.length);
        setAgents(filteredAgents);
      }

      // Search functions
      try {
        const { quickFunctionRegistry } = await import("@/components/quick-functions/registry");
        if (quickFunctionRegistry) {
          const filteredFunctions = quickFunctionRegistry.filter((func: any) => {
            const searchText = [
              func.title || '',
              func.description || '',
              func.category || ''
            ].join(' ').toLowerCase();
            return searchText.includes(query.toLowerCase());
          });
          
          console.log('Found functions:', filteredFunctions.length);
          setFunctions(filteredFunctions);
        }
      } catch (err) {
        console.warn('Could not load functions:', err);
      }

    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Helper function to get agent image
  const getAgentImage = (agent: any) => {
    // Check specific agent images first
    if (agent.slug === 'monstera') return '/monstera-agent.png';
    if (agent.slug === 'reality-auto-asistent') return '/automoto-agent.png';
    if (agent.slug === 'socialni-showman') return '/socialni-showman.png';
    if (agent.slug === 'eshop-copy-architect') return '/eshop-mag.png';
    
    // Check if agent has valid image_url
    if (agent.image_url && agent.image_url !== "/placeholder.svg") {
      return agent.image_url;
    }
    
    // Fallback to Unsplash random business/AI images
    const fallbackImages = [
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80',
      'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80',
      'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80',
      'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80'
    ];
    
    // Use agent id to consistently select same fallback image
    const index = agent.id ? Math.abs(agent.id.split('').reduce((a, b) => a + b.charCodeAt(0), 0)) % fallbackImages.length : 0;
    return fallbackImages[index];
  };

  // Helper function to get function image
  const getFunctionImage = (func: any) => {
    // Use existing image if available
    if (func.image) return func.image;
    
    // Check for specific function images in public folder
    const publicImages: { [key: string]: string } = {
      'ai-chatbot': '/ai-chatbot.png',
      'audit-eshop': '/audit-eshopu.png',
      'analyza-produktu': '/analzya-produktu.png',
      'faq': '/faq.png',
      'email-newsletter': '/email-newsletter.png',
      'facebook-instagram': '/facebook-instagram.png',
      'google-ads': '/google-ads.png',
      'influencer-outreach': '/influencer-outreach.png',
      'email-marketing-kampan': '/email-marketing-kampan.png',
      'brand-messaging': '/brand-messaging.png',
      'bazar-bazos-sbazar': '/bazar-bazos-sbazar.png',
      'cenove-odhady': '/cenove-odhady.png',
      'financovani-leasingu': '/financovani-leasingu.png',
      'inzeraty-vozidel': '/inzeraty-vozidel.png',
      'inzeraty-nemovitosti': '/inzeraty-nemovitosti.png',
      'email-odpoved': '/email-odpoved.png',
      'odpovedi-zajemcum': '/odpovedi-zajemcum.png'
    };
    
    if (publicImages[func.id]) {
      return publicImages[func.id];
    }
    
    // Fallback to category-specific Unsplash images
    const fallbackByCategory: { [key: string]: string[] } = {
      'ai-tools': [
        'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80',
        'https://images.unsplash.com/photo-1655720828018-edd2daec9349?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80',
        'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80'
      ],
      'marketing': [
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80',
        'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80',
        'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80'
      ],
      'communication': [
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80',
        'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80',
        'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80'
      ],
      'business': [
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80',
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80'
      ]
    };
    
    const categoryImages = fallbackByCategory[func.category] || fallbackByCategory['business'];
    const index = func.id ? Math.abs(func.id.split('').reduce((a: number, b: string) => a + b.charCodeAt(0), 0)) % categoryImages.length : 0;
    return categoryImages[index];
  };

  const totalResults = agents.length + functions.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-700 to-purple-700 dark:from-gray-100 dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-4">
            Vyhledávání
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Najděte AI agenty a rychlé funkce
          </p>
        </div>

        {/* Search Form */}
        <div className="max-w-2xl mx-auto mb-8">
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500" />
              <Input
                type="text"
                placeholder="Hledejte agenty a funkce..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 text-lg border-gray-200 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 rounded-xl shadow-sm bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm dark:text-white"
              />
            </div>
            <Button 
              type="submit" 
              className="h-12 px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 dark:from-blue-500 dark:to-purple-500 dark:hover:from-blue-600 dark:hover:to-purple-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Hledat
            </Button>
          </form>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white dark:bg-gray-800 rounded-full shadow-lg mb-4">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600 dark:text-blue-400" />
            </div>
            <p className="text-gray-600 dark:text-gray-300 font-medium">Vyhledávání...</p>
          </div>
        )}

        {/* Results Summary */}
        {!loading && initialQuery && (
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-gray-100 dark:border-gray-700">
              <Search className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <p className="text-gray-700 dark:text-gray-200 font-medium">
                Nalezeno <span className="text-blue-600 dark:text-blue-400 font-bold">{totalResults}</span> výsledků pro "{initialQuery}"
              </p>
            </div>
          </div>
        )}

        {/* No Results */}
        {!loading && initialQuery && totalResults === 0 && (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Search className="h-12 w-12 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3">
                Žádné výsledky
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Pro "{initialQuery}" nebyly nalezeny žádné výsledky. Zkuste jiné klíčové slovo.
              </p>
            </div>
          </div>
        )}

        {/* Results */}
        {!loading && totalResults > 0 && (
          <div className="space-y-16">
            
            {/* Quick Functions */}
            {functions.length > 0 && (
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">
                      Rychlé funkce
                    </h2>
                    <p className="text-blue-600 font-medium">Nalezeno {functions.length} funkcí</p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {functions.map((func, index) => {
                    const functionImage = getFunctionImage(func);
                    
                    return (
                      <div
                        key={func.id || index}
                        className="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-500 hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden backdrop-blur-sm"
                        onClick={() => navigate(`/dashboard/rychle-funkce?funkce=${func.id}`)}
                      >
                        {/* Image Header */}
                        <div className="h-48 overflow-hidden relative">
                          <img 
                            src={functionImage} 
                            alt={func.title || 'Funkce'}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            onError={(e) => {
                              // Fallback if image fails to load
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80';
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                          <div className="absolute top-4 right-4">
                            <span className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-blue-600 dark:text-blue-400 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                              {func.badge || 'Funkce'}
                            </span>
                          </div>
                        </div>
                        
                        <div className="p-6">
                          <div className="flex items-start gap-4 mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                              <Zap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2 text-lg leading-tight">
                                {func.title || 'Název funkce'}
                              </h3>
                            </div>
                          </div>
                          
                          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                            {func.description ? 
                              (func.description.length > 120 ? 
                                func.description.substring(0, 120) + '...' : 
                                func.description
                              ) : 
                              'Popis funkce'
                            }
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium capitalize bg-gray-50 dark:bg-gray-700 px-3 py-1 rounded-full">
                              {func.category ? func.category.replace('-', ' ') : 'Kategorie'}
                            </span>
                            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 group-hover:gap-3 transition-all font-medium">
                              <span className="text-sm">Vyzkoušet</span>
                              <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center group-hover:bg-blue-600 dark:group-hover:bg-blue-500 group-hover:text-white transition-all">
                                <span className="text-xs">→</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* AI Agents */}
            {agents.length > 0 && (
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 dark:from-purple-400 dark:to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Bot className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                      AI Agenti
                    </h2>
                    <p className="text-purple-600 dark:text-purple-400 font-medium">Nalezeno {agents.length} agentů</p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {agents.map((agent, index) => {
                    const agentImage = getAgentImage(agent);
                    
                    return (
                      <div
                        key={agent.id || index}
                        className="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-500 hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden backdrop-blur-sm"
                        onClick={() => navigate(`/agenti/${agent.slug || agent.id}`)}
                      >
                        {/* Image Header */}
                        <div className="h-48 overflow-hidden relative bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950 dark:to-blue-950">
                          <img 
                            src={agentImage} 
                            alt={agent.name || 'Agent'}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            onError={(e) => {
                              // Fallback if image fails to load
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80';
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                          {agent.roi && (
                            <div className="absolute top-4 right-4">
                              <span className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-green-600 dark:text-green-400 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                                ROI: {agent.roi}%
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <div className="p-6">
                          <div className="flex items-start gap-4 mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900 dark:to-purple-800 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                              <Bot className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-bold text-gray-900 dark:text-gray-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors mb-2 text-lg leading-tight">
                                {agent.name || 'Agent'}
                              </h3>
                              <span className="inline-block text-xs font-medium px-3 py-1 bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 rounded-full border border-purple-200 dark:border-purple-800">
                                {agent.category || 'Kategorie'}
                              </span>
                            </div>
                          </div>
                          
                          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                            {agent.description ? 
                              (agent.description.length > 120 ? 
                                agent.description.substring(0, 120) + '...' : 
                                agent.description
                              ) : 
                              'Popis agenta'
                            }
                          </p>
                          
                          <div className="flex items-center justify-between">
                            {agent.roi && (
                              <div className="text-xs bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 px-3 py-1 rounded-full font-medium border border-green-200 dark:border-green-800">
                                ROI: {agent.roi}%
                              </div>
                            )}
                            <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 group-hover:gap-3 transition-all font-medium ml-auto">
                              <span className="text-sm">Detail</span>
                              <div className="w-6 h-6 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center group-hover:bg-purple-600 dark:group-hover:bg-purple-500 group-hover:text-white transition-all">
                                <span className="text-xs">→</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            
          </div>
        )}

        {/* Default State */}
        {!loading && !initialQuery && (
          <div className="text-center py-16">
            <div className="max-w-lg mx-auto">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 via-purple-100 to-blue-100 dark:from-blue-900 dark:via-purple-900 dark:to-blue-900 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Search className="h-12 w-12 text-blue-500 dark:text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3">
                Začněte vyhledávat
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg leading-relaxed">
                Zadejte klíčové slovo pro vyhledání AI agentů a rychlých funkcí
              </p>
              <div className="flex gap-4 justify-center">
                <Button 
                  variant="outline"
                  onClick={() => navigate('/agenti')}
                  className="border-purple-200 dark:border-purple-700 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  <Bot className="h-5 w-5 mr-2" />
                  Všichni agenti
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => navigate('/dashboard/rychle-funkce')}
                  className="border-blue-200 dark:border-blue-700 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  <Zap className="h-5 w-5 mr-2" />
                  Rychlé funkce
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default SearchResults;