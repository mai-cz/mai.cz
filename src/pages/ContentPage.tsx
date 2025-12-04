import { useState, useEffect } from "react";
import LayoutWrapper from "@/components/LayoutWrapper";
import { Helmet } from "react-helmet";
import { Newspaper, GraduationCap, BookOpen, Wrench } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";
import { commonThemeClasses } from "@/lib/theme-colors";

// Import separated content components
import NovinkyContent from "@/components/content/NovinkyContent";
import AkademieContent from "@/components/content/AkademieContent";
import TutorialyContent from "@/components/content/TutorialyContent";
import NastrojeContent from "@/components/content/NastrojeContent";
import DemoRychleFunkceContent from "@/components/content/DemoRychleFunkceContent";

type NewsArticle = Tables<"news_articles">;
type Course = Tables<"courses">;
type Tutorial = Tables<"tutorials">;

// AI Tools data - Comprehensive list of current AI tools
interface AITool {
  id: string;
  name: string;
  description: string;
  category: string;
  useCase: string;
  url: string;
  isPaid: boolean;
  userCount: string; // Replace rating with user count
  isPopular?: boolean;
  favicon?: string;
}

const aiTools: AITool[] = [
  // Text & Language Models
  { id: "1", name: "ChatGPT", description: "Nejpokročilejší konverzační AI od OpenAI pro texty a kód", category: "Text", useCase: "Konverzace", url: "https://chat.openai.com", isPaid: true, userCount: "100M+", isPopular: true, favicon: "https://chat.openai.com/favicon.ico" },
  { id: "2", name: "Claude", description: "Anthropic AI asistent s pokročilou analýzou dokumentů", category: "Text", useCase: "Analýza", url: "https://claude.ai", isPaid: true, userCount: "10M+", isPopular: true, favicon: "https://claude.ai/favicon.ico" },
  { id: "3", name: "Gemini", description: "Google AI s multimodálními schopnostmi", category: "Text", useCase: "Výzkum", url: "https://gemini.google.com", isPaid: false, userCount: "50M+", isPopular: true, favicon: "https://www.google.com/favicon.ico" },
  { id: "4", name: "Perplexity", description: "AI vyhledávač s aktuálními informacemi", category: "Text", useCase: "Výzkum", url: "https://perplexity.ai", isPaid: true, userCount: "5M+", favicon: "https://perplexity.ai/favicon.ico" },
  { id: "5", name: "Grammarly", description: "AI asistent pro kontrolu gramatiky a stylu psaní", category: "Text", useCase: "Editace", url: "https://grammarly.com", isPaid: true, userCount: "30M+", favicon: "https://static.grammarly.com/assets/files/6a9161ce02b1a09c3b7f2ea3dd6e77dd/favicon-32x32.png" },
  { id: "6", name: "Notion AI", description: "AI funkce pro produktivitu a organizaci poznámek", category: "Text", useCase: "Produktivita", url: "https://notion.so", isPaid: true, userCount: "20M+", favicon: "https://www.notion.so/favicon.ico" },
  { id: "7", name: "Jasper", description: "AI copywriting pro marketingový obsah", category: "Text", useCase: "Marketing", url: "https://jasper.ai", isPaid: true, userCount: "2M+", favicon: "https://cdn.jasper.ai/assets/img/favicon/favicon-32x32.png" },
  { id: "8", name: "Copy.ai", description: "AI asistent pro tvorbu marketingového obsahu", category: "Text", useCase: "Marketing", url: "https://copy.ai", isPaid: true, userCount: "1M+", favicon: "https://copy.ai/favicon.ico" },
  { id: "9", name: "Writesonic", description: "AI nástroj pro copywriting a tvorbu obsahu", category: "Text", useCase: "Marketing", url: "https://writesonic.com", isPaid: true, userCount: "3M+", favicon: "https://writesonic.com/favicon.ico" },
  { id: "10", name: "QuillBot", description: "AI nástroj pro přeformulování a zlepšování textu", category: "Text", useCase: "Editace", url: "https://quillbot.com", isPaid: true, userCount: "15M+", favicon: "https://quillbot.com/favicon.ico" },
  
  // Image & Visual AI
  { id: "11", name: "Midjourney", description: "Nejkvalitnější AI generátor obrázků z textových popisů", category: "Obrázky", useCase: "Kreativita", url: "https://midjourney.com", isPaid: true, userCount: "15M+", isPopular: true, favicon: "https://cdn.midjourney.com/favicon.ico" },
  { id: "12", name: "DALL-E 3", description: "OpenAI nástroj pro generování obrázků", category: "Obrázky", useCase: "Kreativita", url: "https://openai.com/dall-e-3", isPaid: true, userCount: "8M+", isPopular: true, favicon: "https://openai.com/favicon.ico" },
  { id: "13", name: "Stable Diffusion", description: "Open-source AI pro generování obrázků", category: "Obrázky", useCase: "Kreativita", url: "https://stability.ai", isPaid: false, userCount: "5M+", favicon: "https://stability.ai/favicon.ico" },
  { id: "14", name: "Leonardo AI", description: "AI platforma pro tvorbu uměleckých děl", category: "Obrázky", useCase: "Kreativita", url: "https://leonardo.ai", isPaid: true, userCount: "2M+", favicon: "https://leonardo.ai/favicon.ico" },
  { id: "15", name: "Firefly", description: "Adobe AI pro generování obrázků a efektů", category: "Obrázky", useCase: "Design", url: "https://firefly.adobe.com", isPaid: true, userCount: "6M+", favicon: "https://www.adobe.com/favicon.ico" },
  { id: "16", name: "Canva AI", description: "AI funkce pro grafický design a prezentace", category: "Design", useCase: "Marketing", url: "https://canva.com", isPaid: false, userCount: "135M+", isPopular: true, favicon: "https://static.canva.com/web/images/favicon-1.ico" },
  { id: "17", name: "Figma AI", description: "AI asistent pro UX/UI design a prototyping", category: "Design", useCase: "Prototyping", url: "https://figma.com", isPaid: false, userCount: "4M+", favicon: "https://static.figma.com/app/icon/1/favicon.ico" },
  { id: "18", name: "Photoshop AI", description: "Adobe AI nástroje integrované v Photoshopu", category: "Design", useCase: "Editace", url: "https://adobe.com/photoshop", isPaid: true, userCount: "25M+", favicon: "https://www.adobe.com/favicon.ico" },
  { id: "19", name: "Remove.bg", description: "AI pro automatické odstraňování pozadí", category: "Obrázky", useCase: "Editace", url: "https://remove.bg", isPaid: true, userCount: "12M+", favicon: "https://www.remove.bg/favicon-32x32.png" },
  { id: "20", name: "Upscale.media", description: "AI pro zvětšování a zlepšování kvality obrázků", category: "Obrázky", useCase: "Editace", url: "https://upscale.media", isPaid: true, userCount: "500K+", favicon: "https://upscale.media/favicon.ico" },
  
  // Video & Animation
  { id: "21", name: "Runway ML", description: "Pokročilé AI nástroje pro video editaci a generování", category: "Video", useCase: "Tvorba obsahu", url: "https://runwayml.com", isPaid: true, userCount: "3M+", isPopular: true, favicon: "https://runwayml.com/favicon.ico" },
  { id: "22", name: "Pika Labs", description: "AI pro generování krátkých videí z textu", category: "Video", useCase: "Tvorba obsahu", url: "https://pika.art", isPaid: true, userCount: "1M+", favicon: "https://pika.art/favicon.ico" },
  { id: "23", name: "Stable Video", description: "AI pro generování videí od Stability AI", category: "Video", useCase: "Tvorba obsahu", url: "https://stability.ai/video", isPaid: true, userCount: "800K+", favicon: "https://stability.ai/favicon.ico" },
  { id: "24", name: "Luma AI", description: "3D zachytávání a generování videí", category: "Video", useCase: "3D modelování", url: "https://lumalabs.ai", isPaid: false, userCount: "2M+", favicon: "https://lumalabs.ai/favicon.ico" },
  { id: "25", name: "D-ID", description: "AI pro tvorbu talking head videí", category: "Video", useCase: "Prezentace", url: "https://d-id.com", isPaid: true, userCount: "1.5M+", favicon: "https://d-id.com/favicon.ico" },
  { id: "26", name: "Synthesia", description: "AI avatary pro tvorbu prezentačních videí", category: "Video", useCase: "Prezentace", url: "https://synthesia.io", isPaid: true, userCount: "1.2M+", favicon: "https://synthesia.io/favicon.ico" },
  { id: "27", name: "Kapwing AI", description: "AI nástroje pro video editaci online", category: "Video", useCase: "Editace", url: "https://kapwing.com", isPaid: true, userCount: "6M+", favicon: "https://kapwing.com/favicon.ico" },
  
  // Audio & Voice
  { id: "28", name: "ElevenLabs", description: "Nejkvalitnější AI hlasové klonování a TTS", category: "Audio", useCase: "Dabbing", url: "https://elevenlabs.io", isPaid: true, userCount: "1M+", isPopular: true, favicon: "https://elevenlabs.io/favicon.ico" },
  { id: "29", name: "Murf AI", description: "AI hlasový generátor pro prezentace", category: "Audio", useCase: "Prezentace", url: "https://murf.ai", isPaid: true, userCount: "4M+", favicon: "https://murf.ai/favicon.ico" },
  { id: "30", name: "Speechify", description: "AI text-to-speech pro čtení dokumentů", category: "Audio", useCase: "Produktivita", url: "https://speechify.com", isPaid: true, userCount: "25M+", favicon: "https://speechify.com/favicon.ico" },
  { id: "31", name: "Otter.ai", description: "AI přepis a poznámky z meetingů", category: "Audio", useCase: "Meetingy", url: "https://otter.ai", isPaid: false, userCount: "5M+", favicon: "https://otter.ai/favicon.ico" },
  { id: "32", name: "Descript", description: "AI editace audia a videa pomocí textu", category: "Audio", useCase: "Editace", url: "https://descript.com", isPaid: true, userCount: "1M+", favicon: "https://descript.com/favicon.ico" },
  { id: "33", name: "Adobe Podcast", description: "AI pro zlepšování kvality audio nahrávek", category: "Audio", useCase: "Editace", url: "https://podcast.adobe.com", isPaid: false, userCount: "2M+", favicon: "https://www.adobe.com/favicon.ico" },
  { id: "34", name: "Suno AI", description: "AI pro generování hudby z textových popisů", category: "Audio", useCase: "Hudba", url: "https://suno.ai", isPaid: true, userCount: "3M+", favicon: "https://suno.ai/favicon.ico" },
  { id: "35", name: "AIVA", description: "AI skladatel pro tvorbu hudby", category: "Audio", useCase: "Hudba", url: "https://aiva.ai", isPaid: true, userCount: "200K+", favicon: "https://aiva.ai/favicon.ico" },
  
  // Code & Development
  { id: "36", name: "GitHub Copilot", description: "AI asistent pro programování od GitHubu", category: "Kód", useCase: "Vývoj", url: "https://github.com/copilot", isPaid: true, userCount: "5M+", isPopular: true, favicon: "https://github.com/favicon.ico" },
  { id: "37", name: "Cursor", description: "AI-first code editor s pokročilými funkcemi", category: "Kód", useCase: "Vývoj", url: "https://cursor.sh", isPaid: true, userCount: "500K+", isPopular: true, favicon: "https://cursor.sh/favicon.ico" },
  { id: "38", name: "v0", description: "AI nástroj pro generování UI komponent od Vercel", category: "Kód", useCase: "Frontend", url: "https://v0.dev", isPaid: false, userCount: "1M+", favicon: "https://v0.dev/favicon.ico" },
  { id: "39", name: "Replit AI", description: "AI asistent pro online coding a učení", category: "Kód", useCase: "Učení", url: "https://replit.com", isPaid: false, userCount: "20M+", favicon: "https://replit.com/favicon.ico" },
  { id: "40", name: "Tabnine", description: "AI autocompletování kódu pro všechny IDE", category: "Kód", useCase: "Vývoj", url: "https://tabnine.com", isPaid: true, userCount: "2M+", favicon: "https://tabnine.com/favicon.ico" },
  { id: "41", name: "CodeWhisperer", description: "Amazon AI asistent pro programování", category: "Kód", useCase: "Vývoj", url: "https://aws.amazon.com/codewhisperer", isPaid: false, userCount: "3M+", favicon: "https://aws.amazon.com/favicon.ico" },
  { id: "42", name: "Codeium", description: "Bezplatný AI asistent pro kód", category: "Kód", useCase: "Vývoj", url: "https://codeium.com", isPaid: false, userCount: "1.5M+", favicon: "https://codeium.com/favicon.ico" },
  
  // Productivity & Business
  { id: "43", name: "Zapier AI", description: "AI automatizace pro business procesy", category: "Automatizace", useCase: "Business", url: "https://zapier.com/ai", isPaid: true, userCount: "6M+", favicon: "https://zapier.com/favicon.ico" },
  { id: "44", name: "Monday.com AI", description: "AI funkce pro projektový management", category: "Produktivita", useCase: "Management", url: "https://monday.com", isPaid: true, userCount: "180K+", favicon: "https://monday.com/favicon.ico" },
  { id: "45", name: "Gamma", description: "AI pro tvorbu prezentací a dokumentů", category: "Produktivita", useCase: "Prezentace", url: "https://gamma.app", isPaid: true, userCount: "2M+", favicon: "https://gamma.app/favicon.ico" },
  { id: "46", name: "Beautiful.AI", description: "AI asistent pro tvorbu prezentací", category: "Produktivita", useCase: "Prezentace", url: "https://beautiful.ai", isPaid: true, userCount: "800K+", favicon: "https://beautiful.ai/favicon.ico" },
  { id: "47", name: "Tome", description: "AI storytelling platforma pro prezentace", category: "Produktivita", useCase: "Prezentace", url: "https://tome.app", isPaid: true, userCount: "1.5M+", favicon: "https://tome.app/favicon.ico" },
  { id: "48", name: "Krisp", description: "AI pro potlačení hluku během hovorů", category: "Produktivita", useCase: "Meetingy", url: "https://krisp.ai", isPaid: true, userCount: "8M+", favicon: "https://krisp.ai/favicon.ico" },
  
  // AI Agents & Platforms
  { id: "49", name: "AutoGPT", description: "Autonomní AI agent pro složité úkoly", category: "Agenti", useCase: "Automatizace", url: "https://autogpt.net", isPaid: false, userCount: "300K+", favicon: "https://autogpt.net/favicon.ico" },
  { id: "50", name: "LangChain", description: "Framework pro vývoj AI aplikací", category: "Platformy", useCase: "Vývoj", url: "https://langchain.com", isPaid: false, userCount: "100K+", favicon: "https://python.langchain.com/img/favicon.ico" },
  { id: "51", name: "LangFlow", description: "Vizuální nástroj pro tvorbu AI workflow", category: "Platformy", useCase: "No-code", url: "https://langflow.org", isPaid: false, userCount: "50K+", favicon: "https://langflow.org/favicon.ico" },
  { id: "52", name: "Flowise", description: "Drag & drop nástroj pro AI aplikace", category: "Platformy", useCase: "No-code", url: "https://flowiseai.com", isPaid: false, userCount: "80K+", favicon: "https://flowiseai.com/favicon.ico" },
  { id: "53", name: "Make.com", description: "No-code automatizace s AI integrací", category: "Automatizace", useCase: "Business", url: "https://make.com", isPaid: true, userCount: "500K+", favicon: "https://make.com/favicon.ico" },
  { id: "54", name: "n8n", description: "Open-source workflow automatizace", category: "Automatizace", useCase: "Business", url: "https://n8n.io", isPaid: false, userCount: "200K+", favicon: "https://n8n.io/favicon.ico" },
  
  // Search & Research
  { id: "55", name: "Phind", description: "AI vyhledávač specializovaný na programování", category: "Text", useCase: "Vývoj", url: "https://phind.com", isPaid: false, userCount: "2M+", favicon: "https://phind.com/favicon.ico" },
  { id: "56", name: "You.com", description: "AI vyhledávač s personalizací", category: "Text", useCase: "Výzkum", url: "https://you.com", isPaid: false, userCount: "25M+", favicon: "https://you.com/favicon.ico" },
  { id: "57", name: "Consensus", description: "AI pro vyhledávání ve vědeckých publikacích", category: "Text", useCase: "Výzkum", url: "https://consensus.app", isPaid: true, userCount: "1M+", favicon: "https://consensus.app/favicon.ico" },
  { id: "58", name: "Semantic Scholar", description: "AI-powered akademický vyhledávač", category: "Text", useCase: "Výzkum", url: "https://semanticscholar.org", isPaid: false, userCount: "60M+", favicon: "https://www.semanticscholar.org/favicon.ico" },
  
  // Specialized Tools
  { id: "59", name: "Loom AI", description: "AI funkce pro nahrávání a editaci screencastů", category: "Video", useCase: "Komunikace", url: "https://loom.com", isPaid: true, userCount: "21M+", favicon: "https://loom.com/favicon.ico" },
  { id: "60", name: "Calendly AI", description: "AI asistent pro plánování meetingů", category: "Produktivita", useCase: "Plánování", url: "https://calendly.com", isPaid: true, userCount: "20M+", favicon: "https://calendly.com/favicon.ico" },
  { id: "61", name: "Superhuman", description: "AI-powered email klient", category: "Produktivita", useCase: "Email", url: "https://superhuman.com", isPaid: true, userCount: "500K+", favicon: "https://superhuman.com/favicon.ico" },
  { id: "62", name: "Lavender", description: "AI asistent pro sales emaily", category: "Text", useCase: "Sales", url: "https://lavender.ai", isPaid: true, userCount: "750K+", favicon: "https://lavender.ai/favicon.ico" },
  { id: "63", name: "Crystal", description: "AI pro analýzu osobnosti v komunikaci", category: "Text", useCase: "Komunikace", url: "https://crystalknows.com", isPaid: true, userCount: "1M+", favicon: "https://crystalknows.com/favicon.ico" },
  { id: "64", name: "Topaz Labs", description: "AI pro zlepšování kvality fotek a videí", category: "Obrázky", useCase: "Editace", url: "https://topazlabs.com", isPaid: true, userCount: "3M+", favicon: "https://topazlabs.com/favicon.ico" }
];

