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
    <nav className="py-3 border-b border-gray-200/20 dark:border-gray-800/30 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl sticky top-0 z-40 shadow-sm" role="navigation" aria-label="Hlavní navigace">
      <div className="container flex items-center justify-between">
        {/* Logo vlevo */}
        <div className="flex items-center gap-2">
          <Logo size="md" />
        </div>
        
        {/* Desktop menu uprostřed (bez vyhledávání) */}
        <div className="hidden md:flex items-center gap-6">
          <DesktopNavMenu menuItems={menuItems} isAdmin={isAdmin} />
        </div>
        
        {/* Pravá část: Dashboard + Notifikace + UserMenu */}
        <div className="flex items-center gap-3 w-[380px] justify-end">
          {/* Dashboard Button (Desktop) - pouze pro přihlášené uživatele */}
          {user && (
            <div className="hidden md:block">
              <Button 
                onClick={() => navigate("/dashboard")}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-5 py-2 h-10 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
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
          
          {/* Mobile Dashboard Button + Notifikace + User Menu or Login */}
          <div className="md:hidden flex items-center gap-2">
            {user ? (
              <>
                <Button 
                  onClick={() => navigate("/dashboard")}
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-full h-9 w-9 p-0 shadow-sm"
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
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-full h-9 px-4 font-medium shadow-sm"
                onClick={() => navigate("/prihlaseni")}
              >
                <Home className="mr-1.5 h-4 w-4" />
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
