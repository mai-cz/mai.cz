import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Home, FileText, MessagesSquare, Settings, Shield, Brain } from "lucide-react";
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
    { path: "/obsah", label: "Obsah", icon: <FileText className="h-5 w-5" /> },
    { path: user ? "/dashboard/komunita" : "/komunita", label: "Komunita", icon: <MessagesSquare className="h-5 w-5" /> },
  ];

  // Add admin link if user is admin, otherwise add "Nahradí tě?" link
  if (isAdmin) {
    navigationItems.push({ 
      path: "/administrace", 
      label: "Admin", 
      icon: <Shield className="h-5 w-5" /> 
    });
  } else {
    navigationItems.push({ 
      path: "/nahradi-te", 
      label: "AI?", 
      icon: <Brain className="h-5 w-5" /> 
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

    // Special case for "Nahradí tě?" - activate for /nahradi-te paths
    if (itemPath === "/nahradi-te") {
      return location.pathname.startsWith("/nahradi-te");
    }
    
    return location.pathname === itemPath || 
           (itemPath !== "/" && location.pathname.startsWith(itemPath));
  };

  return (
    <>
      {/* More menu button (top right) */}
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
                
                <Link 
                  to={isAdmin ? "/administrace" : "/nahradi-te"}
                  onClick={closeMenu}
                  className="flex items-center gap-3 py-3 px-3 font-medium hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200 border border-transparent hover:border-gray-200"
                >
                  <div className="w-5 h-5 text-gray-600">
                    {isAdmin ? <Shield className="h-5 w-5" /> : <Brain className="h-5 w-5" />}
                  </div>
                  <span>{isAdmin ? "Administrace" : "Nahradí tě?"}</span>
                </Link>
                
                <div className="pt-4 mt-4 border-t border-gray-200">
                  <UserMenu />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      )}

      {/* Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] bg-white/95 backdrop-blur-sm pb-safe border-t-2 border-gray-100">
        <div className="flex justify-around items-center h-16 bg-white/90">
          {navigationItems.slice(0, 5).map((item) => (
            <Link 
              key={item.path}
              to={item.path} 
              className={cn(
                "flex flex-col items-center justify-center px-3 py-1.5 text-xs rounded-xl transition-all duration-300 min-w-[60px]",
                isItemActive(item.path)
                  ? "text-black font-semibold" 
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              <div className={cn(
                "p-2 rounded-xl transition-all duration-300 border-2",
                isItemActive(item.path)
                  ? "bg-black/10 scale-110 border-black/20 shadow-sm" 
                  : "border-transparent hover:bg-gray-50 hover:border-gray-200 hover:scale-105"
              )}>
                {item.icon}
              </div>
              <span className={cn(
                "mt-1.5 font-medium text-[10px] leading-tight",
                isItemActive(item.path) ? "text-black" : "text-gray-600"
              )}>
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};
