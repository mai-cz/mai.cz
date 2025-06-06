import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";
import { FileText, Newspaper, GraduationCap, BookOpen, Wrench, Lightbulb, ArrowRight, Calendar, Clock, ExternalLink, Play, Download, Users, Search, Sparkles, Filter, Video, Star, Zap, Cpu, Palette, Mic, Brain, Rocket, Globe, Shield, Image, PenTool, MessageSquare, BarChart3, Database, Mail, Camera, Megaphone, TrendingUp, Layers, Code, Edit3, Target, Headphones, Music, X, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";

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
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("novinky");
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [loading, setLoading] = useState(true);
  
  // AI Tools filtering
  const [selectedCategory, setSelectedCategory] = useState<string>("Vše");
  const [selectedUseCase, setSelectedUseCase] = useState<string>("Vše");
  const [showOnlyPopular, setShowOnlyPopular] = useState<boolean>(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Helper funkce pro skloňování
  const getCountLabel = (count: number, singular: string, few: string, many: string) => {
    if (count === 1) return singular;
    if (count >= 2 && count <= 4) return few;
    return many;
  };

  // Get unique categories and use cases for filtering with enhanced styling
  const categories = [
    { name: "Vše", icon: Globe, color: "bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200" },
    { name: "Text", icon: FileText, color: "bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200" },
    { name: "Obrázky", icon: Image, color: "bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200" },
    { name: "Design", icon: Palette, color: "bg-pink-50 hover:bg-pink-100 text-pink-700 border-pink-200" },
    { name: "Video", icon: Video, color: "bg-green-50 hover:bg-green-100 text-green-700 border-green-200" },
    { name: "Audio", icon: Mic, color: "bg-yellow-50 hover:bg-yellow-100 text-yellow-700 border-yellow-200" },
    { name: "Kód", icon: Code, color: "bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200" },
    { name: "Produktivita", icon: Zap, color: "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200" },
    { name: "Platformy", icon: Layers, color: "bg-cyan-50 hover:bg-cyan-100 text-cyan-700 border-cyan-200" },
    { name: "Agenti", icon: Brain, color: "bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200" },
    { name: "Automatizace", icon: ArrowRight, color: "bg-red-50 hover:bg-red-100 text-red-700 border-red-200" }
  ];

  const useCases = [
    { name: "Vše", icon: Globe, color: "bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200" },
    { name: "Konverzace", icon: MessageSquare, color: "bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200" },
    { name: "Analýza", icon: BarChart3, color: "bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200" },
    { name: "Výzkum", icon: Brain, color: "bg-green-50 hover:bg-green-100 text-green-700 border-green-200" },
    { name: "Editace", icon: Edit3, color: "bg-yellow-50 hover:bg-yellow-100 text-yellow-700 border-yellow-200" },
    { name: "Kreativita", icon: Sparkles, color: "bg-pink-50 hover:bg-pink-100 text-pink-700 border-pink-200" },
    { name: "Marketing", icon: Megaphone, color: "bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200" },
    { name: "Vývoj", icon: Code, color: "bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200" },
    { name: "Business", icon: TrendingUp, color: "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200" },
    { name: "Prezentace", icon: Target, color: "bg-cyan-50 hover:bg-cyan-100 text-cyan-700 border-cyan-200" },
    { name: "Hudba", icon: Music, color: "bg-red-50 hover:bg-red-100 text-red-700 border-red-200" }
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

  // Kategorie obsahu
  const contentCategories = [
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
      count: `${courses.length}`,
      countLabel: getCountLabel(courses.length, "kurz", "kurzy", "kurzů")
    },
    {
      id: "tutorialy",
      title: "AI v Akci",
      description: "Praktické návody krok za krokem",
      icon: <BookOpen className="h-5 w-5" />,
      color: "green",
      gradient: "from-green-500 to-emerald-600",
      count: `${tutorials.length}`,
      countLabel: getCountLabel(tutorials.length, "tutoriál", "tutoriály", "tutoriálů"),
      comingSoon: tutorials.length === 0
    },
    {
      id: "nastroje",
      title: "Nástroje", 
      description: "Přehled nejlepších AI nástrojů",
      icon: <Wrench className="h-5 w-5" />,
      color: "orange",
      gradient: "from-orange-500 to-red-600",
      count: `${aiTools.length}`,
      countLabel: getCountLabel(aiTools.length, "nástroj", "nástroje", "nástrojů")
    }
  ];

  // Načítání dat ze Supabase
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

  const filteredNews = newsArticles.filter(article =>
    searchTerm === "" || 
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (article.excerpt && article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (article.category && article.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredCourses = courses.filter(course =>
    searchTerm === "" ||
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.level.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTutorials = tutorials.filter(tutorial =>
    searchTerm === "" ||
    tutorial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tutorial.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tutorial.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Helper funkce pro formátování data
  const formatDate = (dateString: string | null) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString('cs-CZ');
  };

  // Helper funkce pro read time
  const formatReadTime = (readTime: number | null) => {
    if (!readTime) return "5 min";
    return `${readTime} min`;
  };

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

  // Enhanced Filter Component
  const FilterControls = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className={`space-y-6 ${isMobile ? 'p-0' : ''}`}>
      {/* Popular Toggle */}
      <div className="flex flex-col gap-3">
        <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <Sparkles className="h-4 w-4" />
          Oblíbené nástroje
        </h4>
        <Button
          variant={showOnlyPopular ? "default" : "outline"}
          size="sm"
          onClick={() => setShowOnlyPopular(!showOnlyPopular)}
          className={`flex items-center gap-2 justify-start h-10 transition-all ${
            showOnlyPopular 
              ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white hover:from-orange-600 hover:to-red-700' 
              : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50'
          }`}
        >
          <span className="text-base">🚀</span>
          Zobrazit pouze oblíbené
        </Button>
      </div>

      {/* Category Filter */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <Layers className="h-4 w-4" />
          Kategorie
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {categories.map(category => {
            const IconComponent = category.icon;
            return (
              <Button
                key={category.name}
                variant={selectedCategory === category.name ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.name)}
                className={`
                  flex items-center gap-2 text-xs h-9 transition-all justify-start
                  ${selectedCategory === category.name 
                    ? 'bg-blue-500 text-white hover:bg-blue-600 border-blue-500' 
                    : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-700'
                  }
                `}
              >
                <IconComponent className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="truncate">{category.name}</span>
              </Button>
            );
          })}
        </div>
      </div>
      
      {/* Use Case Filter */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <Target className="h-4 w-4" />
          Účel použití
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {useCases.map(useCase => {
            const IconComponent = useCase.icon;
            return (
              <Button
                key={useCase.name}
                variant={selectedUseCase === useCase.name ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedUseCase(useCase.name)}
                className={`
                  flex items-center gap-2 text-xs h-9 transition-all justify-start
                  ${selectedUseCase === useCase.name 
                    ? 'bg-green-500 text-white hover:bg-green-600 border-green-500' 
                    : 'border-gray-200 hover:border-green-300 hover:bg-green-50 text-gray-700'
                  }
                `}
              >
                <IconComponent className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="truncate">{useCase.name}</span>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Clear Filters */}
      {(selectedCategory !== "Vše" || selectedUseCase !== "Vše" || showOnlyPopular) && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setSelectedCategory("Vše");
            setSelectedUseCase("Vše");
            setShowOnlyPopular(false);
            if (isMobile) setIsFilterOpen(false);
          }}
          className="w-full text-gray-500 hover:text-gray-700 hover:bg-gray-100"
        >
          <X className="h-4 w-4 mr-2" />
          Vymazat filtry
        </Button>
      )}
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Obsah - MAI.cz</title>
        <meta name="description" content="Nejnovější obsah ze světa AI - novinky, kurzy a vzdělávací materiály pro práci s AI agenty." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        
        <main className="flex-grow">
          {/* Content Tabs */}
          <div className="container mx-auto px-6 py-12 max-w-6xl">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              {/* Tab Navigation */}
              <div className="mb-12">
                <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-transparent p-2 w-full">
                  {contentCategories.map((category) => (
                    <TabsTrigger 
                      key={category.id}
                      value={category.id}
                      disabled={category.comingSoon}
                      className={`
                        group relative flex flex-col items-center gap-3 py-6 px-6 min-h-[100px] 
                        rounded-xl border-0 shadow-lg overflow-hidden transition-all duration-300
                        disabled:opacity-50 disabled:cursor-not-allowed
                        ${activeTab === category.id 
                          ? `bg-gradient-to-br ${category.gradient} text-white transform scale-105 shadow-xl` 
                          : 'bg-white text-gray-700 hover:shadow-xl hover:transform hover:scale-102'
                        }
                      `}
                    >
                      {/* Background overlay for inactive state */}
                      <div className={`
                        absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300
                        ${activeTab === category.id ? 'opacity-100' : ''}
                      `} />
                      
                      <div className={`
                        relative z-10 flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300
                        ${activeTab === category.id 
                          ? 'bg-white/20 text-white' 
                          : `bg-gradient-to-br ${category.gradient} text-white`
                        }
                      `}>
                        {category.icon}
                      </div>
                      
                      <div className="relative z-10 text-center">
                        <h3 className={`font-semibold text-sm mb-1 ${
                          activeTab === category.id ? 'text-white' : 'text-gray-900'
                        }`}>
                          {category.title}
                        </h3>
                        <p className={`text-xs mb-2 ${
                          activeTab === category.id ? 'text-white/80' : 'text-gray-500'
                        }`}>
                          {category.description}
                        </p>
                        <Badge 
                          variant="secondary" 
                          className={`text-xs ${
                            activeTab === category.id 
                              ? 'bg-white/20 text-white border-white/30' 
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {category.count} {category.countLabel}
                        </Badge>
                      </div>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {/* Novinky Content */}
              <TabsContent value="novinky" className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Nejnovější články</h2>
                    <p className="text-gray-600">Buďte v obraze s nejnovějšími trendy v AI</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Search for News */}
                    <div className="w-full sm:w-80">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Hledat v novinkách..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:border-gray-400 focus:ring-gray-400"
                        />
                      </div>
                    </div>
                    <Button variant="outline" size="lg" asChild className="rounded-lg hover:bg-gray-50 transition-all duration-300 whitespace-nowrap">
                      <Link to="/novinky">
                        Všechny novinky
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>
                
                {loading ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                      <Card key={i} className="overflow-hidden rounded-lg animate-pulse">
                        <div className="aspect-[16/10] bg-gray-200"></div>
                        <CardHeader className="p-6">
                          <div className="h-4 bg-gray-200 rounded mb-3"></div>
                          <div className="h-6 bg-gray-200 rounded mb-3"></div>
                          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                ) : filteredNews.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Newspaper className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Žádné novinky nenalezeny</h3>
                    <p className="text-gray-600">Zkuste upravit vyhledávací výraz nebo se vraťte později</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredNews.map((article, index) => (
                      <Link key={article.id} to={`/novinky/${article.slug || article.id}`} className="block">
                        <Card className="group overflow-hidden rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer h-full">
                          <div className="aspect-[16/10] bg-gray-100 relative overflow-hidden">
                            {article.image_url ? (
                              <img 
                                src={article.image_url}
                                alt={article.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.src = "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&w=600";
                                }}
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                <Newspaper className="h-12 w-12 text-gray-400" />
                              </div>
                            )}
                          </div>
                          
                          <CardHeader className="p-6">
                            <div className="flex items-center justify-between mb-3">
                              <Badge className="text-xs bg-gradient-to-r from-purple-500 to-pink-600 text-white border-0">
                                {article.category || "Technologie"}
                              </Badge>
                              <div className="flex items-center gap-4 text-sm text-gray-500">
                                <div className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {formatDate(article.published_at)}
                                </div>
                                <div className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {formatReadTime(article.read_time)}
                                </div>
                              </div>
                            </div>
                            
                            <CardTitle className="text-lg line-clamp-2 group-hover:text-gray-700 transition-colors duration-300 leading-tight">
                              {article.title}
                            </CardTitle>
                            {article.excerpt && (
                              <CardDescription className="line-clamp-2 text-gray-600 leading-relaxed mt-2">
                                {article.excerpt}
                              </CardDescription>
                            )}
                          </CardHeader>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* Akademie Content */}
              <TabsContent value="akademie" className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Dostupné kurzy</h2>
                    <p className="text-gray-600">Rozviňte své dovednosti s našimi odbornými kurzy</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Search for Courses */}
                    <div className="w-full sm:w-80">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Hledat v kurzech..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:border-gray-400 focus:ring-gray-400"
                        />
                      </div>
                    </div>
                    <Button variant="outline" size="lg" asChild className="rounded-lg hover:bg-gray-50 transition-all duration-300 whitespace-nowrap">
                      <Link to="/akademie">
                        Všechny kurzy
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>
                
                {loading ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                      <Card key={i} className="overflow-hidden rounded-lg animate-pulse">
                        <div className="aspect-[16/10] bg-gray-200"></div>
                        <CardHeader className="p-6">
                          <div className="h-4 bg-gray-200 rounded mb-3"></div>
                          <div className="h-6 bg-gray-200 rounded mb-3"></div>
                          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                ) : filteredCourses.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <GraduationCap className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Žádné kurzy nenalezeny</h3>
                    <p className="text-gray-600">Zkuste upravit vyhledávací výraz nebo se vraťte později</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCourses.map((course, index) => (
                      <Link key={course.id} to={`/akademie/kurz/${course.id}`} className="block">
                        <Card className="group overflow-hidden rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer h-full">
                          <div className="aspect-[16/10] bg-gray-100 relative overflow-hidden">
                            <img 
                              src={course.image_url}
                              alt={course.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&w=600";
                              }}
                            />
                            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center">
                                  <Play className="h-6 w-6 text-gray-700 ml-0.5" />
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <CardHeader className="p-6">
                            <div className="flex items-center justify-between mb-3">
                              <Badge variant="secondary" className="text-xs">
                                {course.level}
                              </Badge>
                              <div className="flex items-center gap-1 text-sm text-gray-500">
                                <Clock className="h-3 w-3" />
                                {course.duration}
                              </div>
                            </div>
                            
                            <CardTitle className="text-lg line-clamp-2 group-hover:text-gray-700 transition-colors duration-300 leading-tight">
                              {course.title}
                            </CardTitle>
                            <CardDescription className="line-clamp-2 text-gray-600 leading-relaxed mt-2">
                              {course.description}
                            </CardDescription>
                            
                            <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100">
                              <div className="flex items-center gap-4 text-sm text-gray-500">
                                <div className="flex items-center gap-1">
                                  <Users className="h-4 w-4" />
                                  <span className="font-medium">{course.students}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className="text-yellow-500">⭐</span>
                                  <span className="font-medium">{course.rating}</span>
                                </div>
                              </div>
                              <div className="text-sm text-gray-600 font-medium">
                                {course.instructor}
                              </div>
                            </div>
                          </CardHeader>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* AI v Akci Content */}
              <TabsContent value="tutorialy" className="space-y-8">
                {tutorials.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <BookOpen className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">AI v Akci přichází brzy</h3>
                    <p className="text-gray-600 mb-8">Pracujeme na praktických návodech krok za krokem</p>
                    <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                      {[
                        { icon: Video, text: "Video návody" },
                        { icon: Download, text: "Downloadable zdroje" },
                        { icon: FileText, text: "Praktické příklady" }
                      ].map((item, index) => (
                        <div key={index} className="flex flex-col items-center gap-3 p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                            <item.icon className="h-5 w-5 text-gray-500" />
                          </div>
                          <span className="text-sm text-gray-600 text-center">{item.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Dostupné AI v Akci</h2>
                        <p className="text-gray-600">Praktické návody pro rychlé osvojení</p>
                      </div>
                      <div className="w-full sm:w-80">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            placeholder="Hledat v AI v Akci..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:border-gray-400 focus:ring-gray-400"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {loading ? (
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => (
                          <Card key={i} className="overflow-hidden rounded-lg animate-pulse">
                            <div className="aspect-[16/10] bg-gray-200"></div>
                            <CardHeader className="p-6">
                              <div className="h-4 bg-gray-200 rounded mb-3"></div>
                              <div className="h-6 bg-gray-200 rounded mb-3"></div>
                              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                            </CardHeader>
                          </Card>
                        ))}
                      </div>
                    ) : filteredTutorials.length === 0 ? (
                      <div className="text-center py-16">
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                          <BookOpen className="h-8 w-8 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Žádné AI v Akci nenalezeny</h3>
                        <p className="text-gray-600">Zkuste upravit vyhledávací výraz nebo se vraťte později</p>
                      </div>
                    ) : (
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredTutorials.map((tutorial, index) => (
                          <Link key={tutorial.id} to={`/tutorialy/${tutorial.id}`} className="block">
                            <Card className="group overflow-hidden rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer h-full">
                              <div className="aspect-[16/10] bg-gray-100 relative overflow-hidden">
                                <img 
                                  src={tutorial.image_url}
                                  alt={tutorial.title}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&w=600";
                                  }}
                                />
                              </div>
                              
                              <CardHeader className="p-6">
                                <div className="flex items-center justify-between mb-3">
                                  <Badge variant="secondary" className="text-xs">
                                    {tutorial.category}
                                  </Badge>
                                  <div className="flex items-center gap-1 text-sm text-gray-500">
                                    <Clock className="h-3 w-3" />
                                    {tutorial.duration}
                                  </div>
                                </div>
                                
                                <CardTitle className="text-lg line-clamp-2 group-hover:text-gray-700 transition-colors duration-300 leading-tight">
                                  {tutorial.title}
                                </CardTitle>
                                <CardDescription className="line-clamp-2 text-gray-600 leading-relaxed mt-2">
                                  {tutorial.description}
                                </CardDescription>
                              </CardHeader>
                            </Card>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </TabsContent>

              {/* Enhanced AI Nástroje Content */}
              <TabsContent value="nastroje" className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">AI Nástroje</h2>
                    <p className="text-gray-600">Kompletní přehled nejlepších AI nástrojů pro všechny účely</p>
                  </div>
                </div>

                {/* Enhanced Search and Filter Section */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  {/* Search Bar */}
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-1">
                        <div className="relative">
                          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <Input
                            placeholder="Hledat nástroje podle názvu nebo popisu..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-12 pr-4 py-4 text-base border-gray-300 rounded-xl focus:border-blue-500 focus:ring-blue-500 bg-gray-50 focus:bg-white transition-all"
                          />
                        </div>
                      </div>
                      
                      {/* Mobile Filter Toggle */}
                      <div className="sm:hidden">
                        <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                          <SheetTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="lg"
                              className="w-full flex items-center gap-2 rounded-xl border-gray-300 hover:border-blue-500 hover:bg-blue-50"
                            >
                              <SlidersHorizontal className="h-5 w-5" />
                              Filtry
                              {(selectedCategory !== "Vše" || selectedUseCase !== "Vše" || showOnlyPopular) && (
                                <Badge className="bg-blue-500 text-white text-xs">
                                  {[
                                    selectedCategory !== "Vše" ? 1 : 0,
                                    selectedUseCase !== "Vše" ? 1 : 0,
                                    showOnlyPopular ? 1 : 0
                                  ].reduce((a, b) => a + b, 0)}
                                </Badge>
                              )}
                            </Button>
                          </SheetTrigger>
                          <SheetContent side="bottom" className="h-[80vh]">
                            <SheetHeader className="mb-6">
                              <SheetTitle className="flex items-center gap-2">
                                <Filter className="h-5 w-5" />
                                Filtry AI nástrojů
                              </SheetTitle>
                              <SheetDescription>
                                Vyberte filtry pro zobrazení požadovaných nástrojů
                              </SheetDescription>
                            </SheetHeader>
                            <div className="overflow-y-auto max-h-[calc(80vh-120px)]">
                              <FilterControls isMobile={true} />
                            </div>
                          </SheetContent>
                        </Sheet>
                      </div>
                    </div>
                  </div>
                  
                  {/* Desktop Filters */}
                  <div className="hidden sm:block p-6">
                    <FilterControls />
                  </div>
                </div>

                {/* Enhanced AI Tools Grid */}
                {filteredTools.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Wrench className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Žádné nástroje nenalezeny</h3>
                    <p className="text-gray-600">Zkuste upravit filtry nebo vyhledávací výraz</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredTools.map((tool) => (
                      <a
                        key={tool.id}
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block group"
                      >
                        <Card className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer h-full group-hover:scale-105 group-hover:border-gray-300 bg-white">
                          <CardHeader className="p-8">
                            {/* Tool Header with Favicon */}
                            <div className="flex items-start justify-between mb-6">
                              <div className="flex items-center gap-4">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${getCategoryColor(tool.category)} relative overflow-hidden`}>
                                  {tool.favicon ? (
                                    <img 
                                      src={tool.favicon} 
                                      alt={`${tool.name} favicon`}
                                      className="w-8 h-8 object-contain"
                                      onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'none';
                                        const iconContainer = target.parentElement;
                                        if (iconContainer) {
                                          iconContainer.innerHTML = '';
                                          iconContainer.appendChild(getCategoryIcon(tool.category) as any);
                                        }
                                      }}
                                    />
                                  ) : (
                                    getCategoryIcon(tool.category)
                                  )}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-2">
                                    <CardTitle className="text-xl group-hover:text-gray-700 transition-colors duration-300 leading-tight">
                                      {tool.name}
                                    </CardTitle>
                                    {tool.isPopular && (
                                      <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                                        <span className="text-sm">🚀</span>
                                        <span className="font-semibold">Oblíbené</span>
                                      </div>
                                    )}
                                    <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-1">
                                      <Users className="h-4 w-4 text-blue-500" />
                                      <span className="text-sm text-gray-600 font-medium">{tool.userCount} uživatelů</span>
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
                            <CardDescription className="text-gray-600 leading-relaxed mb-6 text-base">
                              {tool.description}
                            </CardDescription>
                            
                            {/* Tool Tags */}
                            <div className="flex items-center gap-3 flex-wrap">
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
                      </a>
                    ))}
                  </div>
                )}
                
                {/* Results Summary */}
                <div className="text-center pt-8 border-t border-gray-100">
                  <p className="text-gray-600">
                    Zobrazeno <span className="font-semibold">{filteredTools.length}</span> z <span className="font-semibold">{aiTools.length}</span> nástrojů
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default ContentPage;
