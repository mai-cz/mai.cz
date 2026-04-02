import { useState, useEffect } from "react";
import { ArrowRight, Sparkles, Mail, MessageSquare, Linkedin, ShoppingBag, Video, Mic, Image as ImageIcon, Edit3, Eye, Star, Car, Building2, Package, TrendingUp, FileText, Clock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router-dom";

const DemoRychleFunkceContent = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Stav pro paginaci a filtrování
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const itemsPerPage = 12;

  // Reset stránky při změně kategorie
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory]);

  // Kompletní seznam všech funkcí z platformy (68 funkcí)
  const demoFunctions = [
    // AI & Kreativní nástroje (14 funkcí)
    {
      id: 'email',
      title: 'Email odpověď',
      description: 'Nemáte čas odpovídat na emaily? Napíšeme za vás.',
      icon: <Mail className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '🚀 TOP ROI',
      image: '/email-odpoved.png'
    },
    {
      id: 'linkedin-post',
      title: 'LinkedIn post',
      description: 'Profesionální příspěvky pro LinkedIn s optimalizací pro engagement.',
      icon: <Linkedin className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'product',
      title: 'Popis produktu',
      description: 'Prodejní popisy produktů optimalizované pro konverze.',
      icon: <ShoppingBag className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'sms-message',
      title: 'SMS zpráva',
      description: 'Efektivní SMS kampaně s vysokou otevírací mírou.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'video-transcription',
      title: 'Video přepis',
      description: 'Automatický přepis videí s časovými značkami a detekcí mluvčích.',
      icon: <Video className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'facebook',
      title: 'Facebook post',
      description: 'Kreativní a engaging příspěvky pro Facebook stránky.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '⚡ Vysoký ROI',
      image: '/facebook-instagram.png'
    },
    {
      id: 'instagram',
      title: 'Instagram post',
      description: 'Vizuálně atraktivní posty pro Instagram s hashtegy.',
      icon: <ImageIcon className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '⚡ Vysoký ROI',
      image: '/facebook-instagram.png'
    },
    {
      id: 'newsletter',
      title: 'Newsletter',
      description: 'Vytvoř newsletter, který si lidé skutečně přečtou.',
      icon: <Mail className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '⚡ Vysoký ROI',
      image: '/email-newsletter.png'
    },
    {
      id: 'blog',
      title: 'Blog článek',
      description: 'SEO optimalizované blog články pro váš web.',
      icon: <FileText className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },
    {
      id: 'ads',
      title: 'Reklamy',
      description: 'Poutavé reklamní texty pro všechny platformy.',
      icon: <Zap className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '⚡ Vysoký ROI',
      image: '/google-ads.png'
    },
    {
      id: 'logo-generator',
      title: 'Logo Generátor',
      description: 'Vytvoří návrh loga podle vašich požadavků a stylu značky.',
      icon: <Edit3 className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },
    {
      id: 'language-translation',
      title: 'Překladač',
      description: 'Překlad textů do různých jazyků s kontextem.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },
    {
      id: 'audio-transcription',
      title: 'Audio Přepis',
      description: 'Převede mluvenou řeč z audio souborů na text s možností formátování.',
      icon: <Mic className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },
    {
      id: 'presentation-maker',
      title: 'Prezentace',
      description: 'Profesionální prezentace připravené za pár minut.',
      icon: <FileText className="h-4 w-4" />,
      category: 'ai-tools',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },

    // Eshopaři (9 funkcí)
    {
      id: 'audit-eshop',
      title: 'Audit E-shopu',
      description: 'Komplexní analýza e-shopu s doporučeními pro zlepšení konverzí.',
      icon: <ShoppingBag className="h-4 w-4" />,
      category: 'eshopaři',
      badge: '🚀 TOP ROI',
      image: '/audit-eshopu.png'
    },
    {
      id: 'analyza-produktu',
      title: 'Analýza produktu',
      description: 'AI rozpozná produkt z fotky a vytvoří kompletní popis včetně ceny.',
      icon: <ShoppingBag className="h-4 w-4" />,
      category: 'eshopaři',
      badge: '🚀 TOP ROI',
      image: '/analzya-produktu.png'
    },
    {
      id: 'faq-generator',
      title: 'FAQ generátor',
      description: 'Vytvoří často kladené otázky pro váš e-shop.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'eshopaři',
      badge: '⚡ Vysoký ROI',
      image: '/faq.png'
    },
    {
      id: 'eshop-newsletter',
      title: 'E-shop Newsletter',
      description: 'Newslettery zaměřené na prodej a zákaznickou loajalitu.',
      icon: <Mail className="h-4 w-4" />,
      category: 'eshopaři',
      badge: '⚡ Vysoký ROI',
      image: '/email-newsletter.png'
    },
    {
      id: 'eshop-automatic-responses',
      title: 'Automatické odpovědi zákazníkům',
      description: 'Profesionální automatické odpovědi na dotazy zákazníků.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'eshopaři',
      badge: '🚀 TOP ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'ai-chatbot',
      title: 'AI Chatbot',
      description: 'Inteligentní chatbot pro zákaznickou podporu a prodej.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'eshopaři',
      badge: '⚡ Vysoký ROI',
      image: '/ai-chatbot.png'
    },
    {
      id: 'product-reviews-response',
      title: 'Odpovědi na recenze',
      description: 'Profesionální reakce na zákaznické recenze.',
      icon: <Star className="h-4 w-4" />,
      category: 'eshopaři',
      badge: '🚀 TOP ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'return-exchange-email',
      title: 'Reklamace a výměny',
      description: 'Komunikace ohledně reklamací a výměn zboží.',
      icon: <Package className="h-4 w-4" />,
      category: 'eshopaři',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },
    {
      id: 'cross-sell-recommendations',
      title: 'Cross-sell doporučení',
      description: 'Inteligentní doporučení doplňkových produktů.',
      icon: <TrendingUp className="h-4 w-4" />,
      category: 'eshopaři',
      badge: '🚀 TOP ROI',
      image: '/cross-sell.png'
    },

    // Bazaristi (5 funkcí)
    {
      id: 'bazos-sbazar-ads',
      title: 'Bazos & Sbazar inzeráty',
      description: 'Poutavé inzeráty pro bazarové weby.',
      icon: <ShoppingBag className="h-4 w-4" />,
      category: 'bazaristi',
      badge: '🚀 TOP ROI',
      image: '/bazar-bazos-sbazar.png'
    },
    {
      id: 'facebook-marketplace',
      title: 'Facebook Marketplace',
      description: 'Optimalizované inzeráty pro Facebook Marketplace.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'bazaristi',
      badge: '⚡ Vysoký ROI',
      image: '/facebook-instagram.png'
    },
    {
      id: 'pricing-negotiation',
      title: 'Cenové vyjednávání',
      description: 'Efektivní komunikace při vyjednávání cen.',
      icon: <TrendingUp className="h-4 w-4" />,
      category: 'bazaristi',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'buyer-inquiry-responses',
      title: 'Odpovědi zájemcům',
      description: 'Rychlé a profesionální odpovědi na dotazy kupujících.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'bazaristi',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'photo-description-guide',
      title: 'Průvodce focením',
      description: 'Tipy pro fotografování prodávaných předmětů.',
      icon: <ImageIcon className="h-4 w-4" />,
      category: 'bazaristi',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },

    // Markeťáci (6 funkcí)
    {
      id: 'facebook-instagram-ads',
      title: 'Facebook & Instagram Ads',
      description: 'Vysoce konvertující reklamy pro sociální sítě.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'markeťáci',
      badge: '🚀 TOP ROI',
      image: '/facebook-instagram.png'
    },
    {
      id: 'google-ads-copy',
      title: 'Google Ads Copy',
      description: 'Poutavé texty pro Google reklamní kampaně.',
      icon: <Zap className="h-4 w-4" />,
      category: 'markeťáci',
      badge: '🚀 TOP ROI',
      image: '/google-ads.png'
    },
    {
      id: 'email-marketing-campaign',
      title: 'Email Marketing kampaň',
      description: 'Komplexní email marketingové kampaně.',
      icon: <Mail className="h-4 w-4" />,
      category: 'markeťáci',
      badge: '⚡ Vysoký ROI',
      image: '/email-marketing-kampan.png'
    },
    {
      id: 'marketer-automatic-responses',
      title: 'Automatické odpovědi klientům',
      description: 'Profesionální komunikace s potenciálními klienty.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'markeťáci',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'brand-messaging',
      title: 'Brand Messaging',
      description: 'Konzistentní komunikace značky napříč kanály.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'markeťáci',
      badge: '⚡ Vysoký ROI',
      image: '/brand-messaging.png'
    },
    {
      id: 'influencer-outreach',
      title: 'Influencer Outreach',
      description: 'Efektivní komunikace s influencery a partnery.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'markeťáci',
      badge: '💡 Užitečné',
      image: '/influencer-outreach.png'
    },

    // Realiťáci (6 funkcí)
    {
      id: 'property-listing',
      title: 'Inzeráty nemovitostí',
      description: 'Prodejní inzeráty nemovitostí s vysokou konverzí.',
      icon: <Building2 className="h-4 w-4" />,
      category: 'realiťáci',
      badge: '🚀 TOP ROI',
      image: '/inzeraty-nemovitosti.png'
    },
    {
      id: 'email-follow-up',
      title: 'Email Follow-up',
      description: 'Systematické sledování a komunikace s klienty.',
      icon: <Mail className="h-4 w-4" />,
      category: 'realiťáci',
      badge: '🚀 TOP ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'realitaci-automatic-responses',
      title: 'Automatické odpovědi klientům',
      description: 'Rychlé reakce na dotazy ohledně nemovitostí.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'realiťáci',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'property-presentation',
      title: 'Prezentace nemovitosti',
      description: 'Atraktivní prezentace pro klienty a investory.',
      icon: <FileText className="h-4 w-4" />,
      category: 'realiťáci',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'client-communication',
      title: 'Komunikace s klienty',
      description: 'Profesionální komunikace během celého procesu.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'realiťáci',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'market-analysis',
      title: 'Analýza trhu',
      description: 'Detailní analýzy realitního trhu.',
      icon: <TrendingUp className="h-4 w-4" />,
      category: 'realiťáci',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },

    // Auto-moto (13 funkcí)
    {
      id: 'pricing-estimation',
      title: 'Cenové odhady',
      description: 'AI odhad ceny vozidla z fotografií a parametrů.',
      icon: <Car className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '⚡ Vysoký ROI',
      image: '/cenove-odhady.png'
    },
    {
      id: 'insurance-claims',
      title: 'Pojistné události',
      description: 'Dokumentace a komunikace s pojišťovnami.',
      icon: <FileText className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },
    {
      id: 'finance-offers',
      title: 'Financování/Leasing',
      description: 'Nabídky financování a leasingu vozidel.',
      icon: <TrendingUp className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '💡 Užitečné',
      image: '/financovani-leasingu.png'
    },
    {
      id: 'service-reports',
      title: 'Servisní zprávy',
      description: 'Detailní zprávy o stavu a opravách vozidel.',
      icon: <FileText className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },
    {
      id: 'legal-contracts',
      title: 'Právní smlouvy',
      description: 'Smlouvy pro prodej a koupi vozidel.',
      icon: <FileText className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },
    {
      id: 'warranty-docs',
      title: 'Záruční dokumenty',
      description: 'Záruční listy a dokumentace.',
      icon: <FileText className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },
    {
      id: 'safety-inspections',
      title: 'STK a emise',
      description: 'Příprava na technické kontroly a emise.',
      icon: <Car className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '💡 Užitečné',
      image: '/stk-emise.png'
    },
    {
      id: 'follow-up-communication',
      title: 'Follow-up komunikace',
      description: 'Následná komunikace s kupujícími.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '💡 Užitečné',
      image: '/follow-up-komunikace.png'
    },
    {
      id: 'seasonal-campaigns',
      title: 'Sezónní kampaně',
      description: 'Marketingové kampaně podle ročních období.',
      icon: <Zap className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },
    {
      id: 'vehicle-listing',
      title: 'Inzeráty vozidel',
      description: 'Poutavé inzeráty pro prodej vozidel.',
      icon: <Car className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '🚀 TOP ROI',
      image: '/automoto-agent.png'
    },
    {
      id: 'buyer-inquiry',
      title: 'Odpovědi zájemcům',
      description: 'Profesionální odpovědi na dotazy kupujících.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'technical-description',
      title: 'Technické popisy',
      description: 'Detailní technické specifikace vozidel.',
      icon: <FileText className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },
    {
      id: 'service-communication',
      title: 'Servisní komunikace',
      description: 'Komunikace se zákazníky ohledně servisu.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'auto-moto',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },

    // Freelanceři (6 funkcí)
    {
      id: 'project-proposal',
      title: 'Projektové nabídky',
      description: 'Winning proposals pro freelance projekty.',
      icon: <FileText className="h-4 w-4" />,
      category: 'freelanceři',
      badge: '🚀 TOP ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'freelancer-automatic-responses',
      title: 'Automatické odpovědi klientům',
      description: 'Rychlé a profesionální reakce na poptávky.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'freelanceři',
      badge: '⚡ Vysoký ROI',
      image: '/automaticke-odpovedi.png'
    },
    {
      id: 'freelancer-communication',
      title: 'Komunikace s klienty',
      description: 'Profesionální komunikace během projektů.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'freelanceři',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'time-estimation',
      title: 'Časové odhady',
      description: 'Přesné odhady času pro různé typy projektů.',
      icon: <Clock className="h-4 w-4" />,
      category: 'freelanceři',
      badge: '⚡ Vysoký ROI',
      image: '/casove-odhady.png'
    },
    {
      id: 'invoicing',
      title: 'Fakturace',
      description: 'Profesionální faktury a platební podmínky.',
      icon: <FileText className="h-4 w-4" />,
      category: 'freelanceři',
      badge: '🚀 TOP ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'portfolio-presentation',
      title: 'Prezentace portfolia',
      description: 'Atraktivní prezentace vašich prací.',
      icon: <Eye className="h-4 w-4" />,
      category: 'freelanceři',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },

    // Podnikatelé (5 funkcí)
    {
      id: 'business-plany',
      title: 'Business plány',
      description: 'Kompletní business plány pro různé účely.',
      icon: <FileText className="h-4 w-4" />,
      category: 'podnikatelé',
      badge: '🚀 TOP ROI',
      image: '/business-plan.png'
    },
    {
      id: 'investor-pitche',
      title: 'Investor pitche',
      description: 'Přesvědčivé prezentace pro investory.',
      icon: <TrendingUp className="h-4 w-4" />,
      category: 'podnikatelé',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'financni-analyzy',
      title: 'Finanční analýzy',
      description: 'Detailní finanční rozbory a prognózy.',
      icon: <TrendingUp className="h-4 w-4" />,
      category: 'podnikatelé',
      badge: '⚡ Vysoký ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'marketing-strategie',
      title: 'Marketing strategie',
      description: 'Komprehenzivní marketingové strategie.',
      icon: <Zap className="h-4 w-4" />,
      category: 'podnikatelé',
      badge: '🚀 TOP ROI',
      image: '/placeholder.svg'
    },
    {
      id: 'team-komunikace',
      title: 'Týmová komunikace',
      description: 'Efektivní komunikace v týmu.',
      icon: <MessageSquare className="h-4 w-4" />,
      category: 'podnikatelé',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },

    // Studenti (4 funkce)
    {
      id: 'essay-paper',
      title: 'Eseje a práce',
      description: 'Pomoc s psaním akademických prací.',
      icon: <FileText className="h-4 w-4" />,
      category: 'studenti',
      badge: '⚡ Vysoký ROI',
      image: '/eseje-a-prace.png'
    },
    {
      id: 'text-summary',
      title: 'Shrnutí textů',
      description: 'Rychlé shrnutí dlouhých textů a materiálů.',
      icon: <FileText className="h-4 w-4" />,
      category: 'studenti',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    },
    {
      id: 'presentation',
      title: 'Prezentace',
      description: 'Školní a univerzitní prezentace.',
      icon: <FileText className="h-4 w-4" />,
      category: 'studenti',
      badge: '💡 Užitečné',
      image: '/prezentace.png'
    },
    {
      id: 'study-plan',
      title: 'Studijní plán',
      description: 'Personalizované studijní plány a rozvrhy.',
      icon: <FileText className="h-4 w-4" />,
      category: 'studenti',
      badge: '💡 Užitečné',
      image: '/placeholder.svg'
    }
  ];

  // Filtrování podle kategorie
  const filteredFunctions = selectedCategory === 'all' 
    ? demoFunctions 
    : demoFunctions.filter(func => func.category === selectedCategory);

  // Paginace
  const totalPages = Math.ceil(filteredFunctions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedFunctions = filteredFunctions.slice(startIndex, startIndex + itemsPerPage);

  // Kategorie pro filtrování
  const categories = [
    { id: 'all', name: 'Všechny funkce', count: demoFunctions.length },
    { id: 'ai-tools', name: 'AI nástroje', count: demoFunctions.filter(f => f.category === 'ai-tools').length },
    { id: 'eshopaři', name: 'Eshopaři', count: demoFunctions.filter(f => f.category === 'eshopaři').length },
    { id: 'bazaristi', name: 'Bazaristi', count: demoFunctions.filter(f => f.category === 'bazaristi').length },
    { id: 'markeťáci', name: 'Markeťáci', count: demoFunctions.filter(f => f.category === 'markeťáci').length },
    { id: 'realiťáci', name: 'Realiťáci', count: demoFunctions.filter(f => f.category === 'realiťáci').length },
    { id: 'auto-moto', name: 'Auto-moto', count: demoFunctions.filter(f => f.category === 'auto-moto').length },
    { id: 'freelanceři', name: 'Freelanceři', count: demoFunctions.filter(f => f.category === 'freelanceři').length },
    { id: 'podnikatelé', name: 'Podnikatelé', count: demoFunctions.filter(f => f.category === 'podnikatelé').length },
    { id: 'studenti', name: 'Studenti', count: demoFunctions.filter(f => f.category === 'studenti').length }
  ];

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleFunctionClick = (func: any) => {
    if (user) {
      navigate('/dashboard/rychle-funkce');
    } else {
      navigate('/registrace');
    }
  };

  return (
    <div className="bg-transparent py-6">
      {/* Compact Intro */}
      <div className="mb-6">
        <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">
          <span className="font-medium text-gray-900 dark:text-white">{demoFunctions.length} funkcí</span> pro různé obory a potřeby
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-950 shadow-sm'
                  : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>
      </div>

      {/* Functions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {paginatedFunctions.map((func) => (
            <Card 
              key={func.id} 
              className="group cursor-pointer hover:shadow-md transition-all duration-200 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden"
              onClick={() => handleFunctionClick(func)}
            >
              {/* Image Header */}
              <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
                <img 
                  src={func.image} 
                  alt={func.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/placeholder.svg';
                  }}
                />
                
                {/* Badge */}
                <div className="absolute top-2 right-2">
                  <Badge className="bg-white/90 dark:bg-gray-900/90 text-gray-800 dark:text-gray-200 text-[11px] border-0 rounded">
                    {func.badge}
                  </Badge>
                </div>
                
                {/* Icon */}
                <div className="absolute bottom-2 left-2">
                  <div className="w-9 h-9 bg-white/90 dark:bg-gray-900/90 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200">
                    <div className="text-blue-600 dark:text-blue-400">
                      {func.icon}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <CardContent className="p-5">
                <div className="mb-3">
                  <h3 className="text-base font-medium text-gray-900 dark:text-white mb-1.5 leading-tight">
                    {func.title}
                  </h3>
                  <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">
                    {func.description}
                  </p>
                </div>
                
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-[11px] capitalize bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 rounded">
                    {categories.find(c => c.id === func.category)?.name}
                  </Badge>
                  <div className="flex items-center gap-1.5 text-gray-900 dark:text-white text-[13px] font-medium group-hover:gap-2 transition-all duration-200">
                    <span>Vyzkoušet</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mb-10">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="h-8 px-3 text-[12px] rounded-md bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800"
          >
            Předchozí
          </Button>
          
          <div className="flex gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => handlePageChange(page)}
                className={`w-8 h-8 text-[12px] rounded-md ${currentPage === page 
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-950' 
                  : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800'
                }`}
              >
                {page}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="h-8 px-3 text-[12px] rounded-md bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800"
          >
            Další
          </Button>
        </div>
      )}

      {/* Call to Action */}
      <div className="relative overflow-hidden rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 mt-12">
        <div className="relative text-center p-8">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 leading-tight tracking-[-0.02em]">
            Připraveni začít?
          </h2>
          <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-5 max-w-xl mx-auto leading-relaxed">
            Zaregistrujte se zdarma a získejte přístup ke všem funkcím
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <Button 
              onClick={() => navigate('/registrace')}
              className="h-9 px-4 text-[13px] font-medium rounded-md bg-gray-900 dark:bg-white text-white dark:text-gray-950 hover:bg-gray-800 dark:hover:bg-gray-100 shadow-sm transition-all duration-200"
            >
              Zaregistrovat se zdarma
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
            
            {user && (
              <Button 
                onClick={() => navigate('/dashboard/rychle-funkce')}
                variant="outline"
                className="h-9 px-4 text-[13px] font-medium rounded-md border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
              >
                Přejít do platformy
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoRychleFunkceContent; 