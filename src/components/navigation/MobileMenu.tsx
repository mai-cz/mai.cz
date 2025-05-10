
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Menu, X, Sparkles, LogOut, User } from "lucide-react";
import { Drawer, DrawerContent, DrawerTrigger, DrawerClose } from "@/components/ui/drawer";
import { useToast } from "@/components/ui/use-toast";
import type { UserData } from "./UserMenu";

interface MobileMenuProps {
  menuItems: Array<{
    path: string;
    label: string;
  }>;
}

const MobileMenu = ({ menuItems }: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (data?.user) {
        setUser(data.user);
      }
      setIsLoading(false);
    };
    
    checkUser();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          setUser(session.user);
        } else {
          setUser(null);
        }
        setIsLoading(false);
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      toast({
        title: "Odhlášení úspěšné",
        description: "Byl jste úspěšně odhlášen"
      });
      navigate("/");
      setIsOpen(false);
    } catch (error) {
      console.error("Error signing out:", error);
      toast({
        title: "Chyba při odhlášení",
        description: "Nastala chyba při odhlášení. Prosím zkuste to znovu."
      });
    }
  };

  const getUserInitials = () => {
    if (!user || !user.email) return "U";
    return user.email.substring(0, 1).toUpperCase();
  };

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Otevřít menu</span>
        </Button>
      </DrawerTrigger>
      <DrawerContent className="py-6 px-4">
        <div className="flex justify-between items-center mb-8">
          <Link to="/" onClick={() => setIsOpen(false)}>
            <span className="font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent text-3xl">MAI</span>
          </Link>
          <DrawerClose asChild>
            <Button variant="ghost" size="icon">
              <X className="h-5 w-5" />
            </Button>
          </DrawerClose>
        </div>
        
        <div className="flex flex-col gap-4 mb-8">
          {menuItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`text-lg font-medium py-3 px-4 rounded-lg transition-all ${
                location.pathname === item.path ? 
                "bg-agent-purple/10 text-agent-purple" : 
                "hover:bg-gray-100"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
        
        <div className="space-y-4 mt-auto">
          {!isLoading && user ? (
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center justify-center w-14 h-14 bg-agent-purple/10 rounded-full">
                <span className="text-agent-purple font-medium text-xl">
                  {getUserInitials()}
                </span>
              </div>
              <p className="text-sm text-gray-500 truncate max-w-[90%]">{user.email}</p>
              <Button 
                variant="outline" 
                className="w-full border border-red-200 hover:bg-red-50 hover:border-red-300 text-red-600"
                onClick={handleSignOut}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Odhlásit se
              </Button>
            </div>
          ) : (
            <>
              <Button 
                className="w-full bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white font-medium rounded-xl h-14 text-lg"
                onClick={() => {
                  navigate("/prihlaseni");
                  setIsOpen(false);
                }}
              >
                <User className="mr-2 h-5 w-5" />
                Přihlášení
              </Button>
              
              <Button 
                variant="outline"
                className="w-full border border-purple-200 hover:bg-agent-purple/5 hover:border-agent-purple/50 font-medium rounded-xl h-14 text-lg"
                onClick={() => {
                  navigate("/registrace");
                  setIsOpen(false);
                }}
              >
                <Sparkles className="mr-2 h-5 w-5 text-agent-orange" />
                Zdarma začít
              </Button>
            </>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default MobileMenu;
