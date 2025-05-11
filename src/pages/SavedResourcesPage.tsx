
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bookmark, Bot } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { toast } from "sonner";

interface SavedResource {
  id: string;
  title: string;
  type: string; // 'article', 'resource', 'course', 'tool', etc.
  path: string;
}

const SavedResourcesPage = () => {
  const [savedResources, setSavedResources] = useState<SavedResource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSavedResources = () => {
      setIsLoading(true);
      try {
        // Načtení uložených zdrojů z localStorage
        const savedItems = localStorage.getItem("savedResources");
        if (savedItems) {
          setSavedResources(JSON.parse(savedItems));
        }
      } catch (error) {
        console.error("Chyba při načítání uložených zdrojů:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSavedResources();
  }, []);

  const handleRemove = (id: string) => {
    const updatedResources = savedResources.filter(resource => resource.id !== id);
    setSavedResources(updatedResources);
    localStorage.setItem("savedResources", JSON.stringify(updatedResources));
    toast.success("Zdroj byl odstraněn z uložených");
  };
  
  const handleOpen = (path: string) => {
    navigate(path);
  };
  
  const getResourceTypeLabel = (type: string) => {
    switch (type) {
      case 'article': return 'Článek';
      case 'resource': return 'Zdroj';
      case 'course': return 'Kurz';
      case 'tool': return 'AI nástroj';
      default: return 'AI obsah';
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-grow container py-8 px-4 md:px-6">
        <div className="flex items-center gap-2 mb-8">
          <Bookmark className="h-6 w-6 text-agent-purple" />
          <h1 className="text-2xl font-bold">Mé uložené AI nástroje a zdroje</h1>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-agent-purple"></div>
          </div>
        ) : savedResources.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-lg">
            <Bot className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-700">Nemáte žádné uložené AI nástroje ani zdroje</h3>
            <p className="text-gray-500 mt-2 mb-6">Zdroje si můžete ukládat kliknutím na ikonu záložky na stránce daného nástroje nebo vzdělávacího obsahu.</p>
            <Button asChild className="bg-agent-purple hover:bg-agent-purple/90">
              <Link to="/academy">Prozkoumat AI nástroje</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedResources.map((resource) => (
              <div key={resource.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1 line-clamp-2">{resource.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {getResourceTypeLabel(resource.type)}
                  </p>
                  <div className="flex justify-between items-center">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleOpen(resource.path)}
                    >
                      Otevřít
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => handleRemove(resource.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      Odstranit
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default SavedResourcesPage;
