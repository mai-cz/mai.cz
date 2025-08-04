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
      <img 
        src="/faviconnew.png" 
        alt="MAI Logo" 
        className={`${iconSizeClasses[size]} object-contain`}
      />
      <span className={`font-black tracking-tight bg-gradient-to-r from-blue-800 via-blue-900 to-black bg-clip-text text-transparent ${textSizeClasses[size]}`} style={{backgroundImage: 'linear-gradient(to right, #1e40af 0%, #1e3a8a 10%, #000000 100%)', fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif', letterSpacing: '-0.02em'}}>MAI</span>
      {showBeta && (
        <span className="bg-gradient-to-br from-agent-purple/20 to-agent-blue/20 text-xs font-medium px-2 py-0.5 rounded-full">Beta</span>
      )}
    </Link>
  );
};

export default Logo;
