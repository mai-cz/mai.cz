import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { File, Download } from "lucide-react";

interface Resource {
  id: string;
  created_at: string;
  updated_at: string;
  title: string;
  description: string;
  type: string;
  downloadUrl: string;
}

const AcademyPage = () => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResources = async () => {
      const { data, error } = await supabase
        .from('resources')
        .select('*');
      
      if (!error && data) {
        // Add downloadUrl for compatibility
        const resourcesWithUrl = data.map(resource => ({
          ...resource,
          downloadUrl: `/resources/${resource.id}` // fallback URL
        }));
        setResources(resourcesWithUrl);
      }
    };
    
    fetchResources();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-gray-800">
          Vzdělávací materiály
        </h1>
        <p className="text-base sm:text-lg text-gray-600 mb-8 sm:mb-12 max-w-3xl">
          Prohlédněte si naše vzdělávací materiály, které vám pomohou lépe porozumět AI a automatizaci.
        </p>

        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-700 mb-4">
            Užitečné zdroje
          </h2>
          <ScrollArea className="rounded-md border">
            <div className="flex flex-col">
              {resources.map((resource) => (
                <Card key={resource.id} className="w-full">
                  <CardHeader>
                    <CardTitle className="flex justify-between items-center">
                      {resource.title}
                      <Button asChild>
                        <Link to={resource.downloadUrl} target="_blank" rel="noopener noreferrer">
                          <Download className="mr-2 h-4 w-4" />
                          Stáhnout
                        </Link>
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-500">{resource.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AcademyPage;
