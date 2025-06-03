import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";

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
  return (
    <div className="hidden md:flex items-center space-x-8">
      <NavigationMenu>
        <NavigationMenuList>
          {menuItems.map((item) => (
            <NavigationMenuItem key={item.path}>
              <Link to={item.path} className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-100 hover:text-gray-900 focus:bg-gray-100 focus:text-gray-900 focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                {item.label}
              </Link>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      
      <div className="flex items-center space-x-4">
        <Button variant="outline" asChild className="flex items-center gap-2">
          <Link to={isAdmin ? "/administrace" : "/kontakt"}>
            {isAdmin && <Shield className="h-4 w-4" />}
            {isAdmin ? "Administrace" : "Kontakt"}
          </Link>
        </Button>
      </div>
    </div>
  );
};
