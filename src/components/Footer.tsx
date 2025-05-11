import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AtSign, Heart, Sparkles, Send, Github, Twitter, Linkedin, Youtube } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/sonner";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast.error("Zadejte prosím platnou e-mailovou adresu.");
      return;
    }

    setIsLoading(true);

    try {
      // Instead of using RLS, we'll use a public access pattern 
      // since newsletter subscriptions don't need to be tied to authenticated users
      const { error } = await supabase
        .from('newsletter_subscriptions')
        .select('email')
        .eq('email', email)
        .maybeSingle();
      
      if (error && error.code !== 'PGRST116') {
        throw error;
      }
      
      // If email doesn't exist, add it
      const { error: insertError } = await supabase
        .from('newsletter_subscriptions')
        .insert({ email })
        .select();
      
      if (insertError) {
        if (insertError.code === '23505') {
          // Unique constraint violation (email already exists)
          toast.warning("Tento e-mail je již přihlášen k odběru novinek.");
        } else {
          throw insertError;
        }
      } else {
        toast.success("Děkujeme za přihlášení k odběru novinek!");
      }
      
      setEmail("");
    } catch (error) {
      console.error("Subscription error:", error);
      toast.error("Při přihlašování k odběru došlo k chybě. Zkuste to prosím znovu.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="border-t border-gray-100 bg-gradient-to-b from-white to-gray-50/70 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -left-24 -bottom-24 w-64 h-64 bg-gradient-to-tr from-agent-purple/10 to-blue-100/20 rounded-full blur-3xl"></div>
        <div className="absolute -right-32 top-10 w-72 h-72 bg-gradient-to-bl from-agent-orange/10 to-agent-purple/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link to="/" className="inline-block mb-4">
              <div className="flex items-center">
                <span className="font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent text-3xl">MAI</span>
                <span className="bg-gradient-to-br from-agent-purple/20 to-agent-blue/20 text-xs font-medium px-2 py-0.5 rounded-full ml-2">Beta</span>
              </div>
            </Link>
            <p className="text-gray-600">Najděte perfektní AI asistenty pro zlepšení vašeho pracovního postupu a zvýšení produktivity.</p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="text-gray-500 hover:text-agent-purple transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-agent-blue transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/in/mai-b05975108/" className="text-gray-500 hover:text-agent-purple transition-colors" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://www.youtube.com/@agentmai" className="text-gray-500 hover:text-agent-orange transition-colors" target="_blank" rel="noopener noreferrer">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-5">Produkty</h3>
            <ul className="space-y-3">
              <li><Link to="/marketplace" className="text-gray-600 hover:text-agent-purple transition-colors">Agenti</Link></li>
              <li><Link to="/news" className="text-gray-600 hover:text-agent-purple transition-colors">Novinky</Link></li>
              <li><Link to="/academy" className="text-gray-600 hover:text-agent-purple transition-colors">Akademie</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-5">Společnost</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-600 hover:text-agent-purple transition-colors">O nás</Link></li>
              <li><Link to="/spoluprace" className="text-gray-600 hover:text-agent-purple transition-colors">Spolupráce</Link></li>
              <li><Link to="/press" className="text-gray-600 hover:text-agent-purple transition-colors">Pro média</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-agent-purple transition-colors">Kontakt</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-5">Odběr novinek</h3>
            <p className="text-gray-600 mb-4">Přihlaste se k odběru novinek a zůstaňte v obraze.</p>
            <form onSubmit={handleSubscribe} className="flex space-x-2">
              <div className="relative flex-grow">
                <AtSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input 
                  type="email" 
                  placeholder="Váš e-mail" 
                  className="pl-10 pr-4 py-2 rounded-l-lg rounded-r-none border-r-0" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <Button 
                type="submit" 
                className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 rounded-l-none px-4"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-100 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} MAI. Všechna práva vyhrazena.
          </p>
          <div className="flex flex-wrap justify-center md:justify-end gap-4">
            <Link to="/privacy" className="text-gray-500 text-sm hover:text-agent-purple transition-colors">Ochrana soukromí</Link>
            <Link to="/terms" className="text-gray-500 text-sm hover:text-agent-purple transition-colors">Podmínky užití</Link>
            <Link to="/cookies" className="text-gray-500 text-sm hover:text-agent-purple transition-colors">Cookies</Link>
            <span className="text-gray-400 text-sm flex items-center">
              <span>Vytvořeno s</span>
              <Heart className="h-3 w-3 mx-1 text-agent-red" />
              <span>v České republice</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
