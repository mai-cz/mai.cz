
import { useIsMobile } from "@/hooks/use-mobile";
import UserMenu from "./navigation/UserMenu";
import { MobileMenu } from "./navigation/MobileMenu";
import { DesktopNavMenu } from "./navigation/DesktopNavMenu";
import Logo from "./Logo";

const Navbar = () => {
  const isMobile = useIsMobile();
  
  const menuItems = [
    { path: "/marketplace", label: "Agenti" },
    { path: "/news", label: "Novinky" },
    { path: "/academy", label: "Akademie" },
    { path: "/community", label: "Komunita" },
  ];

  return (
    <nav className="py-4 border-b border-gray-100 bg-white sticky top-0 z-50">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Logo size="md" showBeta={true} />
        </div>
        
        {/* Desktop Menu */}
        <DesktopNavMenu menuItems={menuItems} />
        
        <div className="flex items-center gap-3">
          {/* User Menu (Desktop) */}
          <UserMenu />
          
          {/* Mobile Menu */}
          <MobileMenu menuItems={menuItems} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
