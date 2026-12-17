import { useState } from "react";
import LayoutWrapper from "@/components/LayoutWrapper";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { 
  Zap, 
  Bot, 
  Database,
  Plug2,
  Users, 
  ArrowRight, 
  CheckCircle, 
  Sparkles,
  Clock,
  DollarSign,
  Shield,
  Target,
  Rocket,
  Play,
  FileText,
  ShoppingCart,
  Headset,
  PieChart,
  Quote,
  ChevronRight,
  TrendingUp,
  MessageSquare,
  Heart,
  Globe,
  Mail,
  Lock,
  Loader2,
  Car,
  Package,
  Star,
  Briefcase,
  Palette,
  Home
} from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router-dom";
import InteractiveGrid from "@/components/InteractiveGrid";
import { BrandLogo, GoogleDriveLogo } from "@/components/dashboard/PlatformLogos";
import {
  siShopify,
  siWoocommerce,
  siGoogleanalytics,
  siHubspot,
  siMeta,
  siInstagram,
  siYoutube,
  siGoogleads,
  siMailchimp,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";

// SEO metadata configuration
const seoConfig = {
  title: "MAI.cz - AI nástroje pro vaši práci",
  description: "Praktické AI nástroje pro každodenní práci. Ušetřete čas na rutinních úkolech. Vyzkoušejte zdarma, bez závazků.",
  ogUrl: "https://www.mai.cz/platforma",
  ogImage: "https://www.mai.cz/ai-platform-meta.png"
};

// Real use cases based on actual agents from database
const useCases = [
  {
    icon: Palette,
    title: "AI Grafik",
    description: "Profesionální AI vizuální designér pro scroll-stopping obsah s 12 specializovanými use-casy",
    value: "50h/měsíc",
    savings: "40 000 Kč",
    example: "Vyberte use-case (try-on, produktové fotky, sociální reklamy, videa), nahrajte materiály a popište co potřebujete - AI vytvoří přesně to, co potřebujete od hyperrealistických interiérů po clickbaitové thumbnaily.",
    realistic: "Profesionální vizuály za zlomek ceny designéra. Z jedné fotky nebo nápadu dostanete scroll-stopping obsah připravený k použití za minuty.",
    features: "12 specializovaných use-casů (try-on, interiéry, reklamy, videa) • Hyperrealistické produktové fotky a lifestyle scény • Facebook/Instagram ad creative s CTA elementy • Krátká produktová videa (5–10 s) a editace fotek",
    outputs: "Scroll-stopping vizuály pro sociální sítě • Profesionální produktové fotky a infografiky • Clickbaitové thumbnaily a luxusní reklamy • Produktová videa s hudbou a textem",
    color: "from-purple-500 to-pink-500",
    screenshot: "/ai-grafik.png",
    avatar: "/ai-grafik.png",
    available: true
  },
  {
    icon: ShoppingCart,
    title: "Monstera Agent",
    description: "Chytrý asistent, který vezme fotografii nebo URL vašeho produktu a vytvoří kompletní marketingový balíček pro všechny platformy",
    value: "32h/měsíc",
    savings: "15 000 Kč",
    example: "Nahrajete fotku produktu nebo vložíte URL - agent vytvoří posty pro Instagram, inzerát na Bazoš, Meta reklamu i blogový článek, vše přizpůsobené vaší značce a stylu komunikace.",
    realistic: "Nemusíte znovu a znovu psát obsah pro různé platformy. Z jedné fotky dostanete kompletní marketingový balíček připravený k použití za 2 minuty.",
    features: "AI analýza produktu z fotky nebo URL • Generování obsahu na míru platformě • Přizpůsobení vaší identitě a stylu • SEO optimalizace a cenové návrhy",
    outputs: "Hotové posty pro sociální sítě • Inzeráty pro tržiště (Bazoš, Sbazar) • Reklamní texty a Meta reklamy • Blogové články a newsletter obsah",
    color: "from-green-500 to-emerald-500",
    screenshot: "/monstera-agent.png",
    avatar: "/monstera-agent.png",
    available: true
  },
  {
    icon: Home,
    title: "AI Webař",
    description: "Automatické vytváření moderních webů přes AI. Vložte data o firmě a obrázky, AI vytvoří optimalizovaný web layout a design",
    value: "60h/měsíc",
    savings: "50 000 Kč",
    example: "Nahrajete reference obrázky a data o firmě - agent vytvoří moderní web design, optimalizovanou strukturu a připraví vše k okamžité implementaci.",
    realistic: "Ušetříte desítky hodin na designu a vývoji. Z nápadů a referencí dostanete profesionální web návrh za minuty.",
    features: "AI optimalizace web designu • Podpora až 10 referencíních obrázků • Automatické generování návrhu • Instant web creation • Historie všech generací",
    outputs: "Moderní web layout • Optimalizovaná struktura • Design návrhy • Připravené sekce",
    color: "from-blue-500 to-cyan-500",
    screenshot: "/ai-webare.png",
    avatar: "/ai-webare.png",
    available: true
  },
  {
    icon: PieChart,
    title: "AI Analytik",
    description: "Analyzuje data z vašeho byznysu a poskytuje actionable insights pro lepší rozhodování a růst",
    value: "15h/měsíc",
    savings: "25 000 Kč",
    example: "Nahrajete byznys data nebo zadáte metriky - agent provede analýzu, identifikuje trendy a navrhne konkrétní kroky k růstu.",
    realistic: "Dostanete profesionální analýzu bez nákladů na analytika. Odhalíte příležitosti a problémy, které byste jinak přehlédli.",
    features: "AI analýza dat • Web scraping • Automatické screenshotování • Export do CSV • Přehledné statistiky",
    outputs: "Datové reporty • Trendové analýzy • Actionable insights • Vizualizace dat",
    color: "from-orange-500 to-red-500",
    screenshot: "/ai-analytik.png",
    avatar: "/ai-analytik.png",
    available: true
  },
  {
    icon: TrendingUp,
    title: "AI Sales Agent",
    description: "Automatizuje prodejní proces od prvního kontaktu po uzavření obchodu s personalizovanou komunikací",
    value: "55h/měsíc",
    savings: "45 000 Kč",
    example: "Nastavíte parametry - agent automaticky kontaktuje leady, personalizuje komunikaci podle jejich chování a vede je prodejním trychtýřem.",
    realistic: "Prodávejte i v noci. Agent nepřetržitě kontaktuje potenciální zákazníky, odpovídá na dotazy a uzavírá obchody za vás.",
    features: "AI copywriting • Vysoký CTR • Personalizace • Generování cold emailů s maximálním CTR",
    outputs: "Personalizované sales emaily • Cold outreach kampaně • Follow-up sekvence • Konverzní skripty",
    color: "from-indigo-500 to-purple-500",
    screenshot: "/ai-sales.png",
    avatar: "/ai-sales.png",
    available: true
  },
  {
    icon: Target,
    title: "AI Leads",
    description: "Vyhledává a kvalifikuje potenciální zákazníky s AI-powered lead generation a scoring systémem",
    value: "40h/měsíc",
    savings: "30 000 Kč",
    example: "Definujete ideální zákazníka - agent automaticky vyhledá databázi 4000+ českých firem, filtruje podle kritérií a připraví kvalifikované leady.",
    realistic: "Nemusíte ručně procházet tisíce firem. Agent najde ty správné leady, které odpovídají vašim parametrům a jsou připravené ke kontaktu.",
    features: "Databáze 4000+ firem • Pokročilé filtry (název, telefon, web, odvětví, status) • Vnitřní status leadů • Přidávání poznámek • Export do CSV • Přehledné statistiky",
    outputs: "Kvalifikované leady • Firemní kontakty • Lead scoring • Export do CSV",
    color: "from-cyan-500 to-blue-500",
    screenshot: "/ai-leads.png",
    avatar: "/ai-leads.png",
    available: true
  }
];

// Concrete benefits with specific value propositions
const realBenefits = [
  {
    icon: Clock,
    title: "Měřitelná úspora času",
    description: "V průměru 30+ hodin měsíčně",
    benefit: "Místo psaní od nuly máte hotový draft za 2 minuty",
    detail: "Naši uživatelé ušetří průměrně 1-2 hodiny denně na rutinních úkolech"
  },
  {
    icon: DollarSign,
    title: "Konkrétní finanční úspora",
    description: "15-35 tisíc Kč měsíčně na outsourcingu",
    benefit: "Nemusíte platit copywritery a analytiky",
    detail: "Jeden agent nahradí práci, za kterou byste platili 20-50 tisíc měsíčně"
  },
  {
    icon: Target,
    title: "Lepší výsledky hned",
    description: "AI zná nejlepší praktiky z tisíců projektů",
    benefit: "Vaše texty a analýzy budou profesionálnější",
    detail: "Agent používá osvědčené struktury a techniky, které fungují"
  },
  {
    icon: Shield,
    title: "České servery, plná kontrola",
    description: "Data se nesdílejí s americkými firmami",
    benefit: "Vaše obchodní tajemství zůstává v ČR",
    detail: "GDPR compliance, žádné sdílení dat s OpenAI nebo Google"
  }
];

const platformFeatures = [
  {
    icon: Bot,
    title: "AI Agenti",
    description: "Specializovaní asistenti pro různé úkoly",
    detail: "Každý agent je navržený pro konkrétní typ práce - marketing, podporu, analýzy. Nemusíte se učit složité prompty, prostě popíšete co potřebujete. Příklady: AI Grafik, Monstera Agent, AI Sales.",
    color: "from-blue-500 to-purple-500",
    link: "/agenti",
    screenshot: "/ai-agenti-screenshot.png"
  },
  {
    icon: Sparkles,
    title: "AI Studio",
    description: "Tvorba textů, obrázků a videí",
    detail: "Vytvářejte profesionální obsah na kliknutí. Texty, obrázky a videa - automaticky propojená s vaší značkou a vašimi daty. Bez složitého nastavování - zadáte požadavek, dostanete výsledek.",
    color: "from-emerald-500 to-teal-500",
    link: "/dashboard/studio",
    screenshot: "/ai-studio-screenshot.png"
  },
  {
    icon: Plug2,
    title: "Napojení",
    description: "Propoj e-shop, CRM a sociální sítě",
    detail: "Připoj svůj Shopify, WooCommerce nebo Shoptet jedním kliknutím. AI agenti automaticky čerpají produkty, zákazníky a objednávky. Výstupy pak posílají přímo na Meta, YouTube nebo Google Ads — bez manuální práce.",
    color: "from-violet-500 to-purple-500",
    link: "/dashboard/moje-data",
    screenshot: "/platforma-moje-data-new.png"
  },
  {
    icon: Users,
    title: "Rozvíjející se komunita",
    description: "Sdílení zkušeností s AI",
    detail: "Začínáme malou komunitou lidí, kteří zkoušejí AI v práci. Sdílíme tipy, co funguje a co ne.",
    color: "from-purple-500 to-pink-500",
    link: "/komunita",
    screenshot: "/platforma-komunita.png"
  }
];

const howItWorks = [
  {
    step: "1",
    title: "Vyberte nástroj",
    description: "Agenta nebo rychlou funkci pro váš úkol",
    icon: Target,
    screenshot: "/meta-img-agents.png"
  },
  {
    step: "2", 
    title: "Popíšte co potřebujete",
    description: "Čím konkrétněji, tím lepší výsledek",
    icon: MessageSquare,
    screenshot: "/ai-platform-meta.png"
  },
  {
    step: "3",
    title: "Upravte výsledek",
    description: "AI vám dá základ, vy ho doladíte",
    icon: Rocket,
    screenshot: "/meta-img-agents.png"
  }
];

// Real testimonial with specific results
const testimonial = {
  text: "Za měsíc používání jsem ušetřila 35 hodin na psaní textů pro klienty. Místo zírání na prázdnou stránku mám za 2 minuty draft, který jen doladím. Zvládnu teď 3x více projektů.",
  author: "Jana Svobodová",
  company: "Freelance copywriterka",
  note: "Používá 4 měsíce"
};

// Helper functions for modal management
const useModalHandlers = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{src: string, alt: string} | null>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);
  
  const { user, signUpWithPassword, signInWithOAuth } = useAuth();
  const navigate = useNavigate();

  const handleTryFree = () => {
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

  const handleImageClick = (imageSrc: string, imageAlt: string) => {
    setSelectedImage({ src: imageSrc, alt: imageAlt });
    setShowImageModal(true);
  };

  return {
    showAuthModal,
    showRegistrationForm,
    email,
    password,
    isRegistering,
    showImageModal,
    selectedImage,
    showVideoModal,
    setShowAuthModal,
    setShowRegistrationForm,
    setEmail,
    setPassword,
    setShowImageModal,
    setShowVideoModal,
    handleTryFree,
    handleRegistration,
    handleGoogleAuth,
    handleImageClick
  };
};

