import { useIsMobile } from "@/hooks/use-mobile";
import UserMenu from "./navigation/UserMenu";
import { MobileMenu } from "./navigation/MobileMenu";
import { DesktopNavMenu } from "./navigation/DesktopNavMenu";
import Logo from "./Logo";
import { useUserRoles } from "@/hooks/useUserRoles";
import { Home, Settings, FileText, MessagesSquare, LayoutDashboard } from "lucide-react";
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
    { path: "/platforma", label: "Platforma", icon: <Settings className="h-5 w-5" /> },
    { path: "/obsah", label: "Obsah", icon: <FileText className="h-5 w-5" /> },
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
        
        {/* Pravá část: Dashboard + UserMenu + MobileMenu, vždy pevná šířka */}
        <div className="flex items-center gap-3 w-[280px] justify-end">
          {/* Dashboard Button (Desktop) - only for logged in users */}
          {user && (
            <div className="hidden md:block">
              <Button 
                onClick={() => navigate("/dashboard")}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium px-4 py-2 shadow-md hover:shadow-lg transition-all duration-200"
                size="sm"
              >
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </div>
          )}
          
          {/* User Menu (Desktop) */}
          <div className="hidden md:block">
            <UserMenu />
          </div>
          
          {/* Mobile Dashboard Button + User Menu or Login */}
          <div className="md:hidden flex items-center gap-2">
            {user ? (
              <>
                <Button 
                  onClick={() => navigate("/dashboard")}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                  size="sm"
                >
                  <LayoutDashboard className="h-4 w-4" />
                </Button>
                <UserMenu />
              </>
            ) : (
              <Button 
                size="sm" 
                className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white"
                onClick={() => navigate("/prihlaseni")}
              >
                <Home className="mr-2 h-4 w-4" />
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
