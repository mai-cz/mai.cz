
import { Link } from "react-router-dom";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showBeta?: boolean;
}

const Logo = ({ size = "md", showBeta = true }: LogoProps) => {
  const sizeClasses = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-12 w-12"
  };

  return (
    <Link to="/" className="flex items-center gap-2">
      <img 
        src="/lovable-uploads/0235ec47-d51d-4a4b-b18f-ecd837c17cc6.png" 
        alt="MAI Logo" 
        className={`${sizeClasses[size]} object-contain`} 
      />
      {showBeta && (
        <span className="bg-gradient-to-br from-agent-purple/20 to-agent-blue/20 text-xs font-medium px-2 py-0.5 rounded-full">Beta</span>
      )}
    </Link>
  );
};

export default Logo;
