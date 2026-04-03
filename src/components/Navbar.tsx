import { useState, useEffect } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import UserMenu from "./navigation/UserMenu";
import { DesktopNavMenu } from "./navigation/DesktopNavMenu";
import NotificationDropdown from "./navigation/NotificationDropdown";
// import PlatformSearch from "./navigation/PlatformSearch";
import Logo from "./Logo";

import { Home, Settings, FileText, MessagesSquare, LayoutDashboard, Bot, CreditCard } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useUserRoles } from "@/hooks/useUserRoles";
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
  const { user } = useAuth();
  const { isAdmin } = useUserRoles();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Hlavní menu položky s ikonami - komunita se přesměruje na dashboard pro přihlášené
  const menuItems = [
    { path: "/platforma", label: "Platforma", icon: <Settings className="h-5 w-5" /> },
    { path: "/agenti", label: "Agenti", icon: <Bot className="h-5 w-5" /> },
    { path: "/obsah", label: "Demo", icon: <FileText className="h-5 w-5" /> },
    { path: "/cenik", label: "Ceník", icon: <CreditCard className="h-5 w-5" /> },
    { path: user ? "/dashboard/komunita" : "/komunita", label: "Komunita", icon: <MessagesSquare className="h-5 w-5" /> },
  ];

  return (
    <nav 
      className={`bg-transparent sticky z-40 transition-all duration-300 ${
        isScrolled ? 'top-0 py-0' : 'top-4 py-2 px-4 sm:px-6 md:px-8'
      }`} 
      role="navigation" 
      aria-label="Hlavní navigace"
    >
      <div className={`container mx-auto bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg border border-gray-200/60 dark:border-gray-800/60 shadow-[0_2px_12px_0_rgba(0,0,0,0.06)] dark:shadow-[0_2px_12px_0_rgba(0,0,0,0.5)] px-4 sm:px-6 flex items-center justify-between transition-all duration-300 ${
        isScrolled ? 'rounded-none border-b border-t-0 border-x-0 py-2.5' : 'rounded-2xl py-3'
      }`}>
      {/* Logo vlevo */}
      <div className="flex items-center gap-2">
        <Logo size="md" />
      </div>
      
      {/* Desktop menu uprostřed (bez vyhledávání) */}
      <div className="hidden md:flex items-center gap-1.5">
        <DesktopNavMenu menuItems={menuItems} isAdmin={isAdmin} />
      </div>
      
      {/* Pravá část: Dashboard + Notifikace + UserMenu */}
      <div className="flex items-center gap-2.5 w-[380px] justify-end">
        {/* Dashboard Button (Desktop) - pouze pro přihlášené uživatele */}
        {user && (
          <div className="hidden md:block">
            <Button 
              onClick={() => navigate("/dashboard")}
              className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-950 font-medium px-4 h-9 rounded-lg shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] hover:shadow-[0_2px_4px_0_rgba(0,0,0,0.1)] transition-all duration-200 text-[14px]"
              size="sm"
            >
              <LayoutDashboard className="mr-1.5 h-3.5 w-3.5" />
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
        
        {/* Mobile Dashboard Button + Notifikace + User Menu or Login */}
        <div className="md:hidden flex items-center gap-2">
          {user ? (
            <>
              <Button 
                onClick={() => navigate("/dashboard")}
                className="bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-950 rounded-lg h-8 w-8 p-0 shadow-sm"
                size="sm"
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
              </Button>
              <NotificationDropdown />
              <UserMenu />
            </>
          ) : (
            <Button 
              size="sm" 
              className="bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-950 rounded-lg h-8 px-3 font-medium shadow-sm text-[12px]"
              onClick={() => navigate("/prihlaseni")}
            >
              <Home className="mr-1 h-3.5 w-3.5" />
              Přihlášení
            </Button>
          )}
        </div>
      </div>
    </div>
    </nav>
  );
};

export default Navbar;
