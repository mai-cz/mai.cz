import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Home, Search, Bot, Zap } from "lucide-react";
import { motion } from "framer-motion";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Chyba: Uživatel se pokusil o přístup k neexistující stránce:",
      location.pathname
    );
  }, [location.pathname]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const floatingVariants = {
    floating: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Navbar />
      
      <main className="flex-grow flex items-center justify-center px-4 py-20">
        <motion.div 
          className="text-center max-w-2xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* AI Agent Illustration */}
          <motion.div 
            variants={itemVariants}
            className="mb-8"
          >
            <motion.img
              src="/404-ilustration.png"
              alt="Ztracený AI agent - 404 chyba"
              className="w-80 h-80 mx-auto object-contain dark:opacity-90"
              variants={floatingVariants}
              animate="floating"
            />
          </motion.div>
          
          {/* Error Code */}
          <motion.div variants={itemVariants} className="mb-6">
            <h1 className="text-8xl font-bold bg-gradient-to-r from-slate-600 via-blue-600 to-purple-600 dark:from-gray-300 dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-4">
              404
            </h1>
            <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-gray-400 mb-2">
              <Bot className="w-5 h-5" />
              <span className="text-sm uppercase tracking-wider font-medium">AI Agent Ztracen</span>
            </div>
          </motion.div>
          
          {/* Main Message */}
          <motion.div variants={itemVariants} className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-gray-100 mb-4">
              Jejda! Náš AI agent se ztratil
            </h2>
            <p className="text-lg text-slate-600 dark:text-gray-300 leading-relaxed mb-6">
              Stránka, kterou hledáte, se nenachází na adrese <code className="bg-slate-100 dark:bg-gray-800 px-2 py-1 rounded text-sm text-slate-800 dark:text-gray-200">{location.pathname}</code>. 
              Možná byl náš AI agent příliš zvědavý a zabloudil v digitálním prostoru.
            </p>
            <div className="bg-blue-50 dark:bg-gray-800 border border-blue-200 dark:border-gray-600 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2 text-blue-800 dark:text-blue-300 mb-2">
                <Zap className="w-5 h-5" />
                <span className="font-medium">Tip od AI agenta:</span>
              </div>
              <p className="text-blue-700 dark:text-blue-200 text-sm">
                Zkuste přejít na hlavní stránku nebo použijte vyhledávání k nalezení toho, co hledáte.
              </p>
            </div>
          </motion.div>
          
          {/* Action Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 dark:from-blue-500 dark:to-purple-500 dark:hover:from-blue-600 dark:hover:to-purple-600 text-white font-semibold px-8">
              <Link to="/">
                <Home className="w-5 h-5 mr-2" />
                Zpět domů
              </Link>
            </Button>
            
            <Button asChild variant="outline" size="lg" className="border-slate-300 dark:border-gray-600 hover:bg-slate-50 dark:hover:bg-gray-800 dark:text-gray-200 px-8">
              <Link to="/platforma">
                <Search className="w-5 h-5 mr-2" />
                Prozkoumat agenty
              </Link>
            </Button>
          </motion.div>
          
          {/* Additional Help */}
          <motion.div variants={itemVariants} className="mt-8 pt-8 border-t border-slate-200 dark:border-gray-700">
            <p className="text-sm text-slate-500 dark:text-gray-400 mb-4">
              Potřebujete pomoc? Kontaktujte nás nebo se podívejte na často kladené otázky.
            </p>
            <div className="flex justify-center gap-6 text-sm">
              <Link to="/kontakt" className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline">
                Kontakt
              </Link>
              <Link to="/o-nas" className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline">
                O nás
              </Link>
              <Link to="/akademie" className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline">
                Akademie
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NotFound;
