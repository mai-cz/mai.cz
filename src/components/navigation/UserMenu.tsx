import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, LogOut, Sparkles, Bookmark, Shield, Palette, Settings } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useUserRoles } from "@/hooks/useUserRoles";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal
} from "@/components/ui/dropdown-menu";
import { ThemeToggleMenuItem } from "@/components/ui/theme-toggle";
import { SettingsModal } from "@/components/settings/SettingsModal";
import { getAppVersion, formatVersion } from "@/utils/version";

export interface UserData {
  email?: string | null;
  id?: string;
  user_metadata?: {
    avatar_url?: string;
    first_name?: string;
    last_name?: string;
    [key: string]: any;
  };
}

const UserMenu = () => {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const { isAdmin, isLoading: rolesLoading } = useUserRoles();
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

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
    if (!user) return "U";
    
    // Try to get initials from first_name and last_name
    const firstName = user.user_metadata?.first_name;
    const lastName = user.user_metadata?.last_name;
    
    if (firstName && lastName) {
      return (firstName[0] + lastName[0]).toUpperCase();
    } else if (firstName) {
      return firstName[0].toUpperCase();
    } else if (user.email) {
      return user.email[0].toUpperCase();
    }
    
    return "U";
  };

  const getUserAvatarUrl = () => {
    return user?.user_metadata?.avatar_url || null;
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
            <AvatarImage src={getUserAvatarUrl()} alt="Uživatelský avatar" />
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
          onClick={() => navigate("/dashboard")}
        >
          <Bookmark className="mr-2 h-4 w-4" />
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          className="cursor-pointer"
          onClick={() => setIsSettingsOpen(true)}
        >
          <Settings className="mr-2 h-4 w-4" />
          <span>Nastavení</span>
        </DropdownMenuItem>
        
        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="cursor-pointer">
            <Palette className="mr-2 h-4 w-4" />
            <span>Téma</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubContent>
              <ThemeToggleMenuItem />
            </DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>
        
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
        
        {/* Verze platformy - jemný, subtilní design */}
        <div className="px-3 py-2 text-xs text-muted-foreground/70 select-none">
          <div className="flex items-center justify-center">
            <span className="font-mono tracking-wide opacity-60">
              {formatVersion(getAppVersion())}
            </span>
          </div>
        </div>
        
        <DropdownMenuItem 
          className="text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer"
          onClick={signOut}
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Odhlásit se</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
      
      {/* Settings Modal */}
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onOpenChange={setIsSettingsOpen} 
      />
    </DropdownMenu>
  );
};

export default UserMenu;
