import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import UserMenu from "./UserMenu";

interface MenuItem {
  path: string;
  label: string;
}

interface MobileMenuProps {
  menuItems: MenuItem[];
  isAdmin?: boolean;
}

export const MobileMenu = ({ menuItems, isAdmin }: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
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
  );
};
