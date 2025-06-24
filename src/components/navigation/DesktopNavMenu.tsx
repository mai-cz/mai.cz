import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface MenuItem {
  path: string;
  label: string;
  icon?: React.ReactNode;
}

interface DesktopNavMenuProps {
  menuItems: MenuItem[];
  isAdmin?: boolean;
}

export const DesktopNavMenu = ({ menuItems, isAdmin }: DesktopNavMenuProps) => {
  const location = useLocation();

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
    <div className="hidden md:flex items-center space-x-8">
      <NavigationMenu>
        <NavigationMenuList>
          {menuItems.map((item) => (
            <NavigationMenuItem key={item.path}>
              <Link 
                to={item.path} 
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-100 hover:text-gray-900 focus:bg-gray-100 focus:text-gray-900 focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  isItemActive(item.path) 
                    ? "bg-gray-100 text-gray-900 font-semibold" 
                    : ""
                )}
              >
                {item.label}
              </Link>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      
      {/* Admin button pouze pro administrátory - bez AI kalkulačky */}
      {isAdmin && (
        <div className="flex items-center space-x-4">
          <Button variant="outline" asChild className="flex items-center gap-2">
            <Link to="/administrace">
              <Shield className="h-4 w-4" />
              Administrace
            </Link>
          </Button>
          <Button variant="outline" asChild className="flex items-center gap-2">
            <Link to="/dokumentace">
              <FileText className="h-4 w-4" />
              Dokumentace
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
};
