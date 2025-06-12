import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showBeta?: boolean;
}

const Logo = ({ size = "md", showBeta = true }: LogoProps) => {
  const { user } = useAuth();
  const location = useLocation();
  const sizeClasses = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-12 w-12"
  };

  // Always redirect to landing page when on main page, otherwise to dashboard if logged in
  const isOnMainPage = location.pathname === "/";
  const linkTo = isOnMainPage ? "/" : (user ? "/dashboard" : "/");

  return (
    <Link to={linkTo} className="flex items-center gap-2">
      <span className="font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent text-3xl">MAI</span>
      {showBeta && (
        <span className="bg-gradient-to-br from-agent-purple/20 to-agent-blue/20 text-xs font-medium px-2 py-0.5 rounded-full">Beta</span>
      )}
    </Link>
  );
};

export default Logo;