// ─── Integrations Section ────────────────────────────────────────────────────

interface IntegrationPlatform {
  icon?: SimpleIcon;
  customLogo?: React.ReactNode;
  name: string;
  available?: boolean;
}

const INPUT_INTEGRATIONS: IntegrationPlatform[] = [
  { icon: siShopify, name: "Shopify", available: true },
  { icon: siWoocommerce, name: "WooCommerce" },
  { icon: siGoogleanalytics, name: "Google Analytics" },
  { customLogo: <GoogleDriveLogo size={15} />, name: "Google Drive" },
  { icon: siHubspot, name: "HubSpot CRM" },
];

const OUTPUT_INTEGRATIONS: IntegrationPlatform[] = [
  { icon: siMeta, name: "Meta Ads" },
  { icon: siInstagram, name: "Instagram" },
  { icon: siYoutube, name: "YouTube" },
  { icon: siGoogleads, name: "Google Ads" },
  { icon: siMailchimp, name: "Mailchimp" },
];

const IntegrationChip = ({
  platform,
  fromLeft,
  index,
}: {
  platform: IntegrationPlatform;
  fromLeft: boolean;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, x: fromLeft ? -24 : 24 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.08, duration: 0.45, ease: "easeOut" }}
    viewport={{ once: true }}
    className="flex items-center gap-3 px-3.5 py-2.5 bg-white dark:bg-gray-950 rounded-xl border border-gray-200/80 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-sm transition-all duration-200"
  >
    <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-gray-50 dark:bg-gray-900 flex-shrink-0">
      {platform.customLogo ?? (platform.icon ? <BrandLogo icon={platform.icon} size={15} /> : null)}
    </div>
    <span className="text-[13px] font-medium text-gray-700 dark:text-gray-300 flex-1">{platform.name}</span>
    {platform.available ? (
      <motion.div
        className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0"
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    ) : (
      <span className="text-[10px] text-gray-400 flex-shrink-0">Brzy</span>
    )}
  </motion.div>
);

