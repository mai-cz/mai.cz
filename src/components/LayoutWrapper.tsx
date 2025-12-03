import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { MobileMenu } from "./navigation/MobileMenu";
import { useAuth } from "@/hooks/use-auth";
import { useUserRoles } from "@/hooks/useUserRoles";
import { Settings, Bot, FileText, CreditCard, MessagesSquare } from "lucide-react";

interface LayoutWrapperProps {
  children: ReactNode;
  showFooter?: boolean;
}

const LayoutWrapper = ({ children, showFooter = true }: LayoutWrapperProps) => {
  const { user } = useAuth();
  const { isAdmin } = useUserRoles();

  // Menu items for mobile bottom nav
  const menuItems = [
    { path: "/platforma", label: "Platforma", icon: <Settings className="h-5 w-5" /> },
    { path: "/agenti", label: "Agenti", icon: <Bot className="h-5 w-5" /> },
    { path: "/obsah", label: "Demo", icon: <FileText className="h-5 w-5" /> },
    { path: "/cenik", label: "Ceník", icon: <CreditCard className="h-5 w-5" /> },
    { path: user ? "/dashboard/komunita" : "/komunita", label: "Komunita", icon: <MessagesSquare className="h-5 w-5" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pb-20 md:pb-0">
        {children}
      </main>
      {showFooter && <Footer />}
      
      {/* Mobile Bottom Navigation - outside all other containers */}
      <MobileMenu menuItems={menuItems} isAdmin={isAdmin} showHamburger={false} />
    </div>
  );
};

export default LayoutWrapper;

