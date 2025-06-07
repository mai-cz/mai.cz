
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import NovinkyContent from "@/components/content/NovinkyContent";
import TutorialyContent from "@/components/content/TutorialyContent";
import NastrojeContent from "@/components/content/NastrojeContent";
import AkademieContent from "@/components/content/AkademieContent";
import { Helmet } from "react-helmet";

const ContentPage = () => {
  const [activeTab, setActiveTab] = useState("novinky");

  return (
    <>
      <Helmet>
        <title>Obsah – Novinky, tutoriály a nástroje | MAI.cz</title>
        <meta name="description" content="Objevte nejnovější obsah o AI, praktické tutoriály, užitečné nástroje a vzdělávací materiály z akademie AI." />
        <meta property="og:title" content="Obsah – Novinky, tutoriály a nástroje | MAI.cz" />
        <meta property="og:description" content="Objevte nejnovější obsah o AI, praktické tutoriály, užitečné nástroje a vzdělávací materiály z akademie AI." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mai.cz/obsah" />
        <meta property="og:image" content="/ai-platform-meta.png" />
        <meta name="robots" content="index, follow" />
      </Helmet>
      
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        
        <main className="flex-grow container py-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                Obsah pro <span className="text-agent-purple">AI nadšence</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Objevte nejnovější trendy, praktické tutoriály a užitečné nástroje 
                pro práci s umělou inteligencí
              </p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="novinky">Novinky</TabsTrigger>
                <TabsTrigger value="tutorialy">Tutoriály</TabsTrigger>
                <TabsTrigger value="nastroje">Nástroje</TabsTrigger>
                <TabsTrigger value="akademie">Akademie</TabsTrigger>
              </TabsList>

              <TabsContent value="novinky" className="mt-0">
                <NovinkyContent />
              </TabsContent>

              <TabsContent value="tutorialy" className="mt-0">
                <TutorialyContent />
              </TabsContent>

              <TabsContent value="nastroje" className="mt-0">
                <NastrojeContent />
              </TabsContent>

              <TabsContent value="akademie" className="mt-0">
                <AkademieContent />
              </TabsContent>
            </Tabs>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default ContentPage;