const FlowDots = () => (
  <div className="hidden lg:flex items-center gap-1.5 px-2">
    {[0, 1, 2, 3, 4].map((i) => (
      <motion.div
        key={i}
        className="w-1.5 h-1.5 rounded-full bg-violet-300 dark:bg-violet-700"
        animate={{ opacity: [0.15, 1, 0.15] }}
        transition={{ duration: 1.6, delay: i * 0.22, repeat: Infinity }}
      />
    ))}
  </div>
);

const IntegrationsSection = () => (
  <section className="py-16 sm:py-20 md:py-24 bg-gray-50 dark:bg-gray-900/40">
    <div className="container mx-auto px-4 sm:px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-violet-50 dark:bg-violet-900/20 mb-6 shadow-sm border border-violet-200/60 dark:border-violet-800/40">
            <Plug2 className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
            <span className="text-[12px] font-medium text-violet-700 dark:text-violet-300 tracking-[-0.01em]">
              Integrace
            </span>
          </div>
          <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-gray-950 dark:text-white mb-3 leading-[1.2] tracking-[-0.03em]">
            Propojeno s celým vaším businessem
          </h2>
          <p className="text-sm sm:text-[15px] text-gray-600 dark:text-gray-400 max-w-xl leading-normal">
            Napoj jednou, používej pořád. Agenti čerpají data z vašich platforem a výstupy posílají přímo tam, kde je chcete mít.
          </p>
        </div>

        {/* Hub visual */}
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-3">
          {/* Input column */}
          <div className="w-full lg:flex-1 space-y-2">
            <p className="text-[11px] font-semibold text-gray-400 dark:text-gray-600 uppercase tracking-widest mb-3">
              Vstup dat
            </p>
            {INPUT_INTEGRATIONS.map((p, i) => (
              <IntegrationChip key={p.name} platform={p} fromLeft={true} index={i} />
            ))}
          </div>

          <FlowDots />

          {/* Central hub */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex-shrink-0 flex flex-col items-center py-4"
          >
            <div className="relative flex items-center justify-center w-24 h-24">
              {/* Outer pulse */}
              <motion.div
                className="absolute inset-0 rounded-full bg-violet-200 dark:bg-violet-800"
                animate={{ scale: [1, 1.45, 1], opacity: [0.25, 0, 0.25] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Mid pulse */}
              <motion.div
                className="absolute inset-0 rounded-full bg-violet-300 dark:bg-violet-700"
                animate={{ scale: [1, 1.22, 1], opacity: [0.35, 0, 0.35] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: 0.4, ease: "easeInOut" }}
              />
              {/* Core */}
              <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-xl shadow-violet-200/60 dark:shadow-violet-900/50">
                <Zap className="w-9 h-9 text-white" />
              </div>
            </div>
            <p className="text-[11px] font-medium text-gray-400 dark:text-gray-600 mt-3 tracking-wide">
              AI Agent
            </p>
          </motion.div>

          <FlowDots />

          {/* Output column */}
          <div className="w-full lg:flex-1 space-y-2">
            <p className="text-[11px] font-semibold text-gray-400 dark:text-gray-600 uppercase tracking-widest mb-3">
              Výstup obsahu
            </p>
            {OUTPUT_INTEGRATIONS.map((p, i) => (
              <IntegrationChip key={p.name} platform={p} fromLeft={false} index={i} />
            ))}
          </div>
        </div>

        {/* Logo strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5"
        >
          {[
            { icon: siShopify },
            { icon: siWoocommerce },
            { icon: siGoogleanalytics },
            { custom: <GoogleDriveLogo size={16} /> },
            { icon: siHubspot },
            { icon: siMeta },
            { icon: siInstagram },
            { icon: siYoutube },
            { icon: siGoogleads },
            { icon: siMailchimp },
          ].map((item, i) => (
            <div
              key={i}
              className="w-9 h-9 rounded-xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 flex items-center justify-center opacity-60 hover:opacity-100 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-sm transition-all duration-200"
            >
              {"custom" in item ? item.custom : <BrandLogo icon={item.icon!} size={16} />}
            </div>
          ))}
          <span className="text-[12px] text-gray-400 dark:text-gray-600 ml-1">+ další brzy</span>
        </motion.div>
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────

/**
 * Honest Platform page - realistic for a startup
 * - No fake metrics or user counts
 * - Real value AI can provide
 * - Honest about being new but capable
 * - Focus on genuine benefits and transparency
 */
const PlatformPage = () => {
  const [hoveredUseCase, setHoveredUseCase] = useState<number | null>(null);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  
  // Use modal handlers hook
  const {
    showAuthModal,
    showRegistrationForm,
    email,
    password,
    isRegistering,
    showImageModal,
    selectedImage,
    showVideoModal,
    setShowAuthModal,
    setShowRegistrationForm,
    setEmail,
    setPassword,
    setShowImageModal,
    setShowVideoModal,
    handleTryFree,
    handleRegistration,
    handleGoogleAuth,
    handleImageClick
  } = useModalHandlers();

  return (
    <>
      <Helmet>
        <title>{seoConfig.title}</title>
        <meta name="description" content={seoConfig.description} />
        <link rel="canonical" href={seoConfig.ogUrl} />
        <meta property="og:title" content={seoConfig.title} />
        <meta property="og:description" content={seoConfig.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={seoConfig.ogUrl} />
        <meta property="og:image" content={seoConfig.ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoConfig.title} />
        <meta name="twitter:description" content={seoConfig.description} />
        <meta name="twitter:image" content={seoConfig.ogImage} />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": seoConfig.title,
            "url": seoConfig.ogUrl,
            "description": seoConfig.description,
            "isPartOf": {
              "@type": "WebSite",
              "name": "MAI.cz",
              "url": "https://www.mai.cz"
            }
          })}
        </script>
      </Helmet>

      <LayoutWrapper>
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-white via-gray-50/30 to-white dark:from-gray-950 dark:via-gray-900/30 dark:to-gray-950">
        <main className="flex-grow">
          {/* Clean Hero Section */}
          <section className="relative bg-transparent py-20 sm:py-24 md:py-28 overflow-hidden">
            <InteractiveGrid />
            
            <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
              <div className="max-w-4xl mx-auto">
                
                {/* Hero content */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="text-center mb-16"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-8 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                    <span className="text-base">⚡</span>
                    <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Adaptivní AI platforma</span>
                  </div>
                  
                  <h1 className="text-[2.25rem] sm:text-4xl md:text-5xl lg:text-[3.25rem] font-semibold text-gray-950 dark:text-white mb-6 leading-[1.1] tracking-[-0.03em]">
                    Živý systém, co se učí od tebe
                    <br />
                    a tvoří pro tebe
                  </h1>
                  
                  <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto font-normal">
                    Tahle platforma tě pozná, přizpůsobí se a tvoří pomocníky, co dělají věci za tebe
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2.5 justify-center mb-12">
                    <Button 
                      size="lg"
                      onClick={handleTryFree}
                      className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 h-10 px-5 text-sm font-medium rounded-md shadow-sm hover:shadow-md transition-all duration-200 group"
                    >
                      <span className="flex items-center justify-center">
                        Vyzkoušet zdarma
                        <ArrowRight className="h-3.5 w-3.5 ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </Button>
                    <Link to="/agenti">
                      <Button 
                        variant="outline"
                        size="lg"
                        className="border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 h-10 px-5 text-sm font-normal rounded-md transition-all duration-200"
                      >
                        Jak to funguje
                      </Button>
                    </Link>
                  </div>

                  <div className="flex flex-wrap justify-center gap-5 text-[12px] text-gray-500 dark:text-gray-500">
                    <span>Přizpůsobuje se vám</span>
                    <span>Učí se z vašich dat</span>
                    <span>Agenti na míru</span>
                  </div>
                </motion.div>

                {/* Platform video showcase */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
                  className="relative max-w-4xl mx-auto mb-0"
                >
                  <div className="relative rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                    <video 
                      src="/preview-fast.mp4"
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-auto object-cover"
                      style={{ aspectRatio: '16/9' }}
                    >
                      <img 
                        src="/platform-dashboard.png" 
                        alt="MAI.cz platforma - Dashboard rozhraní"
                        className="w-full h-auto object-cover"
                      />
                    </video>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Integrations hub */}
          <IntegrationsSection />

          {/* Platform Features */}
          <section className="py-16 sm:py-20 md:py-24 bg-white dark:bg-gray-950">
            <div className="container mx-auto px-4 sm:px-6 md:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="mb-12">
                  <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-gray-950 dark:text-white mb-3 leading-[1.2] tracking-[-0.03em]">
                    Co najdete na platformě
                  </h2>
                  <p className="text-sm sm:text-[15px] text-gray-600 dark:text-gray-400 max-w-2xl leading-normal">
                    Jednoduché nástroje pro práci s AI, které se postupně rozšiřují
                  </p>
                </div>

                <div className="space-y-10">
                  {platformFeatures.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
                      onMouseEnter={() => setHoveredFeature(index)}
                      onMouseLeave={() => setHoveredFeature(null)}
                      className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}
                    >
                      {/* Content */}
                      <div className="flex-1 space-y-5">
                        {/* Header with icon and title */}
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 flex items-center justify-center flex-shrink-0 shadow-lg">
                            <feature.icon className="h-6 w-6 text-white dark:text-gray-900" />
                          </div>
                          <div>
                            <h3 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 leading-tight tracking-[-0.02em]">
                              {feature.title}
                            </h3>
                            <p className="text-sm sm:text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed">
                              {feature.description}
                            </p>
                          </div>
                        </div>
                        
                        {/* Detail in a card */}
                        <div className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800/80">
                          <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">
                            {feature.detail}
                          </p>
                        </div>

                        {/* CTA Button */}
                        <div className="pt-1">
                          <Link to={feature.link}>
                            <Button 
                              size="sm"
                              className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 hover:from-gray-800 hover:to-gray-700 dark:hover:from-gray-100 dark:hover:to-white text-white dark:text-gray-950 rounded-xl h-10 px-5 font-semibold text-[14px] shadow-lg hover:shadow-xl transition-all duration-200 group"
                            >
                              Prozkoumat
                              <ArrowRight className={`h-4 w-4 ml-2 transition-transform duration-200 ${hoveredFeature === index ? 'translate-x-1' : ''}`} />
                            </Button>
                          </Link>
                        </div>
                      </div>

                      {/* Screenshot with visual enhancement */}
                      <div className="flex-1">
                        <div className="relative group cursor-pointer" onClick={() => handleImageClick(feature.screenshot, `${feature.title} rozhraní`)}>
                          <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100/50 dark:from-gray-900 dark:to-gray-800/50 rounded-2xl p-4 border-2 border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-300 hover:shadow-xl">
                            {/* Decorative element */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-16 -mt-16"></div>
                            <img 
                              src={feature.screenshot} 
                              alt={`${feature.title} rozhraní`}
                              className="w-full aspect-[4/3] object-cover rounded-lg relative z-10 group-hover:scale-[1.02] transition-transform duration-300"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* AI Agents Coverage Section */}
          <section className="py-16 sm:py-20 md:py-24 bg-white dark:bg-gray-950">
            <div className="container mx-auto px-4 sm:px-6 md:px-8">
              <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-6 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                    <span className="text-base">🤖</span>
                    <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">AI zaměstnanci</span>
                  </div>
                  <h3 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-gray-950 dark:text-white mb-3 leading-[1.2] tracking-[-0.03em]">
                    Pokryjí celý váš byznys
                  </h3>
                  <p className="text-sm sm:text-[15px] text-gray-600 dark:text-gray-400 max-w-2xl">
                    Specializovaní AI agenti pro každou část vašeho podnikání
                  </p>
                </div>

                {/* AI Agents Business Coverage Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                  
                  {/* Marketing & Content */}
                  <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5 transition-all duration-200 shadow-sm">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-500/8 to-green-500/8 rounded-full -mr-10 -mt-10"></div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                        <TrendingUp className="h-5 w-5 text-white dark:text-gray-900" />
                      </div>
                      <h4 className="text-base font-bold text-gray-950 dark:text-white mb-2">Marketing & Obsah</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 font-normal">
                        Monstera Agent vytvoří kompletní marketingový balíček z jedné fotky produktu
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Sociální sítě</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Inzeráty</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Reklamy</span>
                      </div>
                    </div>
                  </div>

                  {/* Design & Vizuály */}
                  <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5 transition-all duration-200 shadow-sm">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-500/8 to-pink-500/8 rounded-full -mr-10 -mt-10"></div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                        <Palette className="h-5 w-5 text-white dark:text-gray-900" />
                      </div>
                      <h4 className="text-base font-bold text-gray-950 dark:text-white mb-2">Design & Vizuály</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 font-normal">
                        AI Grafik vytváří profesionální vizuály, produktové fotky a krátká videa
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Produktové fotky</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Reklamy</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Videa</span>
                      </div>
                    </div>
                  </div>

                  {/* Web Development */}
                  <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5 transition-all duration-200 shadow-sm">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/8 to-cyan-500/8 rounded-full -mr-10 -mt-10"></div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                        <Globe className="h-5 w-5 text-white dark:text-gray-900" />
                      </div>
                      <h4 className="text-base font-bold text-gray-950 dark:text-white mb-2">Web Development</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 font-normal">
                        AI Webař vytvoří kompletní weby, landing pages a e-shopy s moderním designem
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Webové stránky</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">E-shopy</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Landing pages</span>
                      </div>
                    </div>
                  </div>

                  {/* Data & Analytics */}
                  <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5 transition-all duration-200 shadow-sm">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-500/8 to-amber-500/8 rounded-full -mr-10 -mt-10"></div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                        <PieChart className="h-5 w-5 text-white dark:text-gray-900" />
                      </div>
                      <h4 className="text-base font-bold text-gray-950 dark:text-white mb-2">Data & Analýza</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 font-normal">
                        AI Analytik analyzuje data a poskytuje actionable insights pro růst byznysu
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Analýzy</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Reporty</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Insights</span>
                      </div>
                    </div>
                  </div>

                  {/* Sales & CRM */}
                  <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5 transition-all duration-200 shadow-sm">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-rose-500/8 to-pink-500/8 rounded-full -mr-10 -mt-10"></div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                        <ShoppingCart className="h-5 w-5 text-white dark:text-gray-900" />
                      </div>
                      <h4 className="text-base font-bold text-gray-950 dark:text-white mb-2">Sales & Prodej</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 font-normal">
                        AI Sales automatizuje prodejní proces s personalizovanou komunikací
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Komunikace</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Follow-up</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Closing</span>
                      </div>
                    </div>
                  </div>

                  {/* Lead Generation */}
                  <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5 transition-all duration-200 shadow-sm">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-500/8 to-violet-500/8 rounded-full -mr-10 -mt-10"></div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                        <Target className="h-5 w-5 text-white dark:text-gray-900" />
                      </div>
                      <h4 className="text-base font-bold text-gray-950 dark:text-white mb-2">Lead Generation</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 font-normal">
                        AI Leads vyhledává a kvalifikuje potenciální zákazníky s AI scoring
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Vyhledávání</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Kvalifikace</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-normal">Scoring</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Key Benefits */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
                  <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-950 dark:to-gray-900/30 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5 transition-all duration-200">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full -mr-10 -mt-10"></div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                        <Users className="h-5 w-5 text-white dark:text-gray-900" />
                      </div>
                      <h5 className="text-base font-bold text-gray-950 dark:text-white mb-2">Celý tým v jednom</h5>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">Nahradí práci celého týmu specialistů</p>
                    </div>
                  </div>

                  <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-950 dark:to-gray-900/30 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5 transition-all duration-200">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full -mr-10 -mt-10"></div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                        <Rocket className="h-5 w-5 text-white dark:text-gray-900" />
                      </div>
                      <h5 className="text-base font-bold text-gray-950 dark:text-white mb-2">Okamžitá práce</h5>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">Žádné čekání, agenti pracují 24/7</p>
                    </div>
                  </div>

                  <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-950 dark:to-gray-900/30 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5 transition-all duration-200">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full -mr-10 -mt-10"></div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                        <DollarSign className="h-5 w-5 text-white dark:text-gray-900" />
                      </div>
                      <h5 className="text-base font-bold text-gray-950 dark:text-white mb-2">Zlomek nákladů</h5>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">Ušetříte až 80% oproti klasickému týmu</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* AI Models Section */}
          <section className="py-16 sm:py-20 md:py-24 bg-gray-50 dark:bg-gray-950">
            <div className="container mx-auto px-4 sm:px-6 md:px-8">
              <div className="max-w-6xl mx-auto">
                
                {/* Header */}
                <div className="mb-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-6 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                    <span className="text-base">🧠</span>
                    <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Inteligentní výběr modelu</span>
                  </div>
                  
                  <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-gray-950 dark:text-white mb-3 leading-[1.2] tracking-[-0.03em]">
                    Platforma vždy vybírá nejvhodnější AI model
                  </h2>
                  
                  <p className="text-sm sm:text-[15px] text-gray-600 dark:text-gray-400 max-w-xl leading-normal">
                    Každá funkce využívá přesně ten model, který přinese nejlepší výsledek
                  </p>
                </div>

                {/* AI Models Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
                  <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg p-4 hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-200">
                    <div className="flex flex-col items-center gap-2">
                      <img src="/chatgpt-logo.svg" alt="ChatGPT" className="w-8 h-8 opacity-90" />
                      <h3 className="text-[13px] font-medium text-gray-950 dark:text-white">ChatGPT</h3>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg p-4 hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-200">
                    <div className="flex flex-col items-center gap-2">
                      <img src="/gemini-logo.svg" alt="Gemini" className="w-8 h-8 opacity-90" />
                      <h3 className="text-[13px] font-medium text-gray-950 dark:text-white">Gemini</h3>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg p-4 hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-200">
                    <div className="flex flex-col items-center gap-2">
                      <img src="/claude-logo.svg" alt="Claude" className="w-8 h-8 opacity-90" />
                      <h3 className="text-[13px] font-medium text-gray-950 dark:text-white">Claude</h3>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg p-4 hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-200">
                    <div className="flex flex-col items-center gap-2">
                      <img src="/llama-logo.svg" alt="Llama" className="w-8 h-8 opacity-90" />
                      <h3 className="text-[13px] font-medium text-gray-950 dark:text-white">Llama</h3>
                    </div>
                  </div>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg p-4 hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-200">
                    <div className="flex items-start gap-2.5 mb-2">
                      <div className="w-8 h-8 bg-gray-900 dark:bg-white rounded-md flex items-center justify-center flex-shrink-0">
                        <Sparkles className="h-4 w-4 text-white dark:text-gray-900" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-950 dark:text-white mb-1">Automatická optimalizace</h3>
                        <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed">Každý úkol se zpracovává nejlepším modelem</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg p-4 hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-200">
                    <div className="flex items-start gap-2.5 mb-2">
                      <div className="w-8 h-8 bg-gray-900 dark:bg-white rounded-md flex items-center justify-center flex-shrink-0">
                        <Shield className="h-4 w-4 text-white dark:text-gray-900" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-950 dark:text-white mb-1">Bezpečnost dat</h3>
                        <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed">Data zůstávají v ČR a nejsou sdílena</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg p-4 hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-200">
                    <div className="flex items-start gap-2.5 mb-2">
                      <div className="w-8 h-8 bg-gray-900 dark:bg-white rounded-md flex items-center justify-center flex-shrink-0">
                        <Zap className="h-4 w-4 text-white dark:text-gray-900" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-950 dark:text-white mb-1">Nejnovější verze</h3>
                        <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed">Přístup k nejnovějším AI modelům</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* AI Employees Section */}
          <section id="ai-employees" className="py-16 sm:py-20 md:py-24 bg-white dark:bg-gray-950">
            <div className="container mx-auto px-4 sm:px-6 md:px-8">
              <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-6 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                    <span className="text-base">👥</span>
                    <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">AI Zaměstnanci</span>
                  </div>
                  <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-gray-950 dark:text-white mb-3 leading-[1.2] tracking-[-0.03em]">
                    Práci za vás udělají AI zaměstnanci
                  </h2>
                  <p className="text-sm sm:text-[15px] text-gray-600 dark:text-gray-400 max-w-xl leading-normal">
                    Specializovaní AI agenti, kteří pracují autonomně a dodávají výsledky
                  </p>
                </div>

                {/* AI Agents Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
                  
                  {/* AI Grafik */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0, ease: [0.21, 0.47, 0.32, 0.98] }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-md transition-all duration-200 rounded-lg overflow-hidden h-full flex flex-col">
                      <div className="relative aspect-video bg-gray-50 dark:bg-gray-900 overflow-hidden">
                        <iframe
                          src="https://www.youtube.com/embed/q8iy2YO6pnc?autoplay=0&rel=0&modestbranding=1&playsinline=1"
                          title="AI Grafik - Demo"
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-grow">
                        <div className="mb-3">
                          <div className="flex items-start justify-between mb-1.5">
                            <h3 className="text-base font-semibold text-gray-950 dark:text-white">AI Grafik</h3>
                            <Badge className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-0 px-2 py-0.5 text-[10px] font-medium rounded uppercase tracking-wider">AI NÁSTROJE</Badge>
                          </div>
                          <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">
                            Profesionální AI vizuální designér pro scroll-stopping obsah. Vytváří hyperrealistické produktové fotky, sociální reklamy a krátká videa.
                          </p>
                        </div>
                        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100 dark:border-gray-800 text-[12px] text-gray-500 dark:text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>50h</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            <span>40k</span>
                          </div>
                          <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
                            <TrendingUp className="h-3 w-3" />
                            <span>760%</span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-auto">
                          <Button className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 rounded-md h-8 px-3 font-medium text-[13px] flex-1" onClick={handleTryFree}>
                            Vyzkoušet
                          </Button>
                          <Link to="/agenti/ai-grafik">
                            <Button variant="outline" className="h-8 px-3 rounded-md text-[13px] font-normal border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900">
                              Detaily
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Monstera Agent */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-md transition-all duration-200 rounded-lg overflow-hidden h-full flex flex-col">
                      <div className="relative aspect-video bg-gray-50 dark:bg-gray-900 overflow-hidden">
                        <iframe
                          src="https://www.youtube.com/embed/iYorPBnI9KU?autoplay=0&rel=0&modestbranding=1&playsinline=1"
                          title="Monstera Agent - Demo"
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-grow">
                        <div className="mb-3">
                          <div className="flex items-start justify-between mb-1.5">
                            <h3 className="text-base font-semibold text-gray-950 dark:text-white">Monstera Agent</h3>
                            <Badge className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-0 px-2 py-0.5 text-[10px] font-medium rounded uppercase tracking-wider">MARKETING</Badge>
                          </div>
                          <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">
                            Chytrý asistent, který vezme fotografii nebo URL vašeho produktu a vytvoří na míru obsah pro různé platformy.
                          </p>
                        </div>
                        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100 dark:border-gray-800 text-[12px] text-gray-500 dark:text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>32h</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            <span>15k</span>
                          </div>
                          <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
                            <TrendingUp className="h-3 w-3" />
                            <span>300%</span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-auto">
                          <Button className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 rounded-md h-8 px-3 font-medium text-[13px] flex-1" onClick={handleTryFree}>
                            Vyzkoušet
                          </Button>
                          <Link to="/agenti/monstera">
                            <Button variant="outline" className="h-8 px-3 rounded-md text-[13px] font-normal border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900">
                              Detaily
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* AI Webař */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.16, ease: [0.21, 0.47, 0.32, 0.98] }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-md transition-all duration-200 rounded-lg overflow-hidden h-full flex flex-col">
                      <div className="relative aspect-video bg-gray-50 dark:bg-gray-900 overflow-hidden p-6 flex items-center justify-center">
                        <div className="w-14 h-14 text-gray-300 dark:text-gray-700">
                          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="40" y="50" width="120" height="90" rx="8" stroke="currentColor" strokeWidth="2.5" />
                            <line x1="40" y1="70" x2="160" y2="70" stroke="currentColor" strokeWidth="2.5" />
                            <circle cx="52" cy="60" r="3" fill="currentColor" />
                            <circle cx="62" cy="60" r="3" fill="currentColor" />
                            <circle cx="72" cy="60" r="3" fill="currentColor" />
                            <rect x="55" y="85" width="90" height="8" rx="4" fill="currentColor" opacity="0.3" />
                            <rect x="55" y="100" width="70" height="8" rx="4" fill="currentColor" opacity="0.3" />
                            <rect x="55" y="115" width="80" height="8" rx="4" fill="currentColor" opacity="0.3" />
                          </svg>
                        </div>
                      </div>
                      <div className="p-5 flex flex-col flex-grow">
                        <div className="mb-3">
                          <div className="flex items-start justify-between mb-1.5">
                            <h3 className="text-base font-semibold text-gray-950 dark:text-white">AI Webař</h3>
                            <Badge className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-0 px-2 py-0.5 text-[10px] font-medium rounded uppercase tracking-wider">WEB DEV</Badge>
                          </div>
                          <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">
                            Vytvoří kompletní webové stránky, landing pages a e-shopy s moderním designem a optimalizací pro konverze.
                          </p>
                        </div>
                        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100 dark:border-gray-800 text-[12px] text-gray-500 dark:text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>60h</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            <span>50k</span>
                          </div>
                          <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
                            <TrendingUp className="h-3 w-3" />
                            <span>850%</span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-auto">
                          <Button className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 rounded-md h-8 px-3 font-medium text-[13px] flex-1" onClick={handleTryFree}>
                            Vyzkoušet
                          </Button>
                          <Link to="/agenti/ai-webare">
                            <Button variant="outline" className="h-8 px-3 rounded-md text-[13px] font-normal border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900">
                              Detaily
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* AI Analytik */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-md transition-all duration-200 rounded-lg overflow-hidden h-full flex flex-col">
                      <div className="relative aspect-video bg-gray-50 dark:bg-gray-900 overflow-hidden p-6 flex items-center justify-center">
                        <div className="w-14 h-14 text-gray-300 dark:text-gray-700">
                          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="50" y="120" width="22" height="45" rx="4" fill="currentColor" opacity="0.3" />
                            <rect x="80" y="90" width="22" height="75" rx="4" fill="currentColor" opacity="0.5" />
                            <rect x="110" y="70" width="22" height="95" rx="4" fill="currentColor" opacity="0.7" />
                            <rect x="140" y="50" width="22" height="115" rx="4" fill="currentColor" />
                            <path d="M 61 120 L 91 90 L 121 70 L 151 50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            <circle cx="61" cy="120" r="5" fill="currentColor" />
                            <circle cx="91" cy="90" r="5" fill="currentColor" />
                            <circle cx="121" cy="70" r="5" fill="currentColor" />
                            <circle cx="151" cy="50" r="5" fill="currentColor" />
                          </svg>
                        </div>
                      </div>
                      <div className="p-5 flex flex-col flex-grow">
                        <div className="mb-3">
                          <div className="flex items-start justify-between mb-1.5">
                            <h3 className="text-base font-semibold text-gray-950 dark:text-white">AI Analytik</h3>
                            <Badge className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-0 px-2 py-0.5 text-[10px] font-medium rounded uppercase tracking-wider">ANALYTICS</Badge>
                          </div>
                          <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">
                            Analyzuje data z vašeho byznysu a poskytuje actionable insights pro lepší rozhodování a růst.
                          </p>
                        </div>
                        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100 dark:border-gray-800 text-[12px] text-gray-500 dark:text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>45h</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            <span>35k</span>
                          </div>
                          <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
                            <TrendingUp className="h-3 w-3" />
                            <span>650%</span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-auto">
                          <Button className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 rounded-md h-8 px-3 font-medium text-[13px] flex-1" onClick={handleTryFree}>
                            Vyzkoušet
                          </Button>
                          <Link to="/agenti/ai-analytik">
                            <Button variant="outline" className="h-8 px-3 rounded-md text-[13px] font-normal border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900">
                              Detaily
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* AI Sales */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.16, ease: [0.21, 0.47, 0.32, 0.98] }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-md transition-all duration-200 rounded-lg overflow-hidden h-full flex flex-col">
                      <div className="relative aspect-video bg-gray-50 dark:bg-gray-900 overflow-hidden p-6 flex items-center justify-center">
                        <div className="w-14 h-14 text-gray-300 dark:text-gray-700">
                          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="100" cy="70" r="28" stroke="currentColor" strokeWidth="2.5" />
                            <path d="M 68 98 Q 68 115 85 115 L 115 115 Q 132 115 132 98" stroke="currentColor" strokeWidth="2.5" />
                            <circle cx="90" cy="65" r="4" fill="currentColor" />
                            <circle cx="110" cy="65" r="4" fill="currentColor" />
                            <path d="M 88 80 Q 100 85 112 80" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                            <rect x="50" y="125" width="100" height="50" rx="8" stroke="currentColor" strokeWidth="2.5" />
                            <line x1="70" y1="142" x2="130" y2="142" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                            <line x1="70" y1="158" x2="110" y2="158" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                          </svg>
                        </div>
                      </div>
                      <div className="p-5 flex flex-col flex-grow">
                        <div className="mb-3">
                          <div className="flex items-start justify-between mb-1.5">
                            <h3 className="text-base font-semibold text-gray-950 dark:text-white">AI Sales</h3>
                            <Badge className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-0 px-2 py-0.5 text-[10px] font-medium rounded uppercase tracking-wider">SALES</Badge>
                          </div>
                          <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">
                            Automatizuje prodejní proces od prvního kontaktu po uzavření obchodu s personalizovanou komunikací.
                          </p>
                        </div>
                        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100 dark:border-gray-800 text-[12px] text-gray-500 dark:text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>55h</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            <span>45k</span>
                          </div>
                          <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
                            <TrendingUp className="h-3 w-3" />
                            <span>720%</span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-auto">
                          <Button className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 rounded-md h-8 px-3 font-medium text-[13px] flex-1" onClick={handleTryFree}>
                            Vyzkoušet
                          </Button>
                          <Link to="/agenti/ai-sales">
                            <Button variant="outline" className="h-8 px-3 rounded-md text-[13px] font-normal border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900">
                              Detaily
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* AI Analytik */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.24, ease: [0.21, 0.47, 0.32, 0.98] }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-md transition-all duration-200 rounded-lg overflow-hidden h-full flex flex-col">
                      <div className="relative aspect-video bg-gray-50 dark:bg-gray-900 overflow-hidden p-6 flex items-center justify-center">
                        <div className="w-14 h-14 text-gray-300 dark:text-gray-700">
                          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="2.5" />
                            <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="2.5" />
                            <circle cx="100" cy="100" r="20" stroke="currentColor" strokeWidth="2.5" />
                            <circle cx="100" cy="100" r="10" fill="currentColor" />
                            <line x1="100" y1="40" x2="100" y2="25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                            <line x1="160" y1="100" x2="175" y2="100" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                            <line x1="100" y1="160" x2="100" y2="175" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                            <line x1="40" y1="100" x2="25" y2="100" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                          </svg>
                        </div>
                      </div>
                      <div className="p-5 flex flex-col flex-grow">
                        <div className="mb-3">
                          <div className="flex items-start justify-between mb-1.5">
                            <h3 className="text-base font-semibold text-gray-950 dark:text-white">AI Leads</h3>
                            <Badge className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-0 px-2 py-0.5 text-[10px] font-medium rounded uppercase tracking-wider">LEADS</Badge>
                          </div>
                          <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">
                            Vyhledává a kvalifikuje potenciální zákazníky s AI-powered lead generation a scoring systémem.
                          </p>
                        </div>
                        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100 dark:border-gray-800 text-[12px] text-gray-500 dark:text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>40h</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            <span>30k</span>
                          </div>
                          <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
                            <TrendingUp className="h-3 w-3" />
                            <span>580%</span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-auto">
                          <Button className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 rounded-md h-8 px-3 font-medium text-[13px] flex-1" onClick={handleTryFree}>
                            Vyzkoušet
                          </Button>
                          <Link to="/agenti/ai-leads">
                            <Button variant="outline" className="h-8 px-3 rounded-md text-[13px] font-normal border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900">
                              Detaily
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          {/* Final CTA Section */}
          <section className="py-16 sm:py-20 md:py-24 bg-white dark:bg-gray-950">
            <div className="container mx-auto px-4 sm:px-6 md:px-8">
              <div className="max-w-3xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-6 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                  <span className="text-base">🚀</span>
                  <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Začněte dnes</span>
                </div>
                
                <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-gray-950 dark:text-white mb-3 leading-[1.2] tracking-[-0.03em]">
                  Zkuste to na vlastní kůži
                </h2>
                
                <p className="text-sm sm:text-[15px] text-gray-600 dark:text-gray-400 mb-10 max-w-xl mx-auto leading-normal">
                  Nejlepší způsob, jak zjistit jestli vám AI pomůže, je vyzkoušet si to. Zdarma, bez závazků.
                </p>

                {/* Simple 3-step process */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                  <div className="text-center">
                    <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-md flex items-center justify-center text-white dark:text-gray-900 font-semibold text-base mx-auto mb-3">
                      1
                    </div>
                    <h3 className="text-sm font-semibold text-gray-950 dark:text-white mb-1.5">Vyberte nástroj</h3>
                    <p className="text-[12px] text-gray-600 dark:text-gray-400">Agenta nebo rychlou funkci</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-md flex items-center justify-center text-white dark:text-gray-900 font-semibold text-base mx-auto mb-3">
                      2
                    </div>
                    <h3 className="text-sm font-semibold text-gray-950 dark:text-white mb-1.5">Popište potřebu</h3>
                    <p className="text-[12px] text-gray-600 dark:text-gray-400">Čím konkrétněji, tím lepší</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-md flex items-center justify-center text-white dark:text-gray-900 font-semibold text-base mx-auto mb-3">
                      3
                    </div>
                    <h3 className="text-sm font-semibold text-gray-950 dark:text-white mb-1.5">Upravte výsledek</h3>
                    <p className="text-[12px] text-gray-600 dark:text-gray-400">AI dá základ, vy doladíte</p>
                  </div>
                </div>
                
                <Button 
                  size="lg"
                  onClick={handleTryFree}
                  className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 h-10 px-5 text-sm font-medium rounded-md shadow-sm hover:shadow-md transition-all duration-200 group mb-6"
                >
                  <span className="flex items-center justify-center">
                    Začít zdarma
                    <ArrowRight className="h-3.5 w-3.5 ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </Button>
                
                <div className="flex flex-wrap items-center justify-center gap-5 text-[12px] text-gray-500 dark:text-gray-500">
                  <span>Registrace zdarma</span>
                  <span>Rychlá aktivace</span>
                  <span>Český support</span>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Registration Modal */}
        <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
          <DialogContent className="sm:max-w-md mx-auto border-0 bg-transparent shadow-none p-0">
            <div className="bg-white dark:bg-card rounded-lg shadow-2xl border border-gray-200 dark:border-gray-800">
              <DialogHeader className="text-center p-6 border-b border-gray-100 dark:border-gray-800">
                <div className="w-12 h-12 mx-auto mb-4 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-white dark:text-gray-900" />
                </div>
                <DialogTitle className="text-xl font-medium text-gray-950 dark:text-foreground">
                  {showRegistrationForm ? "Vytvořit účet" : "Začněte za 30 sekund"}
                </DialogTitle>
              </DialogHeader>
              
              <div className="p-6">
                {!showRegistrationForm ? (
                  <>
                    <div className="text-center mb-6">
                      <h3 className="text-base font-medium text-gray-950 dark:text-foreground mb-2">
                        Aktivujte svého AI asistenta
                      </h3>
                      <p className="text-[13px] text-gray-600 dark:text-muted-foreground">
                        Vytvořte si účet zdarma a začněte využívat AI
                      </p>
                    </div>

                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                        <span className="text-[13px] text-gray-700 dark:text-muted-foreground">Vyzkoušet zdarma, bez závazků</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                        <span className="text-[13px] text-gray-700 dark:text-muted-foreground">Aktivace za 30 sekund</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                        <span className="text-[13px] text-gray-700 dark:text-muted-foreground">České servery, GDPR</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Button 
                        className="w-full bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 h-10 text-sm font-medium rounded-md shadow-sm hover:shadow-md transition-all duration-200"
                        onClick={() => setShowRegistrationForm(true)}
                      >
                        Vytvořit účet zdarma
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-center mb-6">
                      <h3 className="text-base font-medium text-gray-950 dark:text-foreground mb-2">
                        Začněte zdarma
                      </h3>
                      <p className="text-[13px] text-gray-600 dark:text-muted-foreground">
                        Vytvořte si účet a objevte svět AI agentů
                      </p>
                    </div>

                    <div className="mb-4">
                      <Button 
                        type="button" 
                        variant="outline"
                        size="lg"
                        className="w-full h-10 border border-gray-300 dark:border-border hover:bg-gray-50 dark:hover:bg-accent text-gray-700 dark:text-foreground font-normal text-sm rounded-md"
                        onClick={handleGoogleAuth}
                        disabled={isRegistering}
                      >
                        <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        Pokračovat s Google
                      </Button>
                    </div>

                    <div className="relative my-4">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200 dark:border-border" />
                      </div>
                      <div className="relative flex justify-center text-xs">
                        <span className="bg-white dark:bg-card px-2 text-gray-500 dark:text-muted-foreground">
                          nebo pomocí emailu
                        </span>
                      </div>
                    </div>

                    <form onSubmit={handleRegistration} className="space-y-3">
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-[13px] font-medium text-gray-700 dark:text-foreground">
                          Emailová adresa
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                          <Input 
                            id="email"
                            type="email"
                            placeholder="vas@email.cz"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="pl-9 h-9 text-sm border-gray-200 dark:border-border rounded-md"
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-1.5">
                        <label htmlFor="password" className="text-[13px] font-medium text-gray-700 dark:text-foreground">
                          Heslo
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                          <Input 
                            id="password"
                            type="password"
                            placeholder="Minimálně 8 znaků"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-9 h-9 text-sm border-gray-200 dark:border-border rounded-md"
                            required
                            minLength={8}
                          />
                        </div>
                      </div>
                      
                      <Button 
                        type="submit" 
                        size="lg"
                        className="w-full h-10 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 font-medium text-sm rounded-md shadow-sm hover:shadow-md transition-all duration-200 mt-4"
                        disabled={isRegistering}
                      >
                        {isRegistering ? (
                          <>
                            <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                            Vytváří se účet...
                          </>
                        ) : (
                          "Vytvořit účet"
                        )}
                      </Button>
                    </form>

                    <div className="text-center mt-4">
                      <Button 
                        variant="ghost"
                        className="text-[13px] text-gray-500 dark:text-muted-foreground hover:text-gray-700 dark:hover:text-foreground h-8"
                        onClick={() => setShowRegistrationForm(false)}
                      >
                        Zpět
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Image Modal */}
        <Dialog open={showImageModal} onOpenChange={setShowImageModal}>
          <DialogContent className="max-w-[95vw] w-full h-[95vh] p-0 border-0 bg-transparent shadow-none">
            <div className="relative h-full overflow-hidden">
              <button
                onClick={() => setShowImageModal(false)}
                className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors duration-300"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              {selectedImage && (
                <div className="h-full flex items-center justify-center p-4">
                  <img 
                    src={selectedImage.src} 
                    alt={selectedImage.alt}
                    className="max-h-full max-w-full object-contain shadow-2xl"
                  />
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Video Modal */}
        <Dialog open={showVideoModal} onOpenChange={setShowVideoModal}>
          <DialogContent className="max-w-4xl w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg">
            <DialogHeader>
              <DialogTitle className="text-lg font-medium text-gray-950 dark:text-white mb-1">
                Rychlé funkce v akci
              </DialogTitle>
              <DialogDescription className="text-[13px] text-gray-600 dark:text-gray-400">
                Podívejte se na praktickou ukázku používání rychlých funkcí platformy
              </DialogDescription>
            </DialogHeader>
            
            <div className="aspect-video rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center mb-3 mx-auto">
                    <Play className="h-8 w-8 text-white dark:text-gray-900" />
                  </div>
                  <h3 className="text-base font-medium text-gray-950 dark:text-white mb-1.5">
                    Video se připravuje
                  </h3>
                  <p className="text-[13px] text-gray-600 dark:text-gray-400">
                    Brzy zde bude dostupná videoukázka všech rychlých funkcí
                  </p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      </LayoutWrapper>
    </>
  );
};

export default PlatformPage; 