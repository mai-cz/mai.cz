
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="py-5 border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">
            AgentHub
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-gray-600 hover:text-agent-purple transition-colors font-medium">Marketplace</a>
          <a href="#" className="text-gray-600 hover:text-agent-purple transition-colors font-medium">Categories</a>
          <a href="#" className="text-gray-600 hover:text-agent-purple transition-colors font-medium">Tutorials</a>
          <a href="#" className="text-gray-600 hover:text-agent-purple transition-colors font-medium">Blog</a>
        </div>
        <div>
          <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white font-medium">Sign In</Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
