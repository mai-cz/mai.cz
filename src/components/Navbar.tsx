import { useIsMobile } from "@/hooks/use-mobile";
import UserMenu from "./navigation/UserMenu";
import { MobileMenu } from "./navigation/MobileMenu";
import { DesktopNavMenu } from "./navigation/DesktopNavMenu";
import Logo from "./Logo";
import { useUserRoles } from "@/hooks/useUserRoles";

/**
 * Hlavní navigační lišta (Navbar)
 * - Semantic nav, role, aria-label
 * - Oddělené menu pro desktop/mobil
 * - Pevná šířka pravé části pro stabilní layout
 */
const Navbar = () => {
  const isMobile = useIsMobile();
  const { isAdmin } = useUserRoles();
  
  // Hlavní menu položky
  const menuItems = [
    { path: "/agenti", label: "Agenti" },
    { path: "/novinky", label: "Novinky" },
    { path: "/akademie", label: "Akademie" },
    { path: "/komunita", label: "Komunita" },
  ];

  return (
    <nav className="py-4 border-b border-gray-100 bg-white sticky top-0 z-50" role="navigation" aria-label="Hlavní navigace">
      <div className="container flex items-center justify-between">
        {/* Logo vlevo */}
        <div className="flex items-center gap-2">
          <Logo size="md" showBeta={true} />
        </div>
        
        {/* Desktop menu uprostřed */}
        <DesktopNavMenu menuItems={menuItems} isAdmin={isAdmin} />
        
        {/* Pravá část: UserMenu + MobileMenu, vždy pevná šířka */}
        <div className="flex items-center gap-3 w-[240px] justify-end">
          {/* User Menu (Desktop) */}
          <UserMenu />
          
          {/* Mobile Menu */}
          <MobileMenu menuItems={menuItems} isAdmin={isAdmin} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
