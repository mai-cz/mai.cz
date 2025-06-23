import { useState } from "react";
import { Link } from "react-router-dom";
import { Wrench, Search, Filter, Users, ExternalLink, Globe, FileText, Image, Palette, Video, Mic, Code, Zap, Layers, Brain, ArrowRight, ChevronDown, X, ShoppingCart, Megaphone, TrendingUp, Briefcase, GraduationCap, UserCheck, Headphones, Monitor, Edit, Languages, BookOpen, Box } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AITool, aiTools } from "@/data/aiTools";

const NastrojeContent = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Vše");
  const [selectedUseCase, setSelectedUseCase] = useState<string>("Vše");
  const [showOnlyPopular, setShowOnlyPopular] = useState<boolean>(false);
  const [isFiltersOpen, setIsFiltersOpen] = useState<boolean>(false);
  const [failedFavicons, setFailedFavicons] = useState<Set<string>>(new Set());

  // Helper function to generate initials from tool name
  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map(word => word.charAt(0).toUpperCase())
      .slice(0, 2)
      .join('');
  };

  // Helper function to generate background color from tool name
  const getInitialsColor = (name: string): string => {
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500', 
      'bg-yellow-500', 'bg-indigo-500', 'bg-pink-500', 'bg-gray-500',
      'bg-cyan-500', 'bg-orange-500', 'bg-teal-500', 'bg-lime-500'
    ];
    const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hash % colors.length];
  };

  // Component for initials fallback icon
  const InitialsIcon = ({ name, className = "w-8 h-8" }: { name: string; className?: string }) => (
    <div className={`${className} ${getInitialsColor(name)} rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
      {getInitials(name)}
    </div>
  );

  // Handle favicon load error
  const handleFaviconError = (toolId: string) => {
    setFailedFavicons(prev => new Set([...prev, toolId]));
  };

  // Get unique categories and use cases for filtering with enhanced styling
  const categories = [
    { name: "Vše", icon: Globe, color: "bg-muted hover:bg-accent text-foreground border-border" },
    { name: "E-commerce & E-shop", icon: ShoppingCart, color: "bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200" },
    { name: "Marketing & Reklama", icon: Megaphone, color: "bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200" },
    { name: "Freelanceři & Kreativci", icon: Palette, color: "bg-pink-50 hover:bg-pink-100 text-pink-700 border-pink-200" },
    { name: "Vývojáři & Technici", icon: Code, color: "bg-green-50 hover:bg-green-100 text-green-700 border-green-200" },
    { name: "Služby & Poradenství", icon: Users, color: "bg-yellow-50 hover:bg-yellow-100 text-yellow-700 border-yellow-200" },
    { name: "Obsah & Media", icon: Video, color: "bg-red-50 hover:bg-red-100 text-red-700 border-red-200" },
    { name: "Podnikání & Management", icon: Briefcase, color: "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200" },
    { name: "Vzdělávání & Školení", icon: GraduationCap, color: "bg-cyan-50 hover:bg-cyan-100 text-cyan-700 border-cyan-200" },
    { name: "Prodej & Sales", icon: TrendingUp, color: "bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200" },
    { name: "HR & Personalistika", icon: UserCheck, color: "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200" },
    { name: "Zákazníci & Support", icon: Headphones, color: "bg-violet-50 hover:bg-violet-100 text-violet-700 border-violet-200" }
  ];

  const useCases = [
    { name: "Vše", icon: Globe, color: "bg-muted hover:bg-accent text-foreground border-border" },
    { name: "Text & Copywriting", icon: FileText, color: "bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200" },
    { name: "Obrázky & Design", icon: Image, color: "bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200" },
    { name: "Video & Animace", icon: Video, color: "bg-green-50 hover:bg-green-100 text-green-700 border-green-200" },
    { name: "Audio & Hlas", icon: Mic, color: "bg-yellow-50 hover:bg-yellow-100 text-yellow-700 border-yellow-200" },
    { name: "Kód & Vývoj", icon: Code, color: "bg-pink-50 hover:bg-pink-100 text-pink-700 border-pink-200" },
    { name: "Analýza & Data", icon: TrendingUp, color: "bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200" },
    { name: "Automatizace", icon: Zap, color: "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200" },
    { name: "Komunikace", icon: Users, color: "bg-cyan-50 hover:bg-cyan-100 text-cyan-700 border-cyan-200" },
    { name: "Produktivita", icon: Briefcase, color: "bg-red-50 hover:bg-red-100 text-red-700 border-red-200" },
    { name: "Prezentace", icon: Monitor, color: "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200" },
    { name: "Výzkum", icon: Search, color: "bg-violet-50 hover:bg-violet-100 text-violet-700 border-violet-200" },
    { name: "Editace", icon: Edit, color: "bg-teal-50 hover:bg-teal-100 text-teal-700 border-teal-200" },
    { name: "Překlad", icon: Languages, color: "bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200" },
    { name: "Učení", icon: BookOpen, color: "bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200" },
    { name: "3D & AR/VR", icon: Box, color: "bg-sky-50 hover:bg-sky-100 text-sky-700 border-sky-200" }
  ];

  // Filter AI tools
  const filteredTools = aiTools.filter(tool => {
    const matchesSearch = searchTerm === "" || 
      tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Vše" || tool.category === selectedCategory;
    const matchesUseCase = selectedUseCase === "Vše" || tool.useCase === selectedUseCase;
    const matchesPopular = !showOnlyPopular || tool.isPopular;
    
    return matchesSearch && matchesCategory && matchesUseCase && matchesPopular;
  });

  // Get category icon
  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find(cat => cat.name === category);
    return categoryData ? <categoryData.icon className="h-4 w-4" /> : <Wrench className="h-4 w-4" />;
  };

  // Get category color
  const getCategoryColor = (category: string) => {
    const categoryData = categories.find(cat => cat.name === category);
    return categoryData ? categoryData.color.replace('hover:bg-', 'bg-').replace(' text-', ' text-').replace(' border-', ' border-') : "bg-gray-50 text-gray-700 border-gray-200";
  };

  return (
    <div className="space-y-8">
      <style>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">AI Nástroje</h2>
          <p className="text-muted-foreground">Kompletní přehled nejlepších AI nástrojů pro všechny účely</p>
        </div>
      </div>

      {/* Kompaktní filtrace a hledání */}
      <div className="bg-card p-6 rounded-2xl border-border shadow-sm">
        {/* Top Search and Popular Row */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Hledat nástroje podle názvu nebo popisu..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 text-base border-border rounded-xl focus:border-blue-500 focus:ring-blue-500 bg-muted focus:bg-background transition-all shadow-sm"
              />
            </div>
          </div>
          
          {/* Popular Toggle */}
          <div className="flex items-center">
            <Button
              variant={showOnlyPopular ? "default" : "outline"}
              size="lg"
              onClick={() => setShowOnlyPopular(!showOnlyPopular)}
              className={`flex items-center gap-2 rounded-xl px-6 py-3 transition-all whitespace-nowrap ${
                showOnlyPopular 
                  ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white hover:from-orange-600 hover:to-red-700 shadow-lg' 
                  : 'border-2 border-border hover:border-orange-300 hover:bg-orange-50/80 dark:hover:bg-orange-950/20'
              }`}
            >
              <span className="text-lg">🚀</span>
              Oblíbené
            </Button>
          </div>
        </div>

        {/* Desktop Filters - Each filter type on separate row */}
        <div className="hidden lg:block space-y-4">
          {/* Category Filter Row */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 flex-shrink-0">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground font-semibold">Kategorie:</span>
            </div>
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 flex-1">
              {categories.slice(0, 8).map(category => {
                const IconComponent = category.icon;
                return (
                  <Button
                    key={category.name}
                    variant={selectedCategory === category.name ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.name)}
                    className={`
                      flex items-center gap-2 text-sm rounded-lg transition-all px-3 py-2 border-2 whitespace-nowrap flex-shrink-0
                      ${selectedCategory === category.name 
                        ? `${category.color.replace('hover:bg-', 'bg-').replace(' text-', ' text-').replace(' border-', ' border-')} border-transparent font-semibold shadow-md` 
                        : `${category.color} border-transparent hover:border-current`
                      }
                    `}
                  >
                    <IconComponent className="h-3 w-3" />
                    {category.name}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Use Case Filter Row */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-sm text-muted-foreground font-semibold">Účel:</span>
            </div>
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 flex-1">
              {useCases.slice(0, 10).map(useCase => {
                const IconComponent = useCase.icon;
                return (
                  <Button
                    key={useCase.name}
                    variant={selectedUseCase === useCase.name ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedUseCase(useCase.name)}
                    className={`
                      flex items-center gap-2 text-sm rounded-lg transition-all px-3 py-2 border-2 whitespace-nowrap flex-shrink-0
                      ${selectedUseCase === useCase.name 
                        ? `${useCase.color.replace('hover:bg-', 'bg-').replace(' text-', ' text-').replace(' border-', ' border-')} border-transparent font-semibold shadow-md` 
                        : `${useCase.color} border-transparent hover:border-current`
                      }
                    `}
                  >
                    <IconComponent className="h-3 w-3" />
                    {useCase.name}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Filters - Dropdowns */}
        <div className="lg:hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Category Dropdown */}
            <div>
              <label className="block text-sm text-muted-foreground font-semibold mb-2">Kategorie</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full border-border rounded-lg">
                  <SelectValue placeholder="Vyberte kategorii" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category.name} value={category.name}>
                      <div className="flex items-center gap-2">
                        <category.icon className="h-4 w-4" />
                        {category.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Use Case Dropdown */}
            <div>
              <label className="block text-sm text-muted-foreground font-semibold mb-2">Účel</label>
              <Select value={selectedUseCase} onValueChange={setSelectedUseCase}>
                <SelectTrigger className="w-full border-border rounded-lg">
                  <SelectValue placeholder="Vyberte účel" />
                </SelectTrigger>
                <SelectContent>
                  {useCases.map(useCase => (
                    <SelectItem key={useCase.name} value={useCase.name}>
                      <div className="flex items-center gap-2">
                        <useCase.icon className="h-4 w-4" />
                        {useCase.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Advanced Filters Collapsible */}
          <Collapsible open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
            <CollapsibleTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="mt-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Filter className="h-4 w-4 mr-2" />
                {isFiltersOpen ? 'Skrýt pokročilé filtry' : 'Zobrazit všechny filtry'}
                <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${isFiltersOpen ? 'rotate-180' : ''}`} />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-4">
              <div className="space-y-4">
                <div>
                  <span className="text-sm text-muted-foreground font-semibold mb-3 block">Všechny kategorie:</span>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(category => {
                      const IconComponent = category.icon;
                      return (
                        <Button
                          key={category.name}
                          variant={selectedCategory === category.name ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedCategory(category.name)}
                          className={`
                            flex items-center gap-2 text-xs rounded-lg transition-all px-3 py-2
                            ${selectedCategory === category.name 
                              ? `${category.color.replace('hover:bg-', 'bg-').replace(' text-', ' text-').replace(' border-', ' border-')} border-transparent font-semibold` 
                              : `${category.color} border-transparent`
                            }
                          `}
                        >
                          <IconComponent className="h-3 w-3" />
                          {category.name}
                        </Button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="text-sm text-muted-foreground font-semibold mb-3 block">Všechny účely:</span>
                  <div className="flex flex-wrap gap-2">
                    {useCases.map(useCase => {
                      const IconComponent = useCase.icon;
                      return (
                        <Button
                          key={useCase.name}
                          variant={selectedUseCase === useCase.name ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedUseCase(useCase.name)}
                          className={`
                            flex items-center gap-2 text-xs rounded-lg transition-all px-3 py-2
                            ${selectedUseCase === useCase.name 
                              ? `${useCase.color.replace('hover:bg-', 'bg-').replace(' text-', ' text-').replace(' border-', ' border-')} border-transparent font-semibold` 
                              : `${useCase.color} border-transparent`
                            }
                          `}
                        >
                          <IconComponent className="h-3 w-3" />
                          {useCase.name}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>

        {/* Active Filters Display */}
        {(selectedCategory !== "Vše" || selectedUseCase !== "Vše" || showOnlyPopular) && (
          <div className="flex items-center gap-2 flex-wrap mt-4 pt-4 border-t border-border">
            <span className="text-sm text-muted-foreground font-medium">Aktivní filtry:</span>
            {selectedCategory !== "Vše" && (
              <Badge 
                variant="secondary" 
                className="flex items-center gap-1 bg-blue-100 text-blue-800 border-blue-200"
              >
                {selectedCategory}
                <X 
                  className="h-3 w-3 cursor-pointer hover:text-blue-600" 
                  onClick={() => setSelectedCategory("Vše")}
                />
              </Badge>
            )}
            {selectedUseCase !== "Vše" && (
              <Badge 
                variant="secondary" 
                className="flex items-center gap-1 bg-green-100 text-green-800 border-green-200"
              >
                {selectedUseCase}
                <X 
                  className="h-3 w-3 cursor-pointer hover:text-green-600" 
                  onClick={() => setSelectedUseCase("Vše")}
                />
              </Badge>
            )}
            {showOnlyPopular && (
              <Badge 
                variant="secondary" 
                className="flex items-center gap-1 bg-orange-100 text-orange-800 border-orange-200"
              >
                🚀 Oblíbené
                <X 
                  className="h-3 w-3 cursor-pointer hover:text-orange-600" 
                  onClick={() => setShowOnlyPopular(false)}
                />
              </Badge>
            )}
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => {
                setSelectedCategory("Vše");
                setSelectedUseCase("Vše");
                setShowOnlyPopular(false);
              }}
              className="text-xs text-muted-foreground hover:text-foreground px-2 py-1 h-6"
            >
              Vymazat vše
            </Button>
          </div>
        )}
      </div>

      {/* Enhanced AI Tools Grid */}
      {filteredTools.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center mx-auto mb-4">
            <Wrench className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">Žádné nástroje nenalezeny</h3>
          <p className="text-muted-foreground">Zkuste upravit filtry nebo vyhledávací výraz</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTools.map((tool) => (
            <Link key={tool.id} to={`/nastroje/${tool.slug}`} className="group block h-full">
              <Card className="overflow-hidden rounded-2xl border-border shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer h-full group-hover:scale-105 hover:border-blue-300 bg-card flex flex-col">
                <CardHeader className="p-8 flex-1 flex flex-col">
                  {/* Tool Header with Favicon */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${getCategoryColor(tool.category)} relative overflow-hidden`}>
                        {tool.favicon && !failedFavicons.has(tool.id) ? (
                          <img 
                            src={tool.favicon} 
                            alt={`${tool.name} favicon`}
                            className="w-8 h-8 object-contain"
                            onError={() => handleFaviconError(tool.id)}
                          />
                        ) : (
                          <InitialsIcon name={tool.name} className="w-8 h-8" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-xl group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                            {tool.name}
                          </CardTitle>
                          {tool.isPopular && (
                            <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                              <span className="text-sm">🚀</span>
                              <span className="font-semibold">Oblíbené</span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4 text-blue-500" />
                            <span className="text-sm text-muted-foreground font-medium">{tool.userCount} uživatelů</span>
                          </div>
                          <Badge 
                            variant="outline" 
                            className={`text-xs font-medium ${tool.isPaid ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-green-50 text-green-700 border-green-200'}`}
                          >
                            {tool.isPaid ? 'Placený' : 'Zdarma'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Tool Description */}
                  <CardDescription className="text-muted-foreground leading-relaxed mb-6 text-base flex-1">
                    {tool.description}
                  </CardDescription>
                  
                  {/* Tool Tags */}
                  <div className="flex items-center gap-3 flex-wrap mb-6">
                    <Badge className={`text-sm font-medium ${getCategoryColor(tool.category)} flex items-center gap-1.5 px-3 py-1`}>
                      {getCategoryIcon(tool.category)}
                      {tool.category}
                    </Badge>
                    <Badge variant="outline" className="text-sm font-medium border-2 px-3 py-1">
                      {tool.useCase}
                    </Badge>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      )}
      
      {/* Results Summary */}
      <div className="text-center pt-8 border-t border-border">
        <p className="text-muted-foreground">
          Zobrazeno <span className="font-semibold">{filteredTools.length}</span> z <span className="font-semibold">{aiTools.length}</span> nástrojů
        </p>
        {filteredTools.length !== aiTools.length && (
          <p className="text-sm text-muted-foreground/80 mt-1">
            Použijte filtry výše pro zúžení výsledků
          </p>
        )}
      </div>
    </div>
  );
};

export default NastrojeContent; 