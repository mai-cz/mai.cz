
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold text-white mb-4 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">AgentHub</h3>
            <p className="mb-4 leading-relaxed">
              Objevte nejlepší AI agenty pro zlepšení vašeho pracovního postupu a zvýšení produktivity.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
              <a href="#" className="hover:text-white transition-colors">Discord</a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Zdroje</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="hover:text-white transition-colors">Dokumentace</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Návody</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Společnost</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="hover:text-white transition-colors">O nás</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kariéra</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kontakt</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press Kit</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Přihlaste se k odběru novinek</h4>
            <p className="mb-4">Získejte nejnovější aktualizace a zprávy o AI agentech.</p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Zadejte svůj email" 
                className="bg-gray-800 border-gray-700 focus-visible:ring-agent-purple text-white"
              />
              <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90">
                Odebírat
              </Button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; 2025 AgentHub. Všechna práva vyhrazena.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Ochrana soukromí</a>
            <a href="#" className="hover:text-white transition-colors">Podmínky služby</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
