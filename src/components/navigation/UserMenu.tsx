import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, LogOut, Sparkles, Bookmark, Shield } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useUserRoles } from "@/hooks/useUserRoles";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";

export interface UserData {
  email?: string | null;
  id?: string;
}

const UserMenu = () => {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const { isAdmin, isLoading: rolesLoading } = useUserRoles();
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

  const getUserInitials = () => {
    if (!user || !user.email) return "U";
    return user.email.substring(0, 1).toUpperCase();
  };

  // Show loading skeleton while checking user
  if (isLoading) {
    return (
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-gray-100 animate-pulse" />
      </div>
    );
  }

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
            <AvatarFallback className="bg-white text-black border-2 border-black shadow-sm font-bold">
              {getUserInitials()}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="px-2 py-1.5 text-sm text-gray-500 truncate">
          {user?.email}
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem 
          className="cursor-pointer"
          onClick={() => navigate("/moje-ai")}
        >
          <Bookmark className="mr-2 h-4 w-4" />
          <span>Moje AI</span>
        </DropdownMenuItem>
        
        {!rolesLoading && isAdmin && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              className="cursor-pointer"
              onClick={() => navigate("/administrace")}
            >
              <Shield className="mr-2 h-4 w-4" />
              <span>Administrace</span>
            </DropdownMenuItem>
          </>
        )}
        
        <DropdownMenuSeparator />
        <DropdownMenuItem 
          className="text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer"
          onClick={signOut}
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Odhlásit se</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
