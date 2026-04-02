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
  
  // Hlavní menu položky s ikonami - komunita se přesměruje na dashboard pro přihlášené
  const menuItems = [
    { path: "/platforma", label: "Platforma", icon: <Settings className="h-5 w-5" /> },
    { path: "/agenti", label: "Agenti", icon: <Bot className="h-5 w-5" /> },
    { path: "/obsah", label: "Demo", icon: <FileText className="h-5 w-5" /> },
    { path: "/cenik", label: "Ceník", icon: <CreditCard className="h-5 w-5" /> },
    { path: user ? "/dashboard/komunita" : "/komunita", label: "Komunita", icon: <MessagesSquare className="h-5 w-5" /> },
  ];

  return (
    <nav className="py-3 border-b border-gray-200/50 dark:border-gray-800/50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md sticky top-0 z-40" role="navigation" aria-label="Hlavní navigace">
      <div className="container flex items-center justify-between">
        {/* Logo vlevo */}
        <div className="flex items-center gap-2">
          <Logo size="md" />
        </div>
        
        {/* Desktop menu uprostřed (bez vyhledávání) */}
        <div className="hidden md:flex items-center gap-1">
          <DesktopNavMenu menuItems={menuItems} isAdmin={isAdmin} />
        </div>
        
        {/* Pravá část: Dashboard + Notifikace + UserMenu */}
        <div className="flex items-center gap-2 w-[380px] justify-end">
          {/* Dashboard Button (Desktop) - pouze pro přihlášené uživatele */}
          {user && (
            <div className="hidden md:block">
              <Button 
                onClick={() => navigate("/dashboard")}
                className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-950 font-medium px-4 h-9 rounded-md shadow-sm hover:shadow transition-all duration-200 text-[13px]"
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
                  className="bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-950 rounded-md h-8 w-8 p-0 shadow-sm"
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
                className="bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-950 rounded-md h-8 px-3 font-medium shadow-sm text-[12px]"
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
