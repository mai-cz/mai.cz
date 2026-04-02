import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showBeta?: boolean;
}

const Logo = ({ size = "md", showBeta = false }: LogoProps) => {
  const { user } = useAuth();
  const location = useLocation();
  const iconSizeClasses = {
    sm: "h-5 w-5",
    md: "h-7 w-7",
    lg: "h-10 w-10"
  };
  
  const textSizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl"
  };

  // Always redirect to landing page when on main page, otherwise to dashboard if logged in
  const isOnMainPage = location.pathname === "/";
  const linkTo = isOnMainPage ? "/" : (user ? "/dashboard" : "/");

  return (
    <Link to={linkTo} className="flex items-center gap-2">
      {/* Light mode logo */}
      <img 
        src="/favicon.png" 
        alt="MAI Logo" 
        className={`${iconSizeClasses[size]} object-contain dark:hidden`}
      />
      {/* Dark mode logo */}
      <img 
        src="/logoblack.png" 
        alt="MAI Logo" 
        className={`${iconSizeClasses[size]} object-contain hidden dark:block`}
      />
      <div className="relative">
        {/* Light mode text */}
        <span 
          className={`font-black tracking-tight text-gray-950 ${textSizeClasses[size]} dark:hidden`} 
          style={{fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif', letterSpacing: '-0.02em'}}
        >
          MAI
        </span>
        {/* Dark mode text */}
        <span 
          className={`font-black tracking-tight text-white ${textSizeClasses[size]} hidden dark:block`} 
          style={{fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif', letterSpacing: '-0.02em'}}
        >
          MAI
        </span>
        {/* Czech flag as superscript */}
        <span className="absolute -top-0.5 -right-6 text-sm opacity-80 hover:opacity-100 transition-opacity duration-300 transform hover:scale-110" title="Český produkt">🇨🇿</span>
      </div>
      {showBeta && (
        <span className="bg-gradient-to-br from-agent-purple/20 to-agent-blue/20 text-xs font-medium px-2 py-0.5 rounded-full">Beta</span>
      )}
    </Link>
  );
};

export default Logo;
