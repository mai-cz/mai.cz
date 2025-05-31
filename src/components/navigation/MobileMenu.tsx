
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, ChevronRight } from "lucide-react";
import { UserMenu } from "./UserMenu";

export const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const closeMenu = () => {
    setIsOpen(false);
    setActiveSubmenu(null);
  };

  const toggleSubmenu = (menu: string) => {
    setActiveSubmenu(activeSubmenu === menu ? null : menu);
  };

  return (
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
            {/* AI Pracovníci submenu */}
            <div>
              <button
                onClick={() => toggleSubmenu('agents')}
                className="flex items-center justify-between w-full py-2 text-left font-medium hover:text-gray-600"
              >
                AI Pracovníci
                <ChevronRight 
                  className={`h-4 w-4 transition-transform ${
                    activeSubmenu === 'agents' ? 'rotate-90' : ''
                  }`} 
                />
              </button>
              {activeSubmenu === 'agents' && (
                <div className="ml-4 space-y-2 mt-2">
                  <Link 
                    to="/agents" 
                    onClick={closeMenu}
                    className="block py-2 text-sm text-gray-600 hover:text-gray-900"
                  >
                    Katalog agentů
                  </Link>
                  <Link 
                    to="/search" 
                    onClick={closeMenu}
                    className="block py-2 text-sm text-gray-600 hover:text-gray-900"
                  >
                    Vyhledávání
                  </Link>
                </div>
              )}
            </div>

            <Link 
              to="/community" 
              onClick={closeMenu}
              className="py-2 font-medium hover:text-gray-600"
            >
              Komunita
            </Link>
            
            <Link 
              to="/academy" 
              onClick={closeMenu}
              className="py-2 font-medium hover:text-gray-600"
            >
              AI Akademie
            </Link>
            
            <Link 
              to="/news" 
              onClick={closeMenu}
              className="py-2 font-medium hover:text-gray-600"
            >
              Novinky
            </Link>
            
            <Link 
              to="/contact" 
              onClick={closeMenu}
              className="py-2 font-medium hover:text-gray-600"
            >
              Kontakt
            </Link>
            
            <div className="pt-4 border-t">
              <UserMenu />
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};
