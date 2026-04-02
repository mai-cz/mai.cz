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
    <div className="hidden md:flex items-center space-x-1">
      <NavigationMenu>
        <NavigationMenuList>
          {menuItems.map((item) => (
            <NavigationMenuItem key={item.path}>
              <Link 
                to={item.path} 
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-lg bg-transparent px-3.5 py-2 text-[14px] font-medium transition-all duration-200",
                  isItemActive(item.path) 
                    ? "bg-gray-100 dark:bg-gray-800 text-gray-950 dark:text-white shadow-sm" 
                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-white"
                )}
              >
                {item.label}
              </Link>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      
      {/* Admin button pouze pro administrátory */}
      {isAdmin && (
        <div className="flex items-center space-x-1 ml-3">
          <Button variant="outline" asChild className="flex items-center gap-1.5 rounded-lg h-9 px-3.5 text-[14px] border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 shadow-sm">
            <Link to="/administrace">
              <Shield className="h-3.5 w-3.5" />
              Administrace
            </Link>
          </Button>
          <Button variant="outline" asChild className="flex items-center gap-1.5 rounded-lg h-9 px-3.5 text-[14px] border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 shadow-sm">
            <Link to="/dokumentace">
              <FileText className="h-3.5 w-3.5" />
              Dokumentace
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
};
