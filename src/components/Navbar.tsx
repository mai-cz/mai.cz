
import { Link } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import UserMenu from "./navigation/UserMenu";
import MobileMenu from "./navigation/MobileMenu";
import DesktopNavMenu from "./navigation/DesktopNavMenu";

const Navbar = () => {
  const isMobile = useIsMobile();
  
  const menuItems = [
    { path: "/marketplace", label: "Tržiště" },
    { path: "/news", label: "Novinky" },
    { path: "/academy", label: "Akademie" },
    { path: "/community", label: "Komunita" },
  ];

  return (
    <nav className="py-4 border-b border-gray-100 bg-white/90 backdrop-blur-md sticky top-0 z-50">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center">
            <span className="font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent mx-0 my-0 text-3xl">MAI</span>
            <span className="bg-gradient-to-br from-agent-purple/20 to-agent-blue/20 text-xs font-medium px-2 py-0.5 rounded-full ml-2">Beta</span>
          </Link>
        </div>
        
        {/* Desktop Menu */}
        <DesktopNavMenu menuItems={menuItems} />
        
        <div className="flex items-center gap-3">
          {/* User Menu (Desktop) */}
          <UserMenu />
          
          {/* Mobile Menu */}
          <MobileMenu menuItems={menuItems} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
