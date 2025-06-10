import { useState } from "react";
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
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface QuickFunctionsPageProps {
  openSlidePanel: (type: string, title: string, description: string, icon: React.ReactNode) => void;
}

interface QuickFunction {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: string;
  tier: 'top' | 'high' | 'medium';
  badge: string;
  stats: string;
  buttonText: string;
}

const QuickFunctionsPage = ({ openSlidePanel }: QuickFunctionsPageProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const functions: QuickFunction[] = [
    // TOP ROI - Communication & Email
    {
      id: 'email',
      title: 'Email odpověď',
      description: 'Profesionální odpověď na email za 10 sekund',
      icon: <Mail className="h-5 w-5 text-blue-500" />,
      category: 'communication',
      tier: 'top',
      badge: '⚡ Nejrychlejší',
      stats: 'Ušetřete 15 minut denně • Použito již 50k+ krát',
      buttonText: 'Vytvořit odpověď'
    },
    {
      id: 'linkedin-post',
      title: 'LinkedIn příspěvek',
      description: 'Profesionální příspěvek pro networking a byznys',
      icon: <Linkedin className="h-5 w-5 text-blue-700" />,
      category: 'social',
      tier: 'top',
      badge: '💼 Profesionální',
      stats: 'Zvyšuje engagement o 300% • Důvěryhodné pro podnikatele',
      buttonText: 'Vytvořit příspěvek'
    },
    {
      id: 'sms-message',
      title: 'SMS zpráva',
      description: 'Rychlá mobilní komunikace',
      icon: <MessageSquare className="h-5 w-5 text-green-500" />,
      category: 'communication',
      tier: 'top',
      badge: '📱 Mobilní',
      stats: 'Perfektní délka • 98% čtecích úspěšnost',
      buttonText: 'Napsat zprávu'
    },

    // HIGH ROI - AI Tools
    {
      id: 'ad-image-generator',
      title: 'Reklamní obrázky',
      description: 'AI generované reklamní vizuály s vysokou konverzí',
      icon: <Image className="h-5 w-5 text-blue-500" />,
      category: 'ai-tools',
      tier: 'top',
      badge: '🎨 AI Vizuál',
      stats: 'ROI +250% • Generuje za 30 sekund • Profesionální design',
      buttonText: 'Vytvořit vizuál'
    },
    {
      id: 'video-transcription',
      title: 'Video → Text',
      description: 'Automatický převod videa na text s časovými značkami',
      icon: <Video className="h-5 w-5 text-purple-600" />,
      category: 'ai-tools',
      tier: 'top',
      badge: '⚡ Transkripce',
      stats: 'Ušetří 5 hodin práce • 98% přesnost • Titulky zdarma',
      buttonText: 'Převést video'
    },
    {
      id: 'audio-transcription',
      title: 'Audio → Text',
      description: 'Převod zvukových nahrávek na přesný text',
      icon: <Mic className="h-5 w-5 text-red-500" />,
      category: 'ai-tools',
      tier: 'top',
      badge: '🎤 Voice AI',
      stats: 'Podcasty, meetingy, rozhovory • Rychlé & přesné',
      buttonText: 'Přepsat audio'
    },
    {
      id: 'language-translation',
      title: 'Překladač',
      description: 'Profesionální překlad do 50+ jazyků s kontextem',
      icon: <Languages className="h-5 w-5 text-green-600" />,
      category: 'ai-tools',
      tier: 'high',
      badge: '🌍 50+ jazyků',
      stats: 'Kontextové překlady • Zachovává význam',
      buttonText: 'Přeložit text'
    },
    {
      id: 'presentation-maker',
      title: 'Generátor prezentací',
      description: 'Profesionální slide deck s vizuály a strukturou',
      icon: <Presentation className="h-5 w-5 text-indigo-600" />,
      category: 'business',
      tier: 'high',
      badge: '📊 Prezentace',
      stats: 'Kompletní slides • Presenter notes • Vizuální návrhy',
      buttonText: 'Vytvořit prezentaci'
    },
    {
      id: 'logo-generator',
      title: 'Logo designer',
      description: 'AI logo design s různými styly a variantami',
      icon: <Palette className="h-5 w-5 text-pink-600" />,
      category: 'ai-tools',
      tier: 'high',
      badge: '🎨 Brand Design',
      stats: 'Profesionální loga • Různé styly • Okamžité výsledky',
      buttonText: 'Vytvořit logo'
    },

    // SOCIAL MEDIA
    {
      id: 'instagram',
      title: 'Instagram obsah',
      description: 'Trendy Instagram obsah s populárními hashtags',
      icon: <Instagram className="h-5 w-5 text-pink-500" />,
      category: 'social',
      tier: 'high',
      badge: '📸 Virální',
      stats: '2x více lajků • Trendy hashtags zahrnuty',
      buttonText: 'Vytvořit obsah'
    },
    {
      id: 'facebook',
      title: 'Facebook příspěvek',
      description: 'Poutavý Facebook obsah pro širší publikum',
      icon: <Facebook className="h-5 w-5 text-blue-600" />,
      category: 'social',
      tier: 'medium',
      badge: '👥 Komunita',
      stats: 'Optimalizováno pro Facebook algoritmus',
      buttonText: 'Vytvořit příspěvek'
    },
    {
      id: 'twitter',
      title: 'Twitter/X post',
      description: 'Výstižný tweet nebo Twitter thread',
      icon: <Twitter className="h-5 w-5 text-blue-400" />,
      category: 'social',
      tier: 'medium',
      badge: '🐦 Mikroobsah',
      stats: 'Ideální délka • Engagement optimalizace',
      buttonText: 'Napsat tweet'
    },
    {
      id: 'youtube',
      title: 'YouTube scénář',
      description: 'Kompletní scénář pro YouTube video',
      icon: <Youtube className="h-5 w-5 text-red-500" />,
      category: 'social',
      tier: 'medium',
      badge: '🎬 Video',
      stats: 'Strukturovaný obsah • SEO optimalizace',
      buttonText: 'Vytvořit scénář'
    },
    {
      id: 'tiktok',
      title: 'TikTok nápad',
      description: 'Virální TikTok koncept a scénář',
      icon: <div className="w-5 h-5 bg-black rounded flex items-center justify-center text-white text-xs font-bold">T</div>,
      category: 'social',
      tier: 'medium',
      badge: '🚀 Viral',
      stats: 'Trendy koncepty • Gen Z appeal',
      buttonText: 'Vytvořit nápad'
    },

    // BUSINESS & MARKETING
    {
      id: 'product',
      title: 'Popis produktu',
      description: 'Přesvědčivý popis produktu pro e-shop',
      icon: <ShoppingBag className="h-5 w-5 text-green-600" />,
      category: 'business',
      tier: 'high',
      badge: '💰 Prodejní',
      stats: 'Zvyšuje konverze o 45% • Testováno na tisících produktů',
      buttonText: 'Napsat popis'
    },
    {
      id: 'newsletter',
      title: 'Newsletter',
      description: 'Poutavý newsletter pro odběratele',
      icon: <Newspaper className="h-5 w-5 text-purple-500" />,
      category: 'communication',
      tier: 'high',
      badge: '📧 Retention',
      stats: 'Vyšší open rate • Engagement boost',
      buttonText: 'Vytvořit newsletter'
    },
    {
      id: 'ads',
      title: 'Reklamní kampaň',
      description: 'Efektivní reklama pro Google/Facebook',
      icon: <Megaphone className="h-5 w-5 text-orange-500" />,
      category: 'business',
      tier: 'medium',
      badge: '📢 PPC',
      stats: 'Optimalizováno pro konverze • A/B test varianty',
      buttonText: 'Vytvořit reklamu'
    },
    {
      id: 'blog',
      title: 'Blog článek',
      description: 'SEO optimalizovaný článek pro web',
      icon: <FileText className="h-5 w-5 text-gray-600" />,
      category: 'content',
      tier: 'medium',
      badge: '📝 SEO',
      stats: 'Struktura pro Google • Meta tagy',
      buttonText: 'Napsat článek'
    },
    {
      id: 'content-ideas',
      title: 'Nápady na obsah',
      description: 'Kreativní nápady pro content marketing',
      icon: <Brain className="h-5 w-5 text-purple-500" />,
      category: 'content',
      tier: 'medium',
      badge: '💡 Kreativita',
      stats: 'Měsíc nápadů • Různé formáty',
      buttonText: 'Generovat nápady'
    }
  ];

  const categories = [
    { id: 'all', name: 'Vše', icon: '🎯' },
    { id: 'ai-tools', name: 'AI Nástroje', icon: '🤖' },
    { id: 'communication', name: 'Komunikace', icon: '💬' },
    { id: 'social', name: 'Sociální sítě', icon: '📱' },
    { id: 'business', name: 'Business', icon: '💼' },
    { id: 'content', name: 'Content', icon: '📝' }
  ];

  const filteredFunctions = selectedCategory === 'all' 
    ? functions 
    : functions.filter(func => func.category === selectedCategory);

  const getTierBorderColor = (tier: string) => {
    switch (tier) {
      case 'top': return 'border-l-green-500';
      case 'high': return 'border-l-blue-500';
      case 'medium': return 'border-l-orange-500';
      default: return 'border-l-gray-300';
    }
  };

  const getTierBadgeColor = (tier: string) => {
    switch (tier) {
      case 'top': return 'bg-green-100 text-green-700';
      case 'high': return 'bg-blue-100 text-blue-700';
      case 'medium': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Rychlé AI Funkce</h2>
        
        {/* Compact process steps */}
        <div className="flex items-center gap-6 text-sm mb-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-blue-600">1</span>
            </div>
            <span className="text-gray-700 font-medium">Vyberte</span>
          </div>
          <ArrowRight className="w-3 h-3 text-gray-400" />
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-purple-600">2</span>
            </div>
            <span className="text-gray-700 font-medium">Vyplňte</span>
          </div>
          <ArrowRight className="w-3 h-3 text-gray-400" />
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-green-600">3</span>
            </div>
            <span className="text-gray-700 font-medium">Stáhněte</span>
          </div>
          <div className="ml-2 text-gray-500">→ Hotové za 30 sekund</div>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Filtrovat podle kategorie:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Functions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFunctions.map((func) => (
          <Card 
            key={func.id}
            className={`hover:shadow-lg transition-all duration-200 cursor-pointer border-l-4 ${getTierBorderColor(func.tier)} hover:scale-[1.02]`}
            onClick={() => openSlidePanel(func.id, func.title, func.description, func.icon)}
          >
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                {func.icon}
                {func.title}
                <Badge className={`text-xs ${getTierBadgeColor(func.tier)} ml-auto`}>
                  {func.badge}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                {func.stats}
              </p>
              <Button className="w-full" variant="outline" size="sm">
                {func.buttonText}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredFunctions.length === 0 && (
        <div className="text-center py-12">
          <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Žádné funkce nenalezeny</h3>
          <p className="text-gray-500">Zkuste vybrat jinou kategorii nebo resetovat filtr.</p>
        </div>
      )}
    </div>
  );
};

export default QuickFunctionsPage; 