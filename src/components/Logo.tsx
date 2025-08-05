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
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10"
  };
  
  const textSizeClasses = {
    sm: "text-xl",
    md: "text-3xl",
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
          className={`font-black tracking-tight bg-gradient-to-r from-blue-800 via-blue-900 to-black bg-clip-text text-transparent ${textSizeClasses[size]} dark:hidden`} 
          style={{backgroundImage: 'linear-gradient(to right, #1e40af 0%, #1e3a8a 10%, #000000 100%)', fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif', letterSpacing: '-0.02em'}}
        >
          MAI
        </span>
        {/* Dark mode text */}
        <span 
          className={`font-black tracking-tight bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent ${textSizeClasses[size]} hidden dark:block`} 
          style={{backgroundImage: 'linear-gradient(to right, #ffffff 0%, #f5f5f5 50%, #d1d5db 100%)', fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif', letterSpacing: '-0.02em'}}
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
