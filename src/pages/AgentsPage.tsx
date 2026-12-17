import { useState } from "react";
import LayoutWrapper from "@/components/LayoutWrapper";
import AgentsList from "@/components/AgentsList";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { Helmet } from "react-helmet";
import InteractiveGrid from "@/components/InteractiveGrid";

/**
 * Direct Value-Focused Agents Page
 * - Minimal hero section
 * - Simple "How it works" with arrows
 * - Direct showcase of agents with their specific value and utility from real data
 */
const AgentsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("custom");
  const [categories, setCategories] = useState<string[]>([]);
  const isMobile = useIsMobile();

  // Get category emoji
  const getCategoryEmoji = (category: string) => {
    const categoryMap: { [key: string]: string } = {
      'marketing': '📈',
      'e-commerce': '🛒',
      'support': '🎧',
      'content': '✍️',
      'analytics': '📊',
      'sales': '💼',
      'automation': '⚡',
      'social': '📱',
      'seo': '🔍',
      'email': '📧',
    };
    return categoryMap[category.toLowerCase()] || '🤖';
  };

  return (
    <>
      <Helmet>
        <title>AI Agenti – Najdi klid v každodenní rutině | MAI.cz</title>
        <meta name="description" content="Najdi agenta, který ti vrátí klid. Každý agent je navržený, aby ti ulevil od rutiny. Vyber si podle toho, co dnes nechceš řešit." />
        <link rel="canonical" href="https://www.mai.cz/agenti" />
        <meta property="og:title" content="AI Agenti – Najdi klid v každodenní rutině | MAI.cz" />
        <meta property="og:description" content="Najdi agenta, který ti vrátí klid. Každý agent je navržený, aby ti ulevil od rutiny. Vyber si podle toho, co dnes nechceš řešit." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mai.cz/agenti" />
        <meta property="og:image" content="https://www.mai.cz/meta-img-agents.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Agenti – Najdi klid v každodenní rutině | MAI.cz" />
        <meta name="twitter:description" content="Najdi agenta, který ti vrátí klid. Každý agent je navržený, aby ti ulevil od rutiny." />
        <meta name="twitter:image" content="https://www.mai.cz/meta-img-agents.png" />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "AI Agenti pro byznys a automatizaci",
            "url": "https://www.mai.cz/agenti",
            "description": "Katalog specializovaných AI agentů pro e-commerce, marketing a správu podnikání.",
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
          {/* Hero Section */}
          <section className="bg-transparent py-20 sm:py-24 md:py-28 relative overflow-hidden">
            <InteractiveGrid />
            
            <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
              <div className="max-w-4xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  <h1 className="text-[2.25rem] sm:text-4xl md:text-5xl lg:text-[3.25rem] font-semibold text-gray-950 dark:text-white leading-[1.1] tracking-[-0.03em]">
                    Najdi agenta, který ti vrátí klid
                  </h1>
                  <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl font-normal leading-relaxed">
                    Neřešíš. Nepíšeš. Netlačíš. Tvoříš.
                  </p>
                  
                  {/* Search & Filters */}
                  <div className="flex flex-col lg:flex-row gap-2 max-w-3xl pt-2">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Co dnes chceš pustit z hlavy?"
                        className="pl-10 h-10 text-[13px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md shadow-sm hover:shadow transition-shadow focus:shadow focus:ring-1 focus:ring-gray-300 dark:text-white"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-full lg:w-44 h-10 border border-gray-200 dark:border-gray-800 rounded-md bg-white dark:bg-gray-900 shadow-sm hover:shadow transition-shadow text-[13px]">
                        <SelectValue placeholder="Kategorie" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 shadow-lg">
                        <SelectItem value="all" className="dark:text-white rounded-md text-[13px]">Všechny kategorie</SelectItem>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category.toLowerCase()} className="dark:text-white rounded-md text-[13px]">
                            {getCategoryEmoji(category)} {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-full lg:w-44 h-10 border border-gray-200 dark:border-gray-800 rounded-md bg-white dark:bg-gray-900 shadow-sm hover:shadow transition-shadow text-[13px]">
                        <SelectValue placeholder="Řadit podle" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 shadow-lg">
                        <SelectItem value="custom" className="dark:text-white rounded-md text-[13px]">Doporučené</SelectItem>
                        <SelectItem value="roi" className="dark:text-white rounded-md text-[13px]">Nejvyšší ROI</SelectItem>
                        <SelectItem value="time-savings" className="dark:text-white rounded-md text-[13px]">Úspora času</SelectItem>
                        <SelectItem value="money-savings" className="dark:text-white rounded-md text-[13px]">Úspora peněz</SelectItem>
                        <SelectItem value="popularity" className="dark:text-white rounded-md text-[13px]">Nejpopulárnější</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* How it works */}
          <section className="bg-transparent py-12 sm:py-16">
            <div className="container mx-auto px-4 sm:px-6 md:px-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-lg sm:text-xl font-medium text-gray-900 dark:text-white mb-8 tracking-[-0.01em]">Jak to funguje</h2>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2.5">
                    <div className="w-9 h-9 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center shadow-sm">
                      <span className="text-sm font-semibold text-white dark:text-gray-950">1</span>
                    </div>
                    <h3 className="text-[15px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Vyberte agenta</h3>
                    <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">Najděte AI agenta pro váš úkol</p>
                  </div>

                  <div className="space-y-2.5">
                    <div className="w-9 h-9 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center shadow-sm">
                      <span className="text-sm font-semibold text-white dark:text-gray-950">2</span>
                    </div>
                    <h3 className="text-[15px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Spusťte zdarma</h3>
                    <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">Vyzkoušejte bez závazků</p>
                  </div>

                  <div className="space-y-2.5">
                    <div className="w-9 h-9 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center shadow-sm">
                      <span className="text-sm font-semibold text-white dark:text-gray-950">3</span>
                    </div>
                    <h3 className="text-[15px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Sledujte výsledky</h3>
                    <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">Automatizujte a šetřete</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Agents List Component */}
          <AgentsList 
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            sortBy={sortBy}
            categories={categories}
            setCategories={setCategories}
          />
        </main>
      </div>
      </LayoutWrapper>
    </>
  );
};

export default AgentsPage;
