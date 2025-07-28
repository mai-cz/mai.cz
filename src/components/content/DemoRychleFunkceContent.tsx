import { useState } from "react";
import { Zap, ArrowRight, Sparkles, Mail, Lock, Loader2, MessageSquare, Linkedin, ShoppingBag, Video, Mic, Image, Copy, Check, Edit3, Brain, Eye, Star, Car, Building2, Package, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router-dom";

// Professional loading animation component - demo verze
const DemoAILoadingAnimation: React.FC<{ type: string; currentStep: number }> = ({ type, currentStep }) => {
  const steps = [
    { icon: Brain, text: "Analyzuji váš požadavek...", color: "text-blue-500" },
    { icon: Sparkles, text: "Aplikuji AI algoritmy...", color: "text-purple-500" },
    { icon: MessageSquare, text: "Generuji obsah...", color: "text-green-500" },
    { icon: Edit3, text: "Optimalizuji výsledek...", color: "text-orange-500" },
    { icon: Eye, text: "Finalizuji a kontroluji...", color: "text-cyan-500" }
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-8 p-8">
      {/* Demo notice overlay */}
      <div className="absolute top-4 left-4 right-4 z-10">
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-amber-600" />
            <span className="text-sm font-medium text-amber-800">Demo režim</span>
          </div>
          <p className="text-xs text-amber-700 mt-1">
            Toto je ukázka procesu generování. Pro skutečné výsledky se registrujte.
          </p>
        </div>
      </div>

      {/* Main loading animation */}
      <div className="relative mt-16">
        <div className="w-24 h-24 border-4 border-gray-200 rounded-full"></div>
        <div className="absolute top-0 left-0 w-24 h-24 border-4 border-blue-500 rounded-full animate-spin border-t-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Zap className="w-8 h-8 text-blue-500 animate-pulse" />
        </div>
      </div>

      {/* Progress steps */}
      <div className="space-y-4 w-full max-w-sm">
        {steps.map((step, index) => {
          const IconComponent = step.icon;
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          
          return (
            <div 
              key={index}
              className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-500 ${
                isActive 
                  ? 'bg-blue-50 border border-blue-200 scale-105' 
                  : isCompleted 
                    ? 'bg-green-50 border border-green-200 opacity-60'
                    : 'bg-gray-50 border border-gray-200 opacity-40'
              }`}
            >
              <div className={`p-2 rounded-full ${
                isActive 
                  ? 'bg-blue-100' 
                  : isCompleted 
                    ? 'bg-green-100' 
                    : 'bg-gray-100'
              }`}>
                <IconComponent className={`w-4 h-4 ${
                  isActive 
                    ? step.color 
                    : isCompleted 
                      ? 'text-green-600' 
                      : 'text-gray-400'
                } ${isActive ? 'animate-pulse' : ''}`} />
              </div>
              <span className={`text-sm font-medium ${
                isActive 
                  ? 'text-blue-900' 
                  : isCompleted 
                    ? 'text-green-700' 
                    : 'text-gray-500'
              }`}>
                {step.text}
              </span>
              {isCompleted && (
                <Check className="w-4 h-4 text-green-600 ml-auto" />
              )}
            </div>
          );
        })}
      </div>

      {/* Type-specific message */}
      <div className="text-center space-y-2">
        <p className="text-lg font-semibold text-gray-800">
          {type === 'email' && 'Připravuji profesionální emailovou odpověď'}
          {type === 'linkedin-post' && 'Vytvářím poutavý LinkedIn příspěvek'}
          {type === 'product' && 'Sestavuji přesvědčivý popis produktu'}
          {type === 'video-transcription' && 'Přepisuji video na text'}
          {type === 'audio-transcription' && 'Přepisuji audio na text'}
          {type === 'ad-image-generator' && 'Generuji reklamní obrázky'}
          {!['email', 'linkedin-post', 'product', 'video-transcription', 'audio-transcription', 'ad-image-generator'].includes(type) && 'Generuji váš obsah pomocí AI'}
        </p>
        <p className="text-sm text-gray-600">
          Využíváme nejmodernější AI modely pro optimální výsledky
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-sm">
        <div className="bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-500 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          {Math.round(((currentStep + 1) / steps.length) * 100)}% dokončeno
        </p>
      </div>
    </div>
  );
};

// Demo QuickFunctionModal komponenta - věrná kopie skutečného modalu
const DemoQuickFunctionModal = ({ func, isOpen, onClose, onGenerate }: { 
  func: any; 
  isOpen: boolean; 
  onClose: () => void; 
  onGenerate: () => void;
}) => {
  const [formData, setFormData] = useState<{ [key: string]: string | boolean }>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [generatedContent, setGeneratedContent] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedContent);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy');
    }
  };

  const simulateLoadingSteps = () => {
    const steps = [0, 1, 2, 3, 4];
    const stepDuration = 800;
    
    steps.forEach((step, index) => {
      setTimeout(() => {
        setLoadingStep(step);
      }, index * stepDuration);
    });
  };

  const handleDemoGenerate = () => {
    setIsGenerating(true);
    setGeneratedContent('');
    setShowResult(false);
    setLoadingStep(0);

    // Start loading animation
    simulateLoadingSteps();

    // After animation completes, trigger registration
    setTimeout(() => {
      setIsGenerating(false);
      onGenerate();
    }, 4200);
  };

  const renderFormFields = () => {
    switch (func.id) {
      case 'email':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="original_email">Původní email *</Label>
              <Textarea
                id="original_email"
                placeholder="Vložte text emailu, na který chcete odpovědět..."
                value={formData.original_email as string || ''}
                onChange={(e) => handleInputChange('original_email', e.target.value)}
                rows={4}
              />
            </div>
            <div>
              <Label htmlFor="response_tone">Ton odpovědi</Label>
              <Select value={formData.response_tone as string || ''} onValueChange={(value) => handleInputChange('response_tone', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte ton" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Profesionální</SelectItem>
                  <SelectItem value="friendly">Přátelský</SelectItem>
                  <SelectItem value="formal">Formální</SelectItem>
                  <SelectItem value="brief">Stručný</SelectItem>
                  <SelectItem value="detailed">Detailní</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="key_points">Klíčové body k zmínění</Label>
              <Textarea
                id="key_points"
                placeholder="Např. termín dodávky, cena, další kroky..."
                value={formData.key_points as string || ''}
                onChange={(e) => handleInputChange('key_points', e.target.value)}
                rows={3}
              />
            </div>
          </div>
        );

      case 'linkedin-post':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="topic">Téma příspěvku *</Label>
              <Input
                id="topic"
                placeholder="Např. leadership, technologie, osobní brand..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="post_type">Typ příspěvku</Label>
              <Select value={formData.post_type as string || ''} onValueChange={(value) => handleInputChange('post_type', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="insight">Osobní náhled</SelectItem>
                  <SelectItem value="tip">Praktický tip</SelectItem>
                  <SelectItem value="story">Příběh/zkušenost</SelectItem>
                  <SelectItem value="question">Otázka pro engagement</SelectItem>
                  <SelectItem value="announcement">Oznámení</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target_audience">Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. podnikatelé, HR manažeři, developeři..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="include_hashtags"
                checked={formData.include_hashtags as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
              />
              <Label htmlFor="include_hashtags">Přidat relevantní hashtags</Label>
            </div>
          </div>
        );

      case 'product':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="product_name">Název produktu *</Label>
              <Input
                id="product_name"
                placeholder="Např. iPhone 15, Nike Air Max..."
                value={formData.product_name as string || ''}
                onChange={(e) => handleInputChange('product_name', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="product_features">Hlavní vlastnosti</Label>
              <Textarea
                id="product_features"
                placeholder="Např. vodotěsný, rychlá baterie, elegantní design..."
                value={formData.product_features as string || ''}
                onChange={(e) => handleInputChange('product_features', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="target_audience">Cílová skupina</Label>
              <Input
                id="target_audience"
                placeholder="Např. mladí profesionálové, sportovci, rodiny..."
                value={formData.target_audience as string || ''}
                onChange={(e) => handleInputChange('target_audience', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="price_range">Cenová kategorie</Label>
              <Select value={formData.price_range as string || ''} onValueChange={(value) => handleInputChange('price_range', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte kategorii" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="budget">Rozpočtová</SelectItem>
                  <SelectItem value="mid">Střední</SelectItem>
                  <SelectItem value="premium">Prémiová</SelectItem>
                  <SelectItem value="luxury">Luxusní</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="unique_selling_points">Unikátní přednosti</Label>
              <Textarea
                id="unique_selling_points"
                placeholder="Co dělá váš produkt výjimečný..."
                value={formData.unique_selling_points as string || ''}
                onChange={(e) => handleInputChange('unique_selling_points', e.target.value)}
              />
            </div>
          </div>
        );

      case 'video-transcription':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="video_url">URL videa *</Label>
              <Input
                id="video_url"
                placeholder="Např. YouTube, Vimeo URL..."
                value={formData.video_url as string || ''}
                onChange={(e) => handleInputChange('video_url', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="language">Jazyk videa</Label>
              <Select value={formData.language as string || ''} onValueChange={(value) => handleInputChange('language', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte jazyk" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cs">Čeština</SelectItem>
                  <SelectItem value="en">Angličtina</SelectItem>
                  <SelectItem value="sk">Slovenština</SelectItem>
                  <SelectItem value="de">Němčina</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="include_timestamps"
                checked={formData.include_timestamps as boolean || false}
                onCheckedChange={(checked) => handleInputChange('include_timestamps', checked)}
              />
              <Label htmlFor="include_timestamps">Zahrnout časové značky</Label>
            </div>
          </div>
        );

      case 'audio-transcription':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="audio_file">Audio soubor *</Label>
              <Input
                id="audio_file"
                type="file"
                accept="audio/*"
                onChange={(e) => handleInputChange('audio_file', e.target.files?.[0]?.name || '')}
              />
            </div>
            <div>
              <Label htmlFor="language">Jazyk nahrávky</Label>
              <Select value={formData.language as string || ''} onValueChange={(value) => handleInputChange('language', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte jazyk" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cs">Čeština</SelectItem>
                  <SelectItem value="en">Angličtina</SelectItem>
                  <SelectItem value="sk">Slovenština</SelectItem>
                  <SelectItem value="de">Němčina</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="speaker_detection"
                checked={formData.speaker_detection as boolean || false}
                onCheckedChange={(checked) => handleInputChange('speaker_detection', checked)}
              />
              <Label htmlFor="speaker_detection">Detekce mluvčích</Label>
            </div>
          </div>
        );

      case 'ad-image-generator':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="product_service">Produkt/Služba *</Label>
              <Input
                id="product_service"
                placeholder="Název produktu nebo služby..."
                value={formData.product_service as string || ''}
                onChange={(e) => handleInputChange('product_service', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="style">Styl obrázku</Label>
              <Select value={formData.style as string || ''} onValueChange={(value) => handleInputChange('style', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte styl" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="modern">Moderní</SelectItem>
                  <SelectItem value="minimal">Minimalistický</SelectItem>
                  <SelectItem value="bold">Výrazný</SelectItem>
                  <SelectItem value="elegant">Elegantní</SelectItem>
                  <SelectItem value="playful">Hravý</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="color_scheme">Barevné schéma</Label>
              <Select value={formData.color_scheme as string || ''} onValueChange={(value) => handleInputChange('color_scheme', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte barvy" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="blue">Modrá</SelectItem>
                  <SelectItem value="red">Červená</SelectItem>
                  <SelectItem value="green">Zelená</SelectItem>
                  <SelectItem value="purple">Fialová</SelectItem>
                  <SelectItem value="neutral">Neutrální</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="text_content">Text na obrázku</Label>
              <Textarea
                id="text_content"
                placeholder="Hlavní text nebo slogan..."
                value={formData.text_content as string || ''}
                onChange={(e) => handleInputChange('text_content', e.target.value)}
                rows={2}
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="topic">Téma *</Label>
              <Input
                id="topic"
                placeholder="Zadejte téma..."
                value={formData.topic as string || ''}
                onChange={(e) => handleInputChange('topic', e.target.value)}
              />
            </div>
          </div>
        );
    }
  };

  const hasRequiredFields = () => {
    switch (func.id) {
      case 'email':
        return formData.original_email;
      case 'linkedin-post':
        return formData.topic;
      case 'product':
        return formData.product_name;
      case 'video-transcription':
        return formData.video_url;
      case 'audio-transcription':
        return formData.audio_file;
      case 'ad-image-generator':
        return formData.product_service;
      default:
        return formData.topic;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {func.icon}
            {func.title}
            <Badge variant="secondary" className="ml-2 bg-amber-100 text-amber-800">
              Demo
            </Badge>
          </DialogTitle>
          <DialogDescription>
            {func.description}
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form Column */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Nastavení</h3>
            {renderFormFields()}
            
            <Button 
              onClick={handleDemoGenerate}
              disabled={isGenerating || !hasRequiredFields()}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Generuji obsah...
                </>
              ) : (
                'Vygenerovat obsah'
              )}
            </Button>
          </div>

          {/* Result Column */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Výsledek</h3>
              {showResult && generatedContent && (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyToClipboard}
                    className="flex items-center gap-2"
                  >
                    {isCopied ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    {isCopied ? 'Zkopírováno' : 'Kopírovat'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setShowResult(false);
                      setGeneratedContent('');
                      setFormData({});
                    }}
                    className="flex items-center gap-2"
                  >
                    <Edit3 className="h-4 w-4" />
                    Nový obsah
                  </Button>
                </div>
              )}
            </div>
            
            <Card className="min-h-[400px] relative">
              <CardContent className="p-4">
                {isGenerating ? (
                  <DemoAILoadingAnimation type={func.id} currentStep={loadingStep} />
                ) : showResult ? (
                  <div className="space-y-4">
                    {/* Success header */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                      <div className="flex items-center gap-2">
                        <Check className="h-5 w-5 text-green-600" />
                        <span className="font-medium text-green-800">Obsah úspěšně vygenerován!</span>
                      </div>
                      <p className="text-sm text-green-700 mt-1">
                        Váš {func.title.toLowerCase()} je připraven k použití
                      </p>
                    </div>
                    
                    {/* Generated content */}
                    <div className="bg-white border rounded-lg p-4 max-h-[300px] overflow-y-auto">
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {generatedContent}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    <div className="text-center space-y-3">
                      <Sparkles className="h-12 w-12 mx-auto text-gray-400" />
                      <p className="font-medium">Připraveno k generování</p>
                      <p className="text-sm">Vyplňte formulář a klikněte na "Vygenerovat obsah"</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const DemoRychleFunkceContent = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  
  const { user, signUpWithPassword, signInWithOAuth } = useAuth();
  const navigate = useNavigate();

  // Demo rychlé funkce - aktualizováno podle současného stavu platformy
  const demoFunctions = [
    // AI & Kreativní nástroje
    {
      id: 'email',
      title: 'Email odpověď',
      description: 'Profesionální odpovědi na emaily s personalizací a správným tonem.',
      icon: <Mail className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '⚡ Nejrychlejší',
      image: '/email-odpoved.png'
    },
    {
      id: 'video-transcription',
      title: 'Video → Text',
      description: 'Automatický přepis videí s časovými značkami a detekcí mluvčích.',
      icon: <Video className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '🎬 Transkripce',
      image: '/placeholder.svg'
    },
    {
      id: 'audio-transcription',
      title: 'Audio → Text',
      description: 'Přepis audio nahrávek, meetingů a hovorů do strukturovaného textu.',
      icon: <Mic className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '🎤 Voice',
      image: '/placeholder.svg'
    },

    // Eshopaři
    {
      id: 'analyza-produktu',
      title: 'Analýza produktu',
      description: 'AI rozpozná produkt z fotky a vytvoří kompletní popis včetně ceny.',
      icon: <ShoppingBag className="h-4 w-4" />,
      category: 'eshopaři',
      badge: '🛒 TOP funkce',
      image: '/analzya-produktu.png'
    },
    {
      id: 'audit-eshop',
      title: 'Audit E-shopu',
      description: 'Komplexní analýza e-shopu s doporučeními pro zlepšení konverzí.',
      icon: <ShoppingBag className="h-4 w-4" />,
      category: 'eshopaři',
      badge: '📊 Audit',
      image: '/audit-eshopu.png'
    },
    {
      id: 'ai-chatbot',
      title: 'AI Chatbot',
      description: 'Inteligentní chatbot pro zákaznickou podporu a prodej.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'eshopaři',
      badge: '🤖 AI Support',
      image: '/ai-chatbot.png'
    },

    // Auto/Moto
    {
      id: 'pricing-estimation',
      title: 'Cenové odhady',
      description: 'Přesné tržní odhady vozidel z fotografií včetně investičních doporučení.',
      icon: <Car className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '🚗 Expertní',
      image: '/cenove-odhady.png'
    },
    {
      id: 'vehicle-listing',
      title: 'Inzeráty vozidel',
      description: 'Profesionální inzeráty pro prodej aut s optimalizací pro vyhledávače.',
      icon: <Car className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '📝 Prodej',
      image: '/inzeraty-vozidel.png'
    },

    // Markeťáci
    {
      id: 'facebook-instagram',
      title: 'Facebook & Instagram',
      description: 'Poutavé posty pro sociální sítě s optimálními hashtags.',
      icon: <Linkedin className="h-4 w-4" />,
      category: 'markeťáci',
      badge: '📱 Social',
      image: '/facebook-instagram.png'
    },
    {
      id: 'google-ads',
      title: 'Google Ads',
      description: 'Efektivní reklamní texty pro Google Ads s vysokou mírou konverze.',
      icon: <Star className="h-4 w-4" />,
      category: 'markeťáci',
      badge: '🎯 Reklama',
      image: '/google-ads.png'
    },
    {
      id: 'email-marketing',
      title: 'Email kampaně',
      description: 'Profesionální email marketing s personalizací a A/B testováním.',
      icon: <Mail className="h-4 w-4" />,
      category: 'markeťáci',
      badge: '📧 Kampaně',
      image: '/email-marketing-kampan.png'
    },

    // Realiťáci
    {
      id: 'property-listing',
      title: 'Inzeráty nemovitostí',
      description: 'Atraktivní inzeráty nemovitostí s detailními popisy a výhodami.',
      icon: <Building2 className="h-4 w-4" />,
      category: 'realiťáci',
      badge: '🏠 Reality',
      image: '/inzeraty-nemovitosti.png'
    },

    // Bazaristi
    {
      id: 'bazos-ads',
      title: 'Bazoš & Sbazar inzeráty',
      description: 'Optimalizované inzeráty pro všechny hlavní bazary a tržiště.',
      icon: <Package className="h-4 w-4" />,
      category: 'bazaristi',
      badge: '📦 Bazar',
      image: '/bazar-bazos-sbazar.png'
    }
  ];

  const handleFunctionClick = (func: any) => {
    if (user) {
      // Pokud je uživatel přihlášen, jdi na rychlé funkce v platformě
      navigate('/dashboard/rychle-funkce');
    } else {
      // Pokud není přihlášen, jdi na dashboard (který zobrazí přihlášení)
      navigate('/dashboard');
    }
  };

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistering(true);
    
    try {
      await signUpWithPassword(email, password);
      setShowAuthModal(false);
      navigate('/dashboard/rychle-funkce');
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
      navigate('/dashboard/rychle-funkce');
    } catch (error) {
      console.error('Google auth error:', error);
    }
  };

  const handleRegisterClick = () => {
    if (user) {
      navigate('/dashboard/rychle-funkce');
    } else {
      setShowAuthModal(true);
      setShowRegistrationForm(false);
    }
  };

  return (
    <div className="py-16 bg-gradient-to-br from-background via-card to-background relative overflow-hidden rounded-2xl">
      {/* Dekorativní gradient v pozadí */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100/60 to-cyan-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-cyan-100/40 to-blue-100/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Elegant section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white shadow-sm mb-8 border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-medium text-foreground">Demo Rychlé Funkce</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-foreground">
            Vyzkoušejte AI nástroje
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Jednoduché AI funkce pro každodenní použití. Klikněte na libovolnou funkci a vyzkoušejte si ji zdarma.
          </p>

          {/* Demo notice */}
          <div className="flex items-center justify-center gap-2 bg-blue-50 px-4 py-2 rounded-full border border-blue-100 max-w-md mx-auto mb-12">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span className="text-sm text-blue-700">Rychlé funkce uvnitř platformy</span>
          </div>

          {/* Categories Overview */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center text-foreground mb-8">
              Organizované podle profesí
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-xl">
                <Sparkles className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                <div className="text-sm font-medium text-blue-700 dark:text-blue-400">AI & Kreativní</div>
                <div className="text-xs text-blue-600 dark:text-blue-500">3 funkce</div>
              </div>
              <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl">
                <ShoppingBag className="h-8 w-8 mx-auto mb-2 text-emerald-600" />
                <div className="text-sm font-medium text-emerald-700 dark:text-emerald-400">Eshopaři</div>
                <div className="text-xs text-emerald-600 dark:text-emerald-500">3 funkce</div>
              </div>
              <div className="text-center p-4 bg-orange-50 dark:bg-orange-950/30 rounded-xl">
                <Car className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                <div className="text-sm font-medium text-orange-700 dark:text-orange-400">Auto/Moto</div>
                <div className="text-xs text-orange-600 dark:text-orange-500">2 funkce</div>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/30 rounded-xl">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                <div className="text-sm font-medium text-purple-700 dark:text-purple-400">Markeťáci</div>
                <div className="text-xs text-purple-600 dark:text-purple-500">3 funkce</div>
              </div>
              <div className="text-center p-4 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl">
                <Building2 className="h-8 w-8 mx-auto mb-2 text-indigo-600" />
                <div className="text-sm font-medium text-indigo-700 dark:text-indigo-400">Realiťáci</div>
                <div className="text-xs text-indigo-600 dark:text-indigo-500">1 funkce</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-950/30 rounded-xl">
                <Package className="h-8 w-8 mx-auto mb-2 text-yellow-600" />
                <div className="text-sm font-medium text-yellow-700 dark:text-yellow-400">Bazaristi</div>
                <div className="text-xs text-yellow-600 dark:text-yellow-500">1 funkce</div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Quick Functions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {demoFunctions.map((func) => (
            <Card key={func.id} className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-border hover:border-blue-300 overflow-hidden">
              <CardContent className="p-0" onClick={() => handleFunctionClick(func)}>
                {/* Image Header */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={func.image || '/placeholder.svg'} 
                    alt={func.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/placeholder.svg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs">
                      {func.badge}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white shadow-lg">
                      {func.icon}
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-foreground group-hover:text-blue-600 transition-colors duration-300">
                        {func.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {func.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs capitalize">
                      {func.category.replace('-', ' ')}
                    </Badge>
                    <div className="text-blue-600 text-sm font-medium group-hover:underline">
                      Vyzkoušet →
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-100">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Chcete plný přístup?
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Zaregistrujte se a získejte neomezený přístup ke všem rychlým funkcím s pokročilými možnostmi.
              </p>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={handleRegisterClick}
              >
                {user ? "Přejít na rychlé funkce" : "Registrovat se zdarma"}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Auth Modal */}
      <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
        <DialogContent className="sm:max-w-md border-0 bg-transparent p-0">
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <DialogHeader className="text-center mb-6">
              <DialogTitle className="text-2xl font-bold text-gray-900">
                Začněte zdarma
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Vytvořte si účet a vyzkoušejte rychlé funkce bez závazků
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
    </div>
  );
};

export default DemoRychleFunkceContent; 