const ContentPage = () => {
  const [activeTab, setActiveTab] = useState("demo-agenti");
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [loading, setLoading] = useState(true);

  // Handle URL hash navigation
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && ['demo-agenti', 'demo-rychle-funkce', 'novinky', 'akademie', 'nastroje'].includes(hash)) {
      setActiveTab(hash);
    }
  }, []);

  // Helper funkce pro skloňování
  const getCountLabel = (count: number, singular: string, few: string, many: string) => {
    if (count === 1) return singular;
    if (count >= 2 && count <= 4) return few;
    return many;
  };

  // Načítání dat ze Supabase pro počítání v kategorických tabech
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Načítání novinek
        const { data: newsData, error: newsError } = await supabase
          .from("news_articles")
          .select("*")
          .order("published_at", { ascending: false })
          .limit(20);

        if (newsError) {
          console.error("Error fetching news:", newsError);
        } else {
          setNewsArticles(newsData || []);
        }

        // Načítání kurzů
        const { data: coursesData, error: coursesError } = await supabase
          .from("courses")
          .select("*")
          .order("created_at", { ascending: false });

        if (coursesError) {
          console.error("Error fetching courses:", coursesError);
        } else {
          setCourses(coursesData || []);
        }

        // Načítání tutoriálů
        const { data: tutorialsData, error: tutorialsError } = await supabase
          .from("tutorials")
          .select("*")
          .order("created_at", { ascending: false });

        if (tutorialsError) {
          console.error("Error fetching tutorials:", tutorialsError);
        } else {
          setTutorials(tutorialsData || []);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Kategorie obsahu
  const contentCategories = [
    {
      id: "demo-agenti",
      title: "Demo Agenti",
      description: "Výstupy agentů a ukázky",
      icon: <BookOpen className="h-5 w-5" />,
      color: "green",
      gradient: "from-green-500 to-emerald-600",
      count: "0",
      countLabel: "ukázek",
      comingSoon: true
    },
    {
      id: "demo-rychle-funkce",
      title: "Demo Rychlé Funkce",
      description: "AI nástroje pro každodenní použití",
      icon: <Wrench className="h-5 w-5" />,
      color: "blue",
      gradient: "from-blue-500 to-cyan-600",
      count: "68",
      countLabel: "funkcí"
    },
    {
      id: "novinky",
      title: "Novinky",
      description: "Nejnovější zprávy ze světa AI",
      icon: <Newspaper className="h-5 w-5" />,
      color: "purple",
      gradient: "from-purple-500 to-pink-600",
      count: `${newsArticles.length}`,
      countLabel: getCountLabel(newsArticles.length, "článek", "články", "článků")
    },
    {
      id: "akademie", 
      title: "Akademie",
      description: "Kurzy a vzdělávací materiály",
      icon: <GraduationCap className="h-5 w-5" />,
      color: "blue",
      gradient: "from-blue-500 to-cyan-600",
      count: "0",
      countLabel: "kurzů",
      comingSoon: false
    },
    {
      id: "nastroje",
      title: "Nástroje", 
      description: "Přehled nejlepších AI nástrojů",
      icon: <Wrench className="h-5 w-5" />,
      color: "orange",
      gradient: "from-orange-500 to-red-600",
      count: "105",
      countLabel: "nástrojů"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Obsah - MAI.cz</title>
        <meta name="description" content="Nejnovější obsah ze světa AI - novinky, kurzy a vzdělávací materiály pro práci s AI agenty." />
        <meta property="og:title" content="Obsah - MAI.cz" />
        <meta property="og:description" content="Nejnovější obsah ze světa AI - novinky, kurzy a vzdělávací materiály pro práci s AI agenty." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/ai-platform-meta.png" />
        <meta name="robots" content="index, follow" />
      </Helmet>
      
      <LayoutWrapper>
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-950 dark:to-gray-900">
        <main className="flex-grow">
          {/* Content Tabs - Spotify Style */}
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            {/* Hero Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
                Obsah a <span className="text-blue-600 dark:text-blue-400">nástroje</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Vyzkoušejte AI agenty, prozkoumejte nástroje a sledujte nejnovější trendy
              </p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              {/* Tab Navigation - Spotify Clean */}
              <div className="mb-16">
                <TabsList className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4 bg-transparent p-0 w-full">
                  {contentCategories.map((category) => (
                    <TabsTrigger 
                      key={category.id}
                      value={category.id}
                      disabled={category.comingSoon}
                      className={`
                        group relative flex flex-col items-center gap-2 sm:gap-3 py-4 sm:py-6 px-3 sm:px-6 min-h-[120px] sm:min-h-[140px]
                        rounded-2xl border-0 shadow-md overflow-hidden transition-all duration-200
                        disabled:opacity-50 disabled:cursor-not-allowed
                        ${activeTab === category.id 
                          ? 'bg-blue-600 dark:bg-blue-600 text-white transform scale-[1.02] shadow-lg' 
                          : 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white hover:shadow-lg hover:transform hover:scale-[1.02]'
                        }
                      `}
                    >
                      {/* Icon */}
                      <div className={`
                        relative z-10 flex items-center justify-center w-12 h-12 rounded-2xl transition-all duration-200
                        ${activeTab === category.id 
                          ? 'bg-white/20 text-white' 
                          : 'bg-blue-600 dark:bg-blue-600 text-white group-hover:scale-110'
                        }
                      `}>
                        {category.icon}
                      </div>
                      
                      {/* Content */}
                      <div className="relative z-10 text-center w-full">
                        <h3 className={`font-bold text-sm sm:text-base mb-1 ${
                          activeTab === category.id ? 'text-white' : 'text-gray-900 dark:text-white'
                        }`}>
                          {category.title}
                        </h3>
                        
                        {/* Description - hidden on mobile */}
                        <p className={`text-xs mb-2 hidden md:block ${
                          activeTab === category.id ? 'text-white/90' : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          {category.description}
                        </p>
                        
                        {/* Count Badge */}
                        <Badge 
                          variant="secondary" 
                          className={`text-xs font-semibold rounded-full ${
                            activeTab === category.id 
                              ? 'bg-white/20 text-white border-0' 
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-0'
                          }`}
                        >
                          {category.count} {category.countLabel}
                        </Badge>
                      </div>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {/* Tab Content Components */}
              <TabsContent value="demo-agenti">
                <TutorialyContent />
              </TabsContent>

              <TabsContent value="demo-rychle-funkce">
                <DemoRychleFunkceContent />
              </TabsContent>

              <TabsContent value="novinky">
                <NovinkyContent />
              </TabsContent>

              <TabsContent value="akademie">
                <AkademieContent />
              </TabsContent>

              <TabsContent value="nastroje" data-section="nastroje">
                <NastrojeContent />
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
      </LayoutWrapper>
    </>
  );
};

export default ContentPage;
