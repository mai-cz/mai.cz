
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="border-b border-gray-200 py-4">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">
            AgentHub
          </span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <a href="#" className="text-gray-600 hover:text-gray-900">Marketplace</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Categories</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Tutorials</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Blog</a>
        </div>
        <div>
          <Button className="bg-agent-purple hover:bg-agent-purple/90">Sign In</Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
