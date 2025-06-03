import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Home, Newspaper, BookOpen, MessagesSquare, User, Shield } from "lucide-react";
import UserMenu from "./UserMenu";
import { cn } from "@/lib/utils";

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

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Define navigation items with icons
  const navigationItems = [
    { path: "/", label: "Domů", icon: <Home className="h-5 w-5" /> },
    { path: "/agenti", label: "Agenti", icon: <User className="h-5 w-5" /> },
    { path: "/novinky", label: "Novinky", icon: <Newspaper className="h-5 w-5" /> },
    { path: "/akademie", label: "Akademie", icon: <BookOpen className="h-5 w-5" /> },
    { path: "/komunita", label: "Komunita", icon: <MessagesSquare className="h-5 w-5" /> },
  ];

  // Add admin link if user is admin
  if (isAdmin) {
    navigationItems.push({ 
      path: "/administrace", 
      label: "Admin", 
      icon: <Shield className="h-5 w-5" /> 
    });
  }

  return (
    <>
      {/* More menu button (top right) */}
      {showHamburger && (
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[350px]">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              
              <div className="flex flex-col space-y-4 mt-6">
                {menuItems.map((item) => (
                  <Link 
                    key={item.path}
                    to={item.path} 
                    onClick={closeMenu}
                    className="py-2 font-medium hover:text-gray-600"
                  >
                    {item.label}
                  </Link>
                ))}
                
                <Link 
                  to={isAdmin ? "/administrace" : "/kontakt"}
                  onClick={closeMenu}
                  className="py-2 font-medium hover:text-gray-600"
                >
                  {isAdmin ? "Administrace" : "Kontakt"}
                </Link>
                
                <div className="pt-4 border-t">
                  <UserMenu />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      )}

      {/* Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] bg-white">
        <div className="flex justify-around items-center h-16 bg-white border-t border-gray-100">
          {navigationItems.slice(0, 5).map((item) => (
            <Link 
              key={item.path}
              to={item.path} 
              className={cn(
                "flex flex-col items-center justify-center px-2 py-1 text-xs",
                location.pathname === item.path || 
                (item.path !== "/" && location.pathname.startsWith(item.path)) 
                  ? "text-black font-semibold" 
                  : "text-gray-500"
              )}
            >
              <div className={cn(
                "p-1.5 rounded-full transition-all duration-200",
                location.pathname === item.path || 
                (item.path !== "/" && location.pathname.startsWith(item.path)) 
                  ? "bg-black/10 scale-110" 
                  : ""
              )}>
                {item.icon}
              </div>
              <span className="mt-1 font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
        {/* iOS Safe Area */}
        <div className="h-6 bg-white pb-safe" />
      </div>
    </>
  );
};
