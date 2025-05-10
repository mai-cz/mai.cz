
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, LogOut, Sparkles } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

export interface UserData {
  email?: string | null;
  id?: string;
}

const UserMenu = () => {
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

  // Show login/register buttons if user is not logged in
  if (!isLoading && !user) {
    return (
      <div className="flex items-center gap-3">
        <Button 
          variant="outline" 
          className="hidden md:flex border-purple-200 hover:border-agent-purple/50 hover:bg-agent-purple/5 font-medium px-6"
          onClick={() => navigate("/registrace")}
        >
          <Sparkles className="mr-2 h-4 w-4 text-agent-orange" />
          Zdarma začít
        </Button>
        
        <Button 
          className="hidden md:flex bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white font-medium px-6"
          onClick={() => navigate("/prihlaseni")}
        >
          <User className="mr-2 h-4 w-4" />
          Přihlášení
        </Button>
      </div>
    );
  }

  // Show user dropdown if logged in
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="rounded-full h-10 w-10 p-0">
          <Avatar>
            <AvatarFallback className="bg-agent-purple/10 text-agent-purple">
              {getUserInitials()}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="px-2 py-1.5 text-sm text-gray-500 truncate">
          {user?.email}
        </div>
        <DropdownMenuItem 
          className="text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer"
          onClick={handleSignOut}
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Odhlásit se</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
