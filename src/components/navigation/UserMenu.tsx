import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, LogOut, Sparkles, Bookmark, Shield, Palette, Settings, FileText } from "lucide-react";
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
  const { user, signOut } = useAuth();
  const { isAdmin, isLoading: rolesLoading } = useUserRoles();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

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

  // Show login/register buttons if user is not logged in
  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Button 
          variant="outline" 
          className="hidden md:flex border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium px-4 h-9 rounded-lg transition-all duration-200 text-[14px] shadow-sm"
          onClick={() => navigate("/registrace")}
        >
          <Sparkles className="mr-1.5 h-3.5 w-3.5 text-gray-700 dark:text-gray-300" />
          Zdarma začít
        </Button>
        
        <Button 
          className="hidden md:flex bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-950 font-medium px-4 h-9 rounded-lg shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] hover:shadow-[0_2px_4px_0_rgba(0,0,0,0.1)] transition-all duration-200 text-[14px]"
          onClick={() => navigate("/prihlaseni")}
        >
          <User className="mr-1.5 h-3.5 w-3.5" />
          Přihlášení
        </Button>
      </div>
    );
  }

  // Show user dropdown if logged in
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="rounded-lg h-9 w-9 p-0 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200">
          <Avatar className="h-8 w-8">
            <AvatarImage src={getUserAvatarUrl()} alt="Uživatelský avatar" />
            <AvatarFallback className="bg-gray-900 dark:bg-white text-white dark:text-gray-950 border border-gray-200 dark:border-gray-800 shadow-sm font-medium text-[11px]">
              {getUserInitials()}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52 rounded-lg border-gray-200 dark:border-gray-800">
        <div className="px-2 py-1.5 text-[12px] text-gray-500 dark:text-gray-400 truncate font-normal">
          {user?.email}
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem 
          className="cursor-pointer text-[13px] rounded-md"
          onClick={() => navigate("/dashboard")}
        >
          <Bookmark className="mr-2 h-3.5 w-3.5" />
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          className="cursor-pointer text-[13px] rounded-md"
          onClick={() => setIsSettingsOpen(true)}
        >
          <Settings className="mr-2 h-3.5 w-3.5" />
          <span>Nastavení</span>
        </DropdownMenuItem>
        
        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="cursor-pointer text-[13px] rounded-md">
            <Palette className="mr-2 h-3.5 w-3.5" />
            <span>Téma</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubContent className="rounded-lg">
              <ThemeToggleMenuItem />
            </DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>
        
        {!rolesLoading && isAdmin && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              className="cursor-pointer text-[13px] rounded-md"
              onClick={() => navigate("/administrace")}
            >
              <Shield className="mr-2 h-3.5 w-3.5" />
              <span>Administrace</span>
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="cursor-pointer text-[13px] rounded-md"
              onClick={() => navigate("/dokumentace")}
            >
              <FileText className="mr-2 h-3.5 w-3.5" />
              <span>Dokumentace</span>
            </DropdownMenuItem>
          </>
        )}
        
        <DropdownMenuSeparator />
        
        {/* Verze platformy */}
        <div className="px-2 py-1.5 text-[11px] text-gray-400 dark:text-gray-500 select-none">
          <div className="flex items-center justify-center">
            <span className="font-mono tracking-wide opacity-60">
              {formatVersion(getAppVersion())}
            </span>
          </div>
        </div>
        
        <DropdownMenuItem 
          className="text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950/30 cursor-pointer text-[13px] rounded-md"
          onClick={signOut}
        >
          <LogOut className="mr-2 h-3.5 w-3.5" />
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
