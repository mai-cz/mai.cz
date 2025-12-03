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
      
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-950 dark:to-gray-900">
        <Navbar />
        
        <main className="flex-grow">
          {/* Spotify-style Hero Section */}
          <section className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 py-24 lg:py-32">
            <div className="container mx-auto px-6 sm:px-8 lg:px-12">
              <div className="max-w-5xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-8"
                >
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight">
                    Najdi agenta, který ti <span className="text-blue-600 dark:text-blue-400">vrátí klid</span>
                  </h1>
                  <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl font-normal">
                    Neřešíš. Nepíšeš. Netlačíš. Tvoříš.
                  </p>
                  
                  {/* Spotify-style Search */}
                  <div className="flex flex-col lg:flex-row gap-3 max-w-4xl pt-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Co dnes chceš pustit z hlavy?"
                        className="pl-12 h-14 text-base bg-white dark:bg-gray-800 border-0 rounded-full shadow-sm hover:shadow-md transition-shadow focus:shadow-lg focus:ring-0 dark:text-white"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-full lg:w-52 h-14 border-0 rounded-full bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow">
                        <SelectValue placeholder="Kategorie" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-800 rounded-2xl border-0 shadow-xl">
                        <SelectItem value="all" className="dark:text-white rounded-lg">Všechny kategorie</SelectItem>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category.toLowerCase()} className="dark:text-white rounded-lg">
                            {getCategoryEmoji(category)} {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-full lg:w-52 h-14 border-0 rounded-full bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow">
                        <SelectValue placeholder="Řadit podle" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-800 rounded-2xl border-0 shadow-xl">
                        <SelectItem value="custom" className="dark:text-white rounded-lg">Doporučené</SelectItem>
                        <SelectItem value="roi" className="dark:text-white rounded-lg">Nejvyšší ROI</SelectItem>
                        <SelectItem value="time-savings" className="dark:text-white rounded-lg">Úspora času</SelectItem>
                        <SelectItem value="money-savings" className="dark:text-white rounded-lg">Úspora peněz</SelectItem>
                        <SelectItem value="popularity" className="dark:text-white rounded-lg">Nejpopulárnější</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Spotify-style How it works */}
          <section className="bg-white dark:bg-gray-950 py-20">
            <div className="container mx-auto px-6 sm:px-8 lg:px-12">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-16">Jak to funguje</h2>
                
                <div className="grid md:grid-cols-3 gap-12">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                      <span className="text-xl font-bold text-white">1</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Vyberte agenta</h3>
                    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">Najděte AI agenta pro váš úkol</p>
                  </div>

                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                      <span className="text-xl font-bold text-white">2</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Spusťte zdarma</h3>
                    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">Vyzkoušejte bez závazků</p>
                  </div>

                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                      <span className="text-xl font-bold text-white">3</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Sledujte výsledky</h3>
                    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">Automatizujte a šetřete</p>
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
