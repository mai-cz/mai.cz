import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Home, FileText, MessagesSquare, Settings, Shield, Bot, CreditCard } from "lucide-react";
import UserMenu from "./UserMenu";
// import PlatformSearch from "./PlatformSearch";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

interface MenuItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

interface MobileMenuProps {
  menuItems: MenuItem[];
  isAdmin?: boolean;
  showHamburger?: boolean;
}

export const MobileMenu = ({ menuItems, isAdmin, showHamburger = true }: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Define navigation items with icons - komunita se přesměruje na dashboard pro přihlášené
  const navigationItems = [
    { path: "/", label: "Domů", icon: <Home className="h-5 w-5" /> },
    { path: "/platforma", label: "Platforma", icon: <Settings className="h-5 w-5" /> },
    { path: "/agenti", label: "Agenti", icon: <Bot className="h-5 w-5" /> },
    { path: "/obsah", label: "Demo", icon: <FileText className="h-5 w-5" /> },
    { path: "/cenik", label: "Ceník", icon: <CreditCard className="h-5 w-5" /> },
    { path: user ? "/dashboard/komunita" : "/komunita", label: "Komunita", icon: <MessagesSquare className="h-5 w-5" /> },
  ];

  // Add admin link if user is admin (bez AI kalkulačky)
  if (isAdmin) {
    navigationItems.push({ 
      path: "/administrace", 
      label: "Admin", 
      icon: <Shield className="h-5 w-5" /> 
    });
  }

  // Helper function to determine if an item is active
  const isItemActive = (itemPath: string) => {
    if (itemPath === "/") {
      return location.pathname === "/";
    }
    
    // Special case for "Obsah" - activate for /obsah, /novinky, and /akademie
    if (itemPath === "/obsah") {
      return location.pathname.startsWith("/obsah") || 
             location.pathname.startsWith("/novinky") || 
             location.pathname.startsWith("/akademie");
    }

    // Special case for "Komunita" - activate for both /komunita and /dashboard/komunita
    if (itemPath === "/komunita" || itemPath === "/dashboard/komunita") {
      return location.pathname === "/komunita" || 
             location.pathname === "/dashboard/komunita";
    }
    
    return location.pathname === itemPath || 
           (itemPath !== "/" && location.pathname.startsWith(itemPath));
  };

  return (
    <>
      {/* More menu button (top right) - zobrazuje se pouze pokud je povoleno */}
      {showHamburger && (
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon"
                className="border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[350px] border-l-2 border-gray-100">
              <SheetHeader className="border-b border-gray-100 pb-4">
                <SheetTitle className="text-left text-lg font-semibold">Menu</SheetTitle>
              </SheetHeader>
              
              {/* Mobile Search - odebraná funkcionalita */}
              {/* <div className="mt-4 mb-4">
                <PlatformSearch />
              </div> */}
              
              <div className="flex flex-col space-y-2 mt-6">
                {menuItems.map((item) => (
                  <Link 
                    key={item.path}
                    to={item.path} 
                    onClick={closeMenu}
                    className="flex items-center gap-3 py-3 px-3 font-medium hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200 border border-transparent hover:border-gray-200"
                  >
                    <div className="w-5 h-5 text-gray-600">
                      {item.icon}
                    </div>
                    <span>{item.label}</span>
                  </Link>
                ))}
                
                {/* Admin link pouze pro administrátory - bez AI kalkulačky */}
                {isAdmin && (
                  <>
                    <Link 
                      to="/administrace"
                      onClick={closeMenu}
                      className="flex items-center gap-3 py-3 px-3 font-medium hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200 border border-transparent hover:border-gray-200"
                    >
                      <div className="w-5 h-5 text-gray-600">
                        <Shield className="h-5 w-5" />
                      </div>
                      <span>Administrace</span>
                    </Link>
                    <Link 
                      to="/dokumentace"
                      onClick={closeMenu}
                      className="flex items-center gap-3 py-3 px-3 font-medium hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200 border border-transparent hover:border-gray-200"
                    >
                      <div className="w-5 h-5 text-gray-600">
                        <FileText className="h-5 w-5" />
                      </div>
                      <span>Dokumentace</span>
                    </Link>
                  </>
                )}
                
                <div className="pt-4 mt-4 border-t border-gray-200">
                  <UserMenu />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      )}

      {/* Enhanced Bottom Navigation Bar - výraznější UI/UX */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] bg-white/98 backdrop-blur-lg pb-safe border-t-2 border-gray-200">
        <div className="flex justify-around items-center h-20 bg-gradient-to-t from-white to-white/95 px-2">
          {navigationItems.slice(0, 5).map((item) => (
            <Link 
              key={item.path}
              to={item.path} 
              className={cn(
                "flex flex-col items-center justify-center px-2 py-2 text-xs rounded-2xl transition-all duration-300 min-w-[64px] relative",
                isItemActive(item.path)
                  ? "text-blue-600 font-bold transform scale-110" 
                  : "text-gray-500 hover:text-gray-700 hover:scale-105"
              )}
            >
              {/* Active indicator */}
              {isItemActive(item.path) && (
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-blue-600 rounded-full shadow-sm" />
              )}
              
              <div className={cn(
                "p-3 rounded-2xl transition-all duration-300 border-2 shadow-sm",
                isItemActive(item.path)
                  ? "bg-blue-50 border-blue-200 shadow-blue-100/50" 
                  : "bg-gray-50 border-gray-200 hover:bg-gray-100 hover:border-gray-300 hover:shadow-md"
              )}>
                <div className={cn(
                  "transition-all duration-200",
                  isItemActive(item.path) ? "text-blue-600" : "text-gray-600"
                )}>
                  {item.icon}
                </div>
              </div>
              <span className={cn(
                "mt-1 font-semibold text-[10px] leading-tight text-center",
                isItemActive(item.path) ? "text-blue-600" : "text-gray-600"
              )}>
                {item.label}
              </span>
            </Link>
          ))}
        </div>
        
        {/* Subtle home indicator line */}
        <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-300 rounded-full opacity-60" />
      </div>
    </>
  );
};
