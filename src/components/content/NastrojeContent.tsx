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
    <div className="space-y-6 py-6">
      <style>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <div className="mb-2">
        <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">Kompletní přehled nejlepších AI nástrojů pro všechny účely</p>
      </div>

      {/* Kompaktní filtrace a hledání */}
      <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
        {/* Top Search and Popular Row */}
        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
              <Input
                placeholder="Hledat nástroje..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-3 h-8 text-[12px] border-gray-300 dark:border-gray-700 rounded-md focus:border-gray-400 focus:ring-gray-400 bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-950 transition-all"
              />
            </div>
          </div>
          
          {/* Popular Toggle */}
          <div className="flex items-center">
            <Button
              variant={showOnlyPopular ? "default" : "outline"}
              size="sm"
              onClick={() => setShowOnlyPopular(!showOnlyPopular)}
              className={`flex items-center gap-1.5 rounded-md h-8 px-3 text-[12px] transition-all whitespace-nowrap ${
                showOnlyPopular 
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-950 hover:bg-gray-800 dark:hover:bg-gray-100' 
                  : 'border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <span className="text-xs">🚀</span>
              Oblíbené
            </Button>
          </div>
        </div>

        {/* Desktop Filters */}
        <div className="hidden lg:block space-y-2.5">
          {/* Category Filter Row */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <Filter className="h-3.5 w-3.5 text-gray-500" />
              <span className="text-[12px] text-gray-600 dark:text-gray-400 font-medium">Kategorie:</span>
            </div>
            <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1 flex-1">
              {categories.slice(0, 8).map(category => {
                const IconComponent = category.icon;
                return (
                  <Button
                    key={category.name}
                    variant={selectedCategory === category.name ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.name)}
                    className={`
                      flex items-center gap-1.5 text-[12px] rounded-md transition-all px-2.5 py-1.5 h-7 whitespace-nowrap flex-shrink-0
                      ${selectedCategory === category.name 
                        ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-950 font-medium shadow-sm' 
                        : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800'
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
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className="text-[12px] text-gray-600 dark:text-gray-400 font-medium">Účel:</span>
            </div>
            <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1 flex-1">
              {useCases.slice(0, 10).map(useCase => {
                const IconComponent = useCase.icon;
                return (
                  <Button
                    key={useCase.name}
                    variant={selectedUseCase === useCase.name ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedUseCase(useCase.name)}
                    className={`
                      flex items-center gap-1.5 text-[12px] rounded-md transition-all px-2.5 py-1.5 h-7 whitespace-nowrap flex-shrink-0
                      ${selectedUseCase === useCase.name 
                        ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-950 font-medium shadow-sm' 
                        : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800'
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Category Dropdown */}
            <div>
              <label className="block text-[12px] text-gray-600 dark:text-gray-400 font-medium mb-1.5">Kategorie</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full h-9 text-[13px] border-gray-300 dark:border-gray-700 rounded-md">
                  <SelectValue placeholder="Vyberte kategorii" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category.name} value={category.name}>
                      <div className="flex items-center gap-2">
                        <category.icon className="h-3.5 w-3.5" />
                        {category.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Use Case Dropdown */}
            <div>
              <label className="block text-[12px] text-gray-600 dark:text-gray-400 font-medium mb-1.5">Účel</label>
              <Select value={selectedUseCase} onValueChange={setSelectedUseCase}>
                <SelectTrigger className="w-full h-9 text-[13px] border-gray-300 dark:border-gray-700 rounded-md">
                  <SelectValue placeholder="Vyberte účel" />
                </SelectTrigger>
                <SelectContent>
                  {useCases.map(useCase => (
                    <SelectItem key={useCase.name} value={useCase.name}>
                      <div className="flex items-center gap-2">
                        <useCase.icon className="h-3.5 w-3.5" />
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
                className="mt-3 text-[12px] text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors h-7 px-2"
              >
                <Filter className="h-3.5 w-3.5 mr-1.5" />
                {isFiltersOpen ? 'Skrýt pokročilé filtry' : 'Zobrazit všechny filtry'}
                <ChevronDown className={`h-3.5 w-3.5 ml-1.5 transition-transform ${isFiltersOpen ? 'rotate-180' : ''}`} />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-3">
              <div className="space-y-3">
                <div>
                  <span className="text-[12px] text-gray-600 dark:text-gray-400 font-medium mb-2 block">Všechny kategorie:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {categories.map(category => {
                      const IconComponent = category.icon;
                      return (
                        <Button
                          key={category.name}
                          variant={selectedCategory === category.name ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedCategory(category.name)}
                          className={`
                            flex items-center gap-1.5 text-[11px] rounded-md transition-all px-2.5 py-1.5 h-7
                            ${selectedCategory === category.name 
                              ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-950 font-medium' 
                              : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-800'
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
                  <span className="text-[12px] text-gray-600 dark:text-gray-400 font-medium mb-2 block">Všechny účely:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {useCases.map(useCase => {
                      const IconComponent = useCase.icon;
                      return (
                        <Button
                          key={useCase.name}
                          variant={selectedUseCase === useCase.name ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedUseCase(useCase.name)}
                          className={`
                            flex items-center gap-1.5 text-[11px] rounded-md transition-all px-2.5 py-1.5 h-7
                            ${selectedUseCase === useCase.name 
                              ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-950 font-medium' 
                              : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-800'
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
          <div className="flex items-center gap-2 flex-wrap mt-3 pt-3 border-t border-gray-200 dark:border-gray-800">
            <span className="text-[12px] text-gray-600 dark:text-gray-400 font-medium">Aktivní filtry:</span>
            {selectedCategory !== "Vše" && (
              <Badge 
                variant="secondary" 
                className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-0 text-[11px] rounded"
              >
                {selectedCategory}
                <X 
                  className="h-3 w-3 cursor-pointer hover:text-gray-900 dark:hover:text-white" 
                  onClick={() => setSelectedCategory("Vše")}
                />
              </Badge>
            )}
            {selectedUseCase !== "Vše" && (
              <Badge 
                variant="secondary" 
                className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-0 text-[11px] rounded"
              >
                {selectedUseCase}
                <X 
                  className="h-3 w-3 cursor-pointer hover:text-gray-900 dark:hover:text-white" 
                  onClick={() => setSelectedUseCase("Vše")}
                />
              </Badge>
            )}
            {showOnlyPopular && (
              <Badge 
                variant="secondary" 
                className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-0 text-[11px] rounded"
              >
                🚀 Oblíbené
                <X 
                  className="h-3 w-3 cursor-pointer hover:text-gray-900 dark:hover:text-white" 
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
              className="text-[11px] text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white px-2 py-1 h-6"
            >
              Vymazat vše
            </Button>
          </div>
        )}
      </div>

      {/* AI Tools Grid */}
      {filteredTools.length === 0 ? (
        <div className="text-center py-10">
          <div className="w-11 h-11 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center mx-auto mb-2.5">
            <Wrench className="h-5 w-5 text-gray-400" />
          </div>
          <h3 className="text-[15px] font-medium text-gray-900 dark:text-white mb-1">Žádné nástroje nenalezeny</h3>
          <p className="text-[12px] text-gray-600 dark:text-gray-400">Zkuste upravit filtry nebo vyhledávací výraz</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTools.map((tool) => (
            <Link key={tool.id} to={`/nastroje/${tool.slug}`} className="group block h-full">
              <Card className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer h-full bg-white dark:bg-gray-900 flex flex-col">
                <CardHeader className="p-4 flex-1 flex flex-col">
                  {/* Tool Header with Favicon */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2.5 flex-1">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 bg-gray-100 dark:bg-gray-800 flex-shrink-0">
                        {tool.favicon && !failedFavicons.has(tool.id) ? (
                          <img 
                            src={tool.favicon} 
                            alt={`${tool.name} favicon`}
                            className="w-5 h-5 object-contain"
                            onError={() => handleFaviconError(tool.id)}
                          />
                        ) : (
                          <InitialsIcon name={tool.name} className="w-5 h-5" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <CardTitle className="text-[14px] font-medium leading-tight truncate">
                            {tool.name}
                          </CardTitle>
                          {tool.isPopular && (
                            <span className="text-[10px] flex-shrink-0">🚀</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <div className="flex items-center gap-0.5">
                            <Users className="h-3 w-3 text-gray-500" />
                            <span className="text-[10px] text-gray-600 dark:text-gray-400">{tool.userCount}</span>
                          </div>
                          <Badge 
                            variant="outline" 
                            className={`text-[9px] h-3.5 px-1.5 rounded ${tool.isPaid ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800' : 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800'}`}
                          >
                            {tool.isPaid ? 'Placený' : 'Zdarma'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Tool Description */}
                  <CardDescription className="text-gray-600 dark:text-gray-400 leading-relaxed mb-3 text-[12px] flex-1">
                    {tool.description}
                  </CardDescription>
                  
                  {/* Tool Tags */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Badge className="text-[10px] font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 flex items-center gap-1 px-2 py-0.5 h-4 rounded border-0">
                      {getCategoryIcon(tool.category)}
                      <span className="truncate max-w-[120px]">{tool.category}</span>
                    </Badge>
                    <Badge variant="outline" className="text-[10px] font-medium border border-gray-200 dark:border-gray-700 px-2 py-0.5 h-4 rounded truncate max-w-[100px]">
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
      <div className="text-center pt-5 border-t border-gray-200 dark:border-gray-800">
        <p className="text-[12px] text-gray-600 dark:text-gray-400">
          Zobrazeno <span className="font-medium text-gray-900 dark:text-white">{filteredTools.length}</span> z <span className="font-medium text-gray-900 dark:text-white">{aiTools.length}</span> nástrojů
        </p>
      </div>
    </div>
  );
};

export default NastrojeContent; 