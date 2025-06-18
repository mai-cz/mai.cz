import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Mail,
  Linkedin,
  MessageSquare,
  Instagram,
  ShoppingBag,
  Newspaper,
  Facebook,
  Twitter,
  Megaphone,
  FileText,
  Youtube,
  Brain,
  Image,
  Video,
  Mic,
  Languages,
  Presentation,
  Palette,
  Filter,
  Search,
  ArrowRight,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";


interface QuickFunctionsPageProps {
  openSlidePanel: (type: string, title: string, description: string, icon: React.ReactNode, preFilledData?: any) => void;
  userOnboardingData?: {
    use_cases: string[];
    problems_expectations: string;
    company_info: any;
    phone_number: string;
  } | null;
}

interface QuickFunction {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: string;
  tier: 'top' | 'high' | 'medium';
  badge: string;
  useCaseRelevance: string[];
}

const QuickFunctionsPage = ({ openSlidePanel, userOnboardingData }: QuickFunctionsPageProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAllFunctions, setShowAllFunctions] = useState<boolean>(false);
  const [searchParams, setSearchParams] = useSearchParams();

  // Check for edit mode and pre-fill data from URL parameters
  useEffect(() => {
    const editMode = searchParams.get('editMode');
    const type = searchParams.get('type');
    const inputDataParam = searchParams.get('inputData');

    if (editMode === 'true' && type && inputDataParam) {
      try {
        const inputData = JSON.parse(decodeURIComponent(inputDataParam));
        
        // Find the function by type
        const targetFunction = functions.find(func => func.id === type);
        if (targetFunction) {
          // Open the slide panel with pre-filled data
          openSlidePanel(
            targetFunction.id, 
            targetFunction.title, 
            targetFunction.description, 
            targetFunction.icon,
            inputData
          );
          
          // Clear the URL parameters after opening the panel
          setSearchParams({});
        }
      } catch (error) {
        console.error('Error parsing input data from URL:', error);
        // Clear invalid parameters
        setSearchParams({});
      }
    }
  }, [searchParams, setSearchParams, openSlidePanel]);


  const functions: QuickFunction[] = [
    // TOP ROI - Most Used
    {
      id: 'email',
      title: 'Email odpověď',
      description: 'Nemáte čas odpovídat na emaily? Napíšeme za vás.',
      icon: <Mail className="h-4 w-4" />,
      category: 'communication',
      tier: 'top',
      badge: '⚡ Nejrychlejší',
      useCaseRelevance: ['customer-service', 'marketing', 'automation']
    },
    {
      id: 'linkedin-post',
      title: 'LinkedIn příspěvek',
      description: 'Chcete vybudovat personal brand? Vytvoříme příspěvek.',
      icon: <Linkedin className="h-4 w-4" />,
      category: 'social',
      tier: 'top',
      badge: '💼 Byznys',
      useCaseRelevance: ['marketing', 'content']
    },
    {
      id: 'ad-image-generator',
      title: 'AI Reklamní obrázky',
      description: 'Potřebujete vizuály k reklamě? Vygenerujeme je.',
      icon: <Image className="h-4 w-4" />,
      category: 'ai-tools',
      tier: 'top',
      badge: '🎨 AI Design',
      useCaseRelevance: ['marketing', 'content']
    },
    {
      id: 'video-transcription',
      title: 'Video → Text',
      description: 'Máte hodiny videa k přepsání? Uděláme to za vás.',
      icon: <Video className="h-4 w-4" />,
      category: 'ai-tools',
      tier: 'top',
      badge: '🎬 Transkripce',
      useCaseRelevance: ['content', 'data-analysis', 'automation']
    },
    {
      id: 'product',
      title: 'Popis produktu',
      description: 'Nevíte jak popsat produkt v e-shopu? My ano.',
      icon: <ShoppingBag className="h-4 w-4" />,
      category: 'business',
      tier: 'top',
      badge: '💰 Prodej',
      useCaseRelevance: ['marketing', 'content']
    },
    {
      id: 'sms-message',
      title: 'SMS zpráva',
      description: 'Posíláte SMS zákazníkům? Napíšeme je za vás.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'communication',
      tier: 'top',
      badge: '📱 Mobile',
      useCaseRelevance: ['customer-service', 'marketing']
    },

    // HIGH VALUE
    {
      id: 'audio-transcription',
      title: 'Audio → Text',
      description: 'Máte nahrávky meetingů k přepsání? Hotovo.',
      icon: <Mic className="h-4 w-4" />,
      category: 'ai-tools',
      tier: 'high',
      badge: '🎤 Voice',
      useCaseRelevance: ['content', 'data-analysis', 'automation']
    },
    {
      id: 'instagram',
      title: 'Instagram obsah',
      description: 'Chcete více followers? Vytvoříme virální obsah.',
      icon: <Instagram className="h-4 w-4" />,
      category: 'social',
      tier: 'high',
      badge: '📸 Viral',
      useCaseRelevance: ['marketing', 'content']
    },
    {
      id: 'newsletter',
      title: 'Newsletter',
      description: 'Posíláte newsletter klientům? Napíšeme jej za vás.',
      icon: <Newspaper className="h-4 w-4" />,
      category: 'communication',
      tier: 'high',
      badge: '📧 Email',
      useCaseRelevance: ['marketing', 'customer-service']
    },
    {
      id: 'language-translation',
      title: 'Překladač',
      description: 'Komunikujete s cizinci? Přeložíme to správně.',
      icon: <Languages className="h-4 w-4" />,
      category: 'ai-tools',
      tier: 'high',
      badge: '🌍 Global',
      useCaseRelevance: ['content', 'customer-service']
    },
    {
      id: 'presentation-maker',
      title: 'Prezentace',
      description: 'Máte prezentaci pro klienty? Sestavíme ji.',
      icon: <Presentation className="h-4 w-4" />,
      category: 'business',
      tier: 'high',
      badge: '📊 Slides',
      useCaseRelevance: ['content', 'marketing']
    },
    {
      id: 'logo-generator',
      title: 'Logo design',
      description: 'Potřebujete logo pro firmu? Navrhneme více variant.',
      icon: <Palette className="h-4 w-4" />,
      category: 'ai-tools',
      tier: 'high',
      badge: '🎨 Brand',
      useCaseRelevance: ['marketing', 'content']
    },

    // STANDARD TOOLS
    {
      id: 'facebook',
      title: 'Facebook post',
      description: 'Chcete oslovit širší publikum? Napíšeme příspěvek.',
      icon: <Facebook className="h-4 w-4" />,
      category: 'social',
      tier: 'medium',
      badge: '👥 Komunita',
      useCaseRelevance: ['marketing', 'content']
    },
    {
      id: 'twitter',
      title: 'Twitter/X post',
      description: 'Chcete sdílet rychlý nápad? Formulujeme tweet.',
      icon: <Twitter className="h-4 w-4" />,
      category: 'social',
      tier: 'medium',
      badge: '🐦 Micro',
      useCaseRelevance: ['marketing', 'content']
    },
    {
      id: 'youtube',
      title: 'YouTube scénář',
      description: 'Natáčíte video? Připravíme kompletní scénář.',
      icon: <Youtube className="h-4 w-4" />,
      category: 'social',
      tier: 'medium',
      badge: '🎬 Video',
      useCaseRelevance: ['content', 'marketing']
    },
    {
      id: 'blog',
      title: 'Blog článek',
      description: 'Chcete přilákat zákazníky na web? Napíšeme článek.',
      icon: <FileText className="h-4 w-4" />,
      category: 'content',
      tier: 'medium',
      badge: '📝 SEO',
      useCaseRelevance: ['content', 'marketing']
    },
    {
      id: 'ads',
      title: 'Reklamní kampaň',
      description: 'Chcete více prodejů z reklam? Vytvoříme kampaň.',
      icon: <Megaphone className="h-4 w-4" />,
      category: 'business',
      tier: 'medium',
      badge: '📢 PPC',
      useCaseRelevance: ['marketing']
    },
    {
      id: 'content-ideas',
      title: 'Nápady na obsah',
      description: 'Došly vám nápady na posty? Vygenerujeme jich 20.',
      icon: <Brain className="h-4 w-4" />,
      category: 'content',
      tier: 'medium',
      badge: '💡 Ideas',
      useCaseRelevance: ['content', 'marketing']
    }
  ];

  // Personalized sorting
  const getPersonalizedFunctions = () => {
    if (!userOnboardingData?.use_cases?.length) {
      return functions.sort((a, b) => {
        const tierOrder = { 'top': 0, 'high': 1, 'medium': 2 };
        return tierOrder[a.tier] - tierOrder[b.tier];
      });
    }

    const functionsWithScore = functions.map(func => {
      const relevanceScore = func.useCaseRelevance.filter(useCase => 
        userOnboardingData.use_cases.includes(useCase)
      ).length;
      return { ...func, relevanceScore };
    });

    return functionsWithScore.sort((a, b) => {
      if (a.relevanceScore !== b.relevanceScore) {
        return b.relevanceScore - a.relevanceScore;
      }
      const tierOrder = { 'top': 0, 'high': 1, 'medium': 2 };
      return tierOrder[a.tier] - tierOrder[b.tier];
    });
  };

  const categories = [
    { id: 'all', name: 'Vše' },
    { id: 'ai-tools', name: 'AI Nástroje' },
    { id: 'communication', name: 'Komunikace' },
    { id: 'social', name: 'Sociální sítě' },
    { id: 'business', name: 'Business' },
    { id: 'content', name: 'Content' }
  ];

  const personalizedFunctions = getPersonalizedFunctions();
  
  // Filter functions by category
  const filteredFunctions = selectedCategory === 'all' 
    ? personalizedFunctions 
    : personalizedFunctions.filter(func => func.category === selectedCategory);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'top': return 'text-green-600 bg-green-500/10 border-green-500/20';
      case 'high': return 'text-blue-600 bg-blue-500/10 border-blue-500/20';
      case 'medium': return 'text-orange-600 bg-orange-500/10 border-orange-500/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  // Get functions to display
  const topFunctions = filteredFunctions.slice(0, 6);
  const remainingFunctions = filteredFunctions.slice(6);
  
  // Functions to show in bottom section
  const functionsToShow = showAllFunctions 
    ? remainingFunctions 
    : remainingFunctions.slice(0, 8);

  const handleFunctionClick = (func: QuickFunction) => {
    openSlidePanel(func.id, func.title, func.description, func.icon);
  };

  return (
    <div className="space-y-6">
      {/* Simplified Header with Workflow */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">AI Funkce</h2>
        <p className="text-muted-foreground mb-3">
          Vyberte nástroj a vytvořte obsah za 30 sekund
        </p>
        
        {/* Compact workflow process */}
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="w-5 h-5 bg-blue-500/10 rounded-full flex items-center justify-center text-xs font-bold text-blue-600">1</span>
            Klikni
          </span>
          <ArrowRight className="w-3 h-3" />
          <span className="flex items-center gap-1">
            <span className="w-5 h-5 bg-purple-500/10 rounded-full flex items-center justify-center text-xs font-bold text-purple-600">2</span>
            Vyplň
          </span>
          <ArrowRight className="w-3 h-3" />
          <span className="flex items-center gap-1">
            <span className="w-5 h-5 bg-green-500/10 rounded-full flex items-center justify-center text-xs font-bold text-green-600">3</span>
            Stáhni
          </span>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="flex items-center justify-center">
        <div className="flex gap-2 p-1 bg-muted rounded-lg">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                setShowAllFunctions(false); // Reset show all when changing category
              }}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                selectedCategory === category.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Top Functions */}
      <div>
        {userOnboardingData?.use_cases?.length > 0 && selectedCategory === 'all' && (
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-foreground">
              Doporučeno pro vás
            </h3>
            <Badge className="bg-purple-500/10 text-purple-700 text-xs">
              {userOnboardingData.use_cases.join(', ')}
            </Badge>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {topFunctions.map((func, index) => (
            <Card 
              key={func.id}
              onClick={() => handleFunctionClick(func)}
              className="group cursor-pointer hover:shadow-md transition-shadow duration-200 border hover:border-primary/30 bg-card"
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg ${getTierColor(func.tier)} flex items-center justify-center`}>
                    {func.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-card-foreground text-sm">{func.title}</h3>
                      {index < 3 && userOnboardingData?.use_cases?.length > 0 && selectedCategory === 'all' && (
                        <Badge className="bg-purple-500/10 text-purple-700 text-xs px-1.5 py-0.5">
                          Top {index + 1}
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{func.description}</p>
                    <Badge className="text-xs" variant="secondary">
                      {func.badge}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Additional Functions */}
      {remainingFunctions.length > 0 && (
        <div className="border-t pt-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-muted-foreground" />
            <h3 className="text-lg font-semibold text-foreground">
              {selectedCategory === 'all' ? 'Další funkce' : `Více ${categories.find(c => c.id === selectedCategory)?.name} funkcí`}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {functionsToShow.map((func) => (
              <Card 
                key={func.id}
                onClick={() => handleFunctionClick(func)}
                className="group cursor-pointer hover:shadow-sm transition-shadow duration-200 hover:border-border/80 bg-card border"
              >
                <CardContent className="p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-8 h-8 rounded-lg ${getTierColor(func.tier)} flex items-center justify-center`}>
                      {func.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-card-foreground text-sm truncate">{func.title}</h4>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{func.description}</p>
                  <Badge className="text-xs" variant="secondary">
                    {func.badge}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {!showAllFunctions && remainingFunctions.length > 8 && (
            <div className="text-center mt-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowAllFunctions(true)}
              >
                Zobrazit všechny funkce ({remainingFunctions.length - 8} dalších)
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
          
          {showAllFunctions && (
            <div className="text-center mt-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowAllFunctions(false)}
              >
                Zobrazit méně funkcí
              </Button>
            </div>
          )}
        </div>
      )}

      {/* No functions found */}
      {filteredFunctions.length === 0 && (
        <div className="text-center py-12">
          <Search className="h-12 w-12 text-muted-foreground/60 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">Žádné funkce nenalezeny</h3>
          <p className="text-muted-foreground">Zkuste vybrat jinou kategorii.</p>
        </div>
      )}
    </div>
  );
};

export default QuickFunctionsPage; 