import { useIsMobile } from "@/hooks/use-mobile";
import UserMenu from "./navigation/UserMenu";
import { MobileMenu } from "./navigation/MobileMenu";
import { DesktopNavMenu } from "./navigation/DesktopNavMenu";
import NotificationDropdown from "./navigation/NotificationDropdown";
// import PlatformSearch from "./navigation/PlatformSearch";
import Logo from "./Logo";

import { Home, Settings, FileText, MessagesSquare, LayoutDashboard, Bot, CreditCard } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useUserRoles } from "@/hooks/useUserRoles";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import CreditsBalance from "./credits/CreditsBalance";

/**
 * Hlavní navigační lišta (Navbar)
 * - Semantic nav, role, aria-label
 * - Oddělené menu pro desktop/mobil
 * - Pevná šířka pravé části pro stabilní layout
 * - Mobilní menu ve spodní části obrazovky
 */
const Navbar = () => {
  const isMobile = useIsMobile();
  const { user } = useAuth();
  const { isAdmin } = useUserRoles();
  const navigate = useNavigate();
  
  // Hlavní menu položky s ikonami - komunita se přesměruje na dashboard pro přihlášené
  const menuItems = [
    { path: "/platforma", label: "Platforma", icon: <Settings className="h-5 w-5" /> },
    { path: "/agenti", label: "Agenti", icon: <Bot className="h-5 w-5" /> },
    { path: "/obsah", label: "Demo", icon: <FileText className="h-5 w-5" /> },
    { path: "/cenik", label: "Ceník", icon: <CreditCard className="h-5 w-5" /> },
    { path: user ? "/dashboard/komunita" : "/komunita", label: "Komunita", icon: <MessagesSquare className="h-5 w-5" /> },
  ];

  return (
    <nav className="py-4 border-b border-gray-100 dark:border-border bg-white dark:bg-background sticky top-0 z-40" role="navigation" aria-label="Hlavní navigace">
      <div className="container flex items-center justify-between">
        {/* Logo vlevo */}
        <div className="flex items-center gap-2">
          <Logo size="md" showBeta={true} />
        </div>
        
        {/* Desktop menu uprostřed (bez vyhledávání) */}
        <div className="hidden md:flex items-center gap-6">
          <DesktopNavMenu menuItems={menuItems} isAdmin={isAdmin} />
        </div>
        
        {/* Pravá část: Credits + Dashboard + Notifikace + UserMenu */}
        <div className="flex items-center gap-3 w-[380px] justify-end">
          {/* Credits Balance (Desktop) - pouze pro přihlášené uživatele */}
          {user && (
            <div className="hidden md:block">
              <CreditsBalance 
                variant="minimal" 
                onClick={() => navigate("/dashboard/predplatne")}
              />
            </div>
          )}
          
          {/* Dashboard Button (Desktop) - pouze pro přihlášené uživatele */}
          {user && (
            <div className="hidden md:block">
              <Button 
                onClick={() => navigate("/dashboard")}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white font-medium px-4 py-2 shadow-md hover:shadow-lg transition-all duration-200 scale-110"
                size="sm"
              >
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </div>
          )}
          
          {/* Notifikace (pouze pro přihlášené uživatele na desktopu) */}
          {user && (
            <div className="hidden md:block">
              <NotificationDropdown />
            </div>
          )}
          
          {/* User Menu (Desktop) */}
          <div className="hidden md:block">
            <UserMenu />
          </div>
          
          {/* Mobile Credits + Dashboard Button + Notifikace + User Menu or Login */}
          <div className="md:hidden flex items-center gap-2">
            {user ? (
              <>
                <CreditsBalance 
                  variant="minimal" 
                  className="mr-1"
                  onClick={() => navigate("/dashboard/predplatne")}
                />
                <Button 
                  onClick={() => navigate("/dashboard")}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white scale-110"
                  size="sm"
                >
                  <LayoutDashboard className="h-4 w-4" />
                </Button>
                <NotificationDropdown />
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
          
          {/* Mobile Menu - Bottom Navigation (bez hamburger menu) */}
          <MobileMenu menuItems={menuItems} isAdmin={isAdmin} showHamburger={false} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
