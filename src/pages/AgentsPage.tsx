import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgentsList from "@/components/AgentsList";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { Helmet } from "react-helmet";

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
        <meta property="og:title" content="AI Agenti – Najdi klid v každodenní rutině | MAI.cz" />
        <meta property="og:description" content="Najdi agenta, který ti vrátí klid. Každý agent je navržený, aby ti ulevil od rutiny. Vyber si podle toho, co dnes nechceš řešit." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mai.cz/agenti" />
        <meta property="og:image" content="/meta-img-agents.png" />
        <meta name="robots" content="index, follow" />
      </Helmet>
      
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
        <Navbar />
        
        <main className="flex-grow">
          {/* Minimal Hero Section */}
          <section className="bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 py-16 lg:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                    Najdi agenta, který ti <span className="text-blue-600 dark:text-blue-400">vrátí klid</span>.
                  </h1>
                  <p className="text-2xl text-gray-700 dark:text-gray-200 mb-4 leading-relaxed max-w-3xl mx-auto font-medium">
                    Neřešíš. Nepíšeš. Netlačíš. Tvoříš.
                  </p>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
                    Každý agent je tu, aby ti ulevil od rutiny.<br />
                    Vyber si podle toho, co dnes můžeš pustit.
                  </p>
                  
                  {/* Search and filters */}
                  <div className="flex flex-col lg:flex-row gap-4 max-w-4xl mx-auto">
                    <div className="flex-1 relative">
                      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500" />
                      <Input
                        type="text"
                        placeholder="Co dnes chceš pustit z hlavy?"
                        className="pl-12 py-4 text-lg border-gray-200 focus:border-blue-400 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-full lg:w-48 py-4 dark:border-gray-700 dark:bg-gray-800 dark:text-white">
                        <SelectValue placeholder="Kategorie" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                        <SelectItem value="all" className="dark:text-white dark:hover:bg-gray-700">Všechny kategorie</SelectItem>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category.toLowerCase()} className="dark:text-white dark:hover:bg-gray-700">
                            {getCategoryEmoji(category)} {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-full lg:w-48 py-4 dark:border-gray-700 dark:bg-gray-800 dark:text-white">
                        <SelectValue placeholder="Řadit podle" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                        <SelectItem value="custom" className="dark:text-white dark:hover:bg-gray-700">Doporučené pořadí</SelectItem>
                        <SelectItem value="roi" className="dark:text-white dark:hover:bg-gray-700">Nejvyšší ROI</SelectItem>
                        <SelectItem value="time-savings" className="dark:text-white dark:hover:bg-gray-700">Úspora času</SelectItem>
                        <SelectItem value="money-savings" className="dark:text-white dark:hover:bg-gray-700">Úspora peněz</SelectItem>
                        <SelectItem value="popularity" className="dark:text-white dark:hover:bg-gray-700">Nejpopulárnější</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* How it works with arrows */}
          <section className="bg-white dark:bg-gray-950 py-16 border-b border-gray-100 dark:border-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-12">Jak to funguje</h2>
                
                <div className="grid md:grid-cols-3 gap-8 relative">
                  {/* Connecting arrows - only visible on desktop */}
                  <div className="hidden md:block absolute top-1/2 left-1/3 w-1/6 transform -translate-y-1/2 -translate-x-1/2">
                    <ChevronRight className="h-6 w-6 text-gray-300 dark:text-gray-600 mx-auto" />
                  </div>
                  <div className="hidden md:block absolute top-1/2 right-1/3 w-1/6 transform -translate-y-1/2 translate-x-1/2">
                    <ChevronRight className="h-6 w-6 text-gray-300 dark:text-gray-600 mx-auto" />
                  </div>
                  
                  <div className="text-center relative">
                    <div className="bg-blue-50 dark:bg-blue-900/30 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-lg font-bold text-blue-600 dark:text-blue-400">1</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Vyberte agenta</h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Najděte AI agenta pro váš úkol</p>
                  </div>

                  <div className="text-center relative">
                    <div className="bg-blue-50 dark:bg-blue-900/30 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-lg font-bold text-blue-600 dark:text-blue-400">2</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Spusťte zdarma</h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Vyzkoušejte bez závazků</p>
                  </div>

                  <div className="text-center relative">
                    <div className="bg-blue-50 dark:bg-blue-900/30 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-lg font-bold text-blue-600 dark:text-blue-400">3</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Sledujte výsledky</h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Automatizujte a šetřete</p>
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
        
        <Footer />
      </div>
    </>
  );
};

export default AgentsPage;
