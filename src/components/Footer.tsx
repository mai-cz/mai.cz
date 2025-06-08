import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AtSign, Heart, Sparkles, Send, Github, Twitter, Linkedin, Youtube, Facebook, Instagram } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/sonner";
import Logo from "./Logo";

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
      // First check if email already exists
      const { data: existingEmail, error: checkError } = await supabase
        .from('newsletter_subscriptions')
        .select('email')
        .eq('email', email)
        .maybeSingle();
      
      if (checkError && checkError.code !== 'PGRST116') {
        throw checkError;
      }
      
      if (existingEmail) {
        toast.warning("Tento e-mail je již přihlášen k odběru novinek.");
      } else {
        // If email doesn't exist, add it
        const { error: insertError } = await supabase
          .from('newsletter_subscriptions')
          .insert({ email });
        
        if (insertError) {
          throw insertError;
        }
        
        toast.success("Děkujeme za přihlášení k odběru novinek!");
        setEmail("");
      }
    } catch (error) {
      console.error("Subscription error:", error);
      toast.error("Při přihlašování k odběru došlo k chybě. Zkuste to prosím znovu.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="bg-white border-t border-gray-200 py-8 md:py-12 pb-24 md:pb-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and social links */}
          <div className="col-span-1">
            <Logo size="md" showBeta={false} />
            <p className="text-gray-600 mt-4 text-sm">
              Platforma pro umělou inteligenci, která vám pomůže s každodenními úkoly.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-500 hover:text-gray-700">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://www.youtube.com/@agentmai" className="text-gray-500 hover:text-gray-700">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/in/mai-b05975108/" className="text-gray-500 hover:text-gray-700">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Navigation links */}
          <div className="col-span-1">
            <h3 className="font-semibold mb-4">Navigace</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-600 hover:text-gray-900">Domů</Link></li>
              <li><Link to="/platforma" className="text-gray-600 hover:text-gray-900">Platforma</Link></li>
              <li><Link to="/novinky" className="text-gray-600 hover:text-gray-900">Novinky</Link></li>
              <li><Link to="/akademie" className="text-gray-600 hover:text-gray-900">Akademie</Link></li>
              <li><Link to="/komunita" className="text-gray-600 hover:text-gray-900">Komunita</Link></li>
            </ul>
          </div>
          
          {/* Legal links */}
          <div className="col-span-1">
            <h3 className="font-semibold mb-4">Právní informace</h3>
            <ul className="space-y-2">
              <li><Link to="/podminky" className="text-gray-600 hover:text-gray-900">Podmínky použití</Link></li>
              <li><Link to="/soukromi" className="text-gray-600 hover:text-gray-900">Ochrana soukromí</Link></li>
              <li><Link to="/cookies" className="text-gray-600 hover:text-gray-900">Cookies</Link></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div className="col-span-1">
            <h3 className="font-semibold mb-4">Kontakt</h3>
            <ul className="space-y-2">
              <li><Link to="/kontakt" className="text-gray-600 hover:text-gray-900">Kontaktujte nás</Link></li>
              <li><Link to="/o-nas" className="text-gray-600 hover:text-gray-900">O nás</Link></li>
              <li><Link to="/kontakt" className="text-gray-600 hover:text-gray-900">Podpora</Link></li>
              <li><a href="mailto:ai@mai.cz" className="text-gray-600 hover:text-gray-900">ai@mai.cz</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} Mai.cz. Všechna práva vyhrazena.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
