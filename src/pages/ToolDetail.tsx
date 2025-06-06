import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ExternalLink, Users, CheckCircle, XCircle, Play, ChevronRight, Wrench, Star, Globe, FileText, Image, Video, Mic, Code, TrendingUp, Zap, Users as UsersIcon, Briefcase, Monitor, Edit, Languages, BookOpen, Box, Search, Palette, GraduationCap, UserCheck, Headphones, ShoppingCart, Megaphone, ArrowRight, Bot, Lightbulb, Building, Target, PlayCircle, BookOpenIcon, ExternalLinkIcon, Sparkles, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AITool, aiTools, findToolBySlug } from "@/data/aiTools";

// Simple authentication hook - you can replace this with your actual auth system
const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  useEffect(() => {
    // Check if user is logged in (you can replace this with your actual auth check)
    // For example, check localStorage, sessionStorage, or make an API call
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('user');
    setIsLoggedIn(!!(token && user));
  }, []);
  
  return { isLoggedIn };
};

const ToolDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [tool, setTool] = useState<AITool | null>(null);
  const [loading, setLoading] = useState(true);
  const [failedFavicon, setFailedFavicon] = useState(false);
  const { isLoggedIn } = useAuth();

  // Custom navigation function to scroll to tools section
  const navigateToTools = () => {
    navigate('/obsah#nastroje');
  };

  // Handle Agent Builder button click
  const handleAgentBuilderClick = () => {
    if (isLoggedIn) {
      // Redirect to Platforma page if logged in
      navigate('/platforma');
    } else {
      // Redirect to registration if not logged in
      navigate('/registrace');
    }
  };

  useEffect(() => {
    // Find tool by slug
    const foundTool = findToolBySlug(slug || "");
    setTool(foundTool || null);
    setLoading(false);
  }, [slug]);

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
  const InitialsIcon = ({ name, className = "w-12 h-12" }: { name: string; className?: string }) => (
    <div className={`${className} ${getInitialsColor(name)} rounded-2xl flex items-center justify-center text-white font-bold text-lg`}>
      {getInitials(name)}
    </div>
  );

  // Get category icon
  const getCategoryIcon = (category: string) => {
    const iconMap: { [key: string]: any } = {
      "E-commerce & E-shop": ShoppingCart,
      "Marketing & Reklama": Megaphone,
      "Freelanceři & Kreativci": Palette,
      "Vývojáři & Technici": Code,
      "Služby & Poradenství": UsersIcon,
      "Obsah & Media": Video,
      "Podnikání & Management": Briefcase,
      "Vzdělávání & Školení": GraduationCap,
      "Prodej & Sales": TrendingUp,
      "HR & Personalistika": UserCheck,
      "Zákazníci & Support": Headphones
    };
    const IconComponent = iconMap[category] || Wrench;
    return <IconComponent className="h-5 w-5" />;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Načítání...</p>
        </div>
      </div>
    );
  }

  if (!tool) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center">
            <div className="w-20 h-20 bg-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Wrench className="h-10 w-10 text-gray-400" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Nástroj nenalezen</h1>
            <p className="text-gray-600 mb-8">Požadovaný AI nástroj neexistuje nebo byl přesunut.</p>
            <Button onClick={navigateToTools} className="bg-blue-600 hover:bg-blue-700">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Zpět na nástroje
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <Button 
            variant="ghost" 
            onClick={navigateToTools}
            className="text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Zpět na AI nástroje
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            {/* Tool Icon */}
            <div className="flex-shrink-0">
              {tool.favicon && !failedFavicon ? (
                <img 
                  src={tool.favicon} 
                  alt={`${tool.name} favicon`}
                  className="w-20 h-20 object-contain rounded-2xl border border-gray-200 p-3 bg-white"
                  onError={() => setFailedFavicon(true)}
                />
              ) : (
                <InitialsIcon name={tool.name} className="w-20 h-20" />
              )}
            </div>

            {/* Tool Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold text-gray-900">{tool.name}</h1>
                    {tool.isPopular && (
                      <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white text-sm px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                        <Star className="h-3 w-3 fill-current" />
                        <span className="font-semibold">Oblíbené</span>
                      </div>
                    )}
                  </div>
                  <p className="text-xl text-gray-600 mb-4">{tool.description}</p>
                </div>
              </div>

              {/* Stats and Badges */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  <span className="text-gray-700 font-medium">{tool.userCount} uživatelů</span>
                </div>
                <Badge 
                  className={`text-sm font-medium ${tool.isPaid ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-green-50 text-green-700 border-green-200'}`}
                >
                  {tool.isPaid ? 'Placený' : 'Zdarma'}
                </Badge>
                <Badge className="bg-gray-50 text-gray-700 border-gray-200 flex items-center gap-1.5">
                  {getCategoryIcon(tool.category)}
                  {tool.category}
                </Badge>
                <Badge variant="outline" className="text-sm font-medium border-2">
                  {tool.useCase}
                </Badge>
              </div>

              {/* CTA Button */}
              <div className="flex gap-4">
                <Button 
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 px-8 py-3"
                >
                  <a href={tool.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-5 w-5 mr-2" />
                    Vyzkoušet {tool.name}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Ideal For Section */}
            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  Pro koho je nástroj ideální
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {tool.idealFor.map((target, index) => (
                    <Badge key={index} variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200 text-sm py-2 px-4">
                      {target}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 1. Related Agents Section - Always visible */}
            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                  <Bot className="h-5 w-5 text-purple-500" />
                  Používáno v těchto AI agentech
                </CardTitle>
                <CardDescription>
                  Připravené AI agenty využívající {tool.name} pro specifické úkoly
                </CardDescription>
              </CardHeader>
              <CardContent>
                {tool.relatedAgents && tool.relatedAgents.length > 0 ? (
                  <div className="grid md:grid-cols-3 gap-4">
                    {tool.relatedAgents.slice(0, 3).map((agent) => (
                      <Link key={agent.id} to={agent.url}>
                        <Card className="border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all cursor-pointer group h-full">
                          <CardContent className="p-4">
                            <div className="flex flex-col items-center text-center">
                              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                                {agent.imageUrl ? (
                                  <img 
                                    src={agent.imageUrl} 
                                    alt={agent.name}
                                    className="w-full h-full object-cover rounded-xl"
                                  />
                                ) : (
                                  <Bot className="h-8 w-8 text-white" />
                                )}
                              </div>
                              <h4 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors text-sm mb-2">
                                {agent.name}
                              </h4>
                              <p className="text-xs text-gray-600 leading-relaxed">
                                {agent.description}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Bot className="h-8 w-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500 text-sm mb-2">Zatím žádní agenti</p>
                    <p className="text-gray-400 text-xs">
                      Připravujeme AI agenty využívající {tool.name}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* 2. Related Tutorials Section - Always visible */}
            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                  <BookOpenIcon className="h-5 w-5 text-green-500" />
                  Ukázky v akci
                </CardTitle>
                <CardDescription>
                  Návody a tutoriály pro efektivní využití {tool.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {tool.relatedTutorials && tool.relatedTutorials.length > 0 ? (
                  <div className="space-y-4">
                    {tool.relatedTutorials.map((tutorial) => (
                      <Link key={tutorial.id} to={tutorial.url}>
                        <div className="flex items-start gap-4 p-4 rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all cursor-pointer group">
                          <div className="w-24 h-18 rounded-lg overflow-hidden flex-shrink-0">
                            <img 
                              src={tutorial.imageUrl || "https://images.unsplash.com/photo-1542744094-3a31f272c490?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"} 
                              alt={tutorial.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors text-base mb-2">
                                  {tutorial.title}
                                </h4>
                                <p className="text-sm text-gray-600 mb-3">
                                  {tutorial.description}
                                </p>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="text-xs">
                                    {tutorial.type === 'video' ? (
                                      <>
                                        <PlayCircle className="h-3 w-3 mr-1" />
                                        Video návod
                                      </>
                                    ) : (
                                      <>
                                        <FileText className="h-3 w-3 mr-1" />
                                        Článek
                                      </>
                                    )}
                                  </Badge>
                                </div>
                              </div>
                              <Button size="sm" variant="outline" className="text-green-600 border-green-300 hover:bg-green-50">
                                <ExternalLinkIcon className="h-4 w-4 mr-1" />
                                Zobrazit návod
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <BookOpenIcon className="h-8 w-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500 text-sm mb-2">Zatím žádné návody</p>
                    <p className="text-gray-400 text-xs">
                      Připravujeme tutoriály pro {tool.name}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* 3. Real Use Cases Section - Always visible */}
            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                  <Target className="h-5 w-5 text-orange-500" />
                  Reálné příklady použití
                </CardTitle>
                <CardDescription>
                  Jak firmy skutečně využívají {tool.name} ve svém byznysu
                </CardDescription>
              </CardHeader>
              <CardContent>
                {tool.realUseCases && tool.realUseCases.length > 0 ? (
                  <div className="space-y-6">
                    {tool.realUseCases.map((useCase, index) => (
                      <div key={index} className="border-l-4 border-orange-500 pl-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold text-gray-900 text-base">
                            {useCase.title}
                          </h4>
                          <Badge variant="outline" className="text-xs bg-orange-50 text-orange-700 border-orange-200">
                            {useCase.industry}
                          </Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">
                          {useCase.description}
                        </p>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-green-500" />
                            <span className="font-medium text-green-700">{useCase.impact}</span>
                          </div>
                          {useCase.company && (
                            <div className="flex items-center gap-2">
                              <Building className="h-4 w-4 text-gray-400" />
                              <span className="text-gray-600">{useCase.company}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Target className="h-8 w-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500 text-sm mb-2">Zatím žádné příklady</p>
                    <p className="text-gray-400 text-xs">
                      Sbíráme reálné případy použití {tool.name}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Description Section */}
            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-500" />
                  Detailní popis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed text-base">
                  {tool.detailedDescription || tool.description}
                </p>
              </CardContent>
            </Card>

            {/* Pros and Cons */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Pros */}
              <Card className="border-gray-200 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    Výhody
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {(tool.pros || []).map((pro, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600 text-sm">{pro}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Cons */}
              <Card className="border-gray-200 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
                    <XCircle className="h-5 w-5 text-red-500" />
                    Nevýhody
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {(tool.cons || []).map((con, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600 text-sm">{con}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Use Cases Section */}
            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-blue-500" />
                  Ukázky použití
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {(tool.useCases || []).map((useCase, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <ChevronRight className="h-4 w-4 text-blue-500 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{useCase}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* 4. Agent Builder CTA */}
            <Card className="border-gray-200 shadow-sm bg-gradient-to-br from-purple-50 to-blue-50">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  Agent Builder
                </CardTitle>
                <CardDescription>
                  Začni s tímto nástrojem
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-gray-600">
                    Postav si vlastního AI agenta využívajícího {tool.name} pro tvé specifické potřeby.
                  </p>
                  <Button 
                    onClick={handleAgentBuilderClick}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  >
                    <Bot className="h-4 w-4 mr-2" />
                    Postav si Agenta
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* 5. Enhanced Alternatives Section */}
            {((tool.alternatives && tool.alternatives.length > 0) || (tool.recommendedTools && tool.recommendedTools.length > 0)) && (
              <Card className="border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GitBranch className="h-5 w-5 text-blue-600" />
                    Podobné nástroje
                  </CardTitle>
                  <CardDescription>
                    Další AI nástroje, které by vás mohly zajímat
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Recommended tools with badges */}
                    {tool.recommendedTools && tool.recommendedTools.map((recTool) => {
                      const altTool = findToolBySlug(recTool.slug);
                      if (!altTool) return null;
                      
                      return (
                        <div key={altTool.id} className="space-y-3">
                          <Link to={`/nastroje/${altTool.slug}`}>
                            <div className="p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all cursor-pointer group">
                              <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                                  {altTool.favicon ? (
                                    <img 
                                      src={altTool.favicon} 
                                      alt={altTool.name}
                                      className="w-6 h-6 object-contain"
                                      onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'none';
                                        const parent = target.parentElement;
                                        if (parent) {
                                          parent.innerHTML = `<div class="w-6 h-6 ${getInitialsColor(altTool.name)} rounded flex items-center justify-center text-white font-bold text-xs">${getInitials(altTool.name)}</div>`;
                                        }
                                      }}
                                    />
                                  ) : (
                                    <InitialsIcon name={altTool.name} className="w-6 h-6" />
                                  )}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-start justify-between mb-2">
                                    <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm">
                                      {altTool.name}
                                    </h4>
                                    <Badge variant="outline" className="text-xs bg-gradient-to-r from-purple-50 to-blue-50 text-purple-700 border-purple-200">
                                      {recTool.badge}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-gray-600 mb-3">
                                    {altTool.description}
                                  </p>
                                  <div className="flex items-center gap-2">
                                    <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-700">
                                      {altTool.category}
                                    </Badge>
                                    <Badge 
                                      variant="outline" 
                                      className={`text-xs ${altTool.isPaid ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-green-50 text-green-700 border-green-200'}`}
                                    >
                                      {altTool.isPaid ? "Placené" : "Zdarma"}
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </Link>
                        </div>
                      );
                    })}
                    
                    {/* Regular alternatives if no recommended tools */}
                    {(!tool.recommendedTools || tool.recommendedTools.length === 0) && tool.alternatives && aiTools
                      .filter(t => tool.alternatives?.includes(t.slug))
                      .map((altTool) => (
                        <Link key={altTool.id} to={`/nastroje/${altTool.slug}`}>
                          <div className="p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all cursor-pointer group">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                                {altTool.favicon ? (
                                  <img 
                                    src={altTool.favicon} 
                                    alt={altTool.name}
                                    className="w-6 h-6 object-contain"
                                    onError={(e) => {
                                      const target = e.target as HTMLImageElement;
                                      target.style.display = 'none';
                                      const parent = target.parentElement;
                                      if (parent) {
                                        parent.innerHTML = `<div class="w-6 h-6 ${getInitialsColor(altTool.name)} rounded flex items-center justify-center text-white font-bold text-xs">${getInitials(altTool.name)}</div>`;
                                      }
                                    }}
                                  />
                                ) : (
                                  <InitialsIcon name={altTool.name} className="w-6 h-6" />
                                )}
                              </div>
                              <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm">
                                  {altTool.name}
                                </h4>
                                <p className="text-sm text-gray-600 mt-1">
                                  {altTool.description}
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                  <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-700">
                                    {altTool.category}
                                  </Badge>
                                  <Badge 
                                    variant="outline" 
                                    className={`text-xs ${altTool.isPaid ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-green-50 text-green-700 border-green-200'}`}
                                  >
                                    {altTool.isPaid ? "Placené" : "Zdarma"}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Link>
                      ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Back to Tools */}
            <Card className="border-gray-200 shadow-sm">
              <CardContent className="p-6">
                <Button 
                  variant="outline"
                  onClick={navigateToTools}
                  className="w-full border-gray-300 hover:bg-gray-50"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Všechny AI nástroje
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolDetail; 