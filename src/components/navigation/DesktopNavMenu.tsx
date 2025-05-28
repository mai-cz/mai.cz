import { Link, useLocation } from "react-router-dom";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu";

interface DesktopNavMenuProps {
  menuItems: Array<{
    path: string;
    label: string;
  }>;
}

const DesktopNavMenu = ({ menuItems }: DesktopNavMenuProps) => {
  const location = useLocation();
  
  return (
    <div className="hidden md:flex items-center">
      <NavigationMenu>
        <NavigationMenuList className="space-x-1">
          {menuItems.map((item) => (
            <NavigationMenuItem key={item.path}>
              <Link 
                to={item.path} 
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  location.pathname === item.path ? 
                  "text-agent-blue bg-agent-blue/10" : 
                  "text-gray-600 hover:text-agent-blue hover:bg-blue-50"
                }`}
              >
                {item.label}
              </Link>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
};

export default DesktopNavMenu;
