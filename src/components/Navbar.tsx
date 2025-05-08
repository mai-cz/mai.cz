
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const Navbar = () => {
  return (
    <nav className="py-5 border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/">
            <span className="text-2xl font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">
              AgentHub
            </span>
          </Link>
        </div>
        <div className="hidden md:flex items-center">
          <NavigationMenu>
            <NavigationMenuList className="space-x-6">
              <NavigationMenuItem>
                <Link to="/marketplace" className="text-gray-600 hover:text-agent-purple transition-colors font-medium">
                  Tržiště
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/guides" className="text-gray-600 hover:text-agent-purple transition-colors font-medium">
                  Průvodce
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/news" className="text-gray-600 hover:text-agent-purple transition-colors font-medium">
                  Novinky
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/academy" className="text-gray-600 hover:text-agent-purple transition-colors font-medium">
                  Akademie
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div>
          <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white font-medium">Přihlášení</Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
