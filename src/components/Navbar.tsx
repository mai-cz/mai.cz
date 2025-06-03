import { useIsMobile } from "@/hooks/use-mobile";
import UserMenu from "./navigation/UserMenu";
import { MobileMenu } from "./navigation/MobileMenu";
import { DesktopNavMenu } from "./navigation/DesktopNavMenu";
import Logo from "./Logo";
import { useUserRoles } from "@/hooks/useUserRoles";
import { Home, User, Newspaper, BookOpen, MessagesSquare } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

/**
 * Hlavní navigační lišta (Navbar)
 * - Semantic nav, role, aria-label
 * - Oddělené menu pro desktop/mobil
 * - Pevná šířka pravé části pro stabilní layout
 * - Mobilní menu ve spodní části obrazovky
 */
const Navbar = () => {
  const isMobile = useIsMobile();
  const { isAdmin } = useUserRoles();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // Hlavní menu položky s ikonami
  const menuItems = [
    { path: "/agenti", label: "Agenti", icon: <User className="h-5 w-5" /> },
    { path: "/novinky", label: "Novinky", icon: <Newspaper className="h-5 w-5" /> },
    { path: "/akademie", label: "Akademie", icon: <BookOpen className="h-5 w-5" /> },
    { path: "/komunita", label: "Komunita", icon: <MessagesSquare className="h-5 w-5" /> },
  ];

  return (
    <nav className="py-4 border-b border-gray-100 bg-white sticky top-0 z-40" role="navigation" aria-label="Hlavní navigace">
      <div className="container flex items-center justify-between">
        {/* Logo vlevo */}
        <div className="flex items-center gap-2">
          <Logo size="md" showBeta={true} />
        </div>
        
        {/* Desktop menu uprostřed */}
        <DesktopNavMenu menuItems={menuItems} isAdmin={isAdmin} />
        
        {/* Pravá část: UserMenu + MobileMenu, vždy pevná šířka */}
        <div className="flex items-center gap-3 w-[240px] justify-end">
          {/* User Menu (Desktop) */}
          <div className="hidden md:block">
            <UserMenu />
          </div>
          
          {/* Mobile Login Button or User Menu */}
          <div className="md:hidden">
            {user ? (
              <UserMenu />
            ) : (
              <Button 
                size="sm" 
                className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white"
                onClick={() => navigate("/prihlaseni")}
              >
                <User className="mr-2 h-4 w-4" />
                Přihlášení
              </Button>
            )}
          </div>
          
          {/* Mobile Menu - Only Bottom Navigation */}
          <MobileMenu menuItems={menuItems} isAdmin={isAdmin} showHamburger={false} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
