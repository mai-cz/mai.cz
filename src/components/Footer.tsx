import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AtSign, Heart, Sparkles, Send, Github, Twitter, Linkedin, Youtube, Facebook, Instagram } from "lucide-react";
import { useEmailSubscription } from "@/hooks/useEmailSubscription";
import Logo from "./Logo";

const Footer = () => {
  const [email, setEmail] = useState("");
  
  const { subscribe, isLoading } = useEmailSubscription({
    onSuccess: () => setEmail("")
  });

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    await subscribe(email, 'general', 'footer');
  };

  return (
    <footer className="bg-transparent py-8 md:py-10 pb-24 md:pb-10 px-4 sm:px-6 md:px-8">
      <div className="container mx-auto bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg border border-gray-200/60 dark:border-gray-800/60 shadow-[0_2px_12px_0_rgba(0,0,0,0.06)] dark:shadow-[0_2px_12px_0_rgba(0,0,0,0.5)] rounded-2xl px-6 md:px-8 py-8 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
          {/* Logo and social links */}
          <div className="col-span-1">
            <Logo size="md" showBeta={false} />
            <p className="text-gray-600 dark:text-muted-foreground mt-3 text-sm leading-relaxed">
              AI platforma pro každodenní úkoly
            </p>
            <div className="flex space-x-3 mt-5">
              <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://www.youtube.com/@agentmai" target="_blank" rel="noopener noreferrer me" aria-label="YouTube – Ing. Mai Duc Anh (@agentmai)" className="text-gray-500 hover:text-gray-700 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/in/agentmai/" target="_blank" rel="noopener noreferrer me" aria-label="LinkedIn – Ing. Mai Duc Anh" className="text-gray-500 hover:text-gray-700 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Navigation links */}
          <div className="col-span-1">
            <h3 className="font-semibold mb-3 text-gray-900 dark:text-foreground text-sm">Navigace</h3>
            <ul className="space-y-1.5">
              <li><Link to="/" className="text-gray-600 hover:text-gray-900 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors text-sm">Domů</Link></li>
              <li><Link to="/platforma" className="text-gray-600 hover:text-gray-900 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors text-sm">Platforma</Link></li>
              <li><Link to="/agenti" className="text-gray-600 hover:text-gray-900 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors text-sm">Agenti</Link></li>
              <li><Link to="/obsah" className="text-gray-600 hover:text-gray-900 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors text-sm">Demo</Link></li>
              <li><Link to="/komunita" className="text-gray-600 hover:text-gray-900 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors text-sm">Komunita</Link></li>
            </ul>
          </div>
          
          {/* Legal links & Projects */}
          <div className="col-span-1">
            <h3 className="font-semibold mb-3 text-gray-900 dark:text-foreground text-sm">Právní informace</h3>
            <ul className="space-y-1.5">
              <li><Link to="/podminky" className="text-gray-600 hover:text-gray-900 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors text-sm">Podmínky použití</Link></li>
              <li><Link to="/soukromi" className="text-gray-600 hover:text-gray-900 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors text-sm">Ochrana soukromí</Link></li>
              <li><Link to="/cookies" className="text-gray-600 hover:text-gray-900 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors text-sm">Cookies</Link></li>
            </ul>

            <h3 className="font-semibold mt-5 mb-2.5 text-gray-900 dark:text-foreground text-sm">Další projekty</h3>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="https://www.prodejomat.cz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors text-sm"
                >
                  Prodejomat.cz
                </a>
              </li>
              <li>
                <a
                  href="https://licencex.cz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors text-sm"
                >
                  LicenceX.cz
                </a>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div className="col-span-1">
            <h3 className="font-semibold mb-3 text-gray-900 dark:text-foreground text-sm">Kontakt</h3>
            <ul className="space-y-1.5 text-sm">
              <li><Link to="/kontakt" className="text-gray-600 hover:text-gray-900 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors">Kontaktujte nás</Link></li>
              <li><Link to="/o-nas" className="text-gray-600 hover:text-gray-900 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors">O nás</Link></li>
              <li><a href="mailto:agent@mai.cz" className="text-gray-600 hover:text-gray-900 dark:text-muted-foreground dark:hover:text-blue-400 transition-colors">agent@mai.cz</a></li>
              <li className="pt-1 text-xs text-gray-500 dark:text-gray-400">
                <span className="font-medium text-gray-700 dark:text-gray-300">Mai Digital s.r.o.</span>
                <span className="block text-[11px] text-gray-400 dark:text-gray-500">Školská 660/3, 110 00 Praha 1</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Company legal & billing details */}
        <div 
          itemScope 
          itemType="https://schema.org/Organization"
          className="mt-8 pt-6 border-t border-gray-200/50 dark:border-gray-800/60 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 dark:text-gray-400"
        >
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 text-center md:text-left">
            <span itemProp="legalName" className="font-medium text-gray-800 dark:text-gray-200">Mai Digital s.r.o.</span>
            <span className="hidden sm:inline text-gray-300 dark:text-gray-700">·</span>
            <span>IČO: <span itemProp="taxID" className="font-mono">23980851</span></span>
            <span className="hidden sm:inline text-gray-300 dark:text-gray-700">·</span>
            <span>DIČ: <span itemProp="vatID" className="font-mono">CZ23980851</span></span>
            <span className="hidden sm:inline text-gray-300 dark:text-gray-700">·</span>
            <span itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
              <span itemProp="streetAddress">Školská 660/3</span>, <span itemProp="postalCode">110 00</span> <span itemProp="addressLocality">Praha 1</span>
            </span>
            <span className="hidden lg:inline text-gray-300 dark:text-gray-700">·</span>
            <span className="hidden lg:inline text-gray-400 dark:text-gray-500">MS v Praze, C 436190</span>
          </div>

          <p className="text-gray-400 dark:text-gray-500 text-xs shrink-0">
            &copy; {new Date().getFullYear()} Mai.cz. Všechna práva vyhrazena.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
