
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
        <title>Obsah – Novinky, Tutoriály a AI Nástroje | MAI.cz</title>
        <meta name="description" content="Najděte nejnovější články o AI, praktické tutoriály, recenze nástrojů a vzdělávací obsah. Držte krok s vývojem umělé inteligence." />
        <meta property="og:title" content="Obsah – Novinky, Tutoriály a AI Nástroje | MAI.cz" />
        <meta property="og:description" content="Najděte nejnovější články o AI, praktické tutoriály, recenze nástrojů a vzdělávací obsah. Držte krok s vývojem umělé inteligence." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mai.cz/obsah" />
        <meta property="og:image" content="https://mai.cz/ai-platform-meta.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="cs_CZ" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Obsah – Novinky, Tutoriály a AI Nástroje | MAI.cz" />
        <meta name="twitter:description" content="Najděte nejnovější články o AI, praktické tutoriály, recenze nástrojů a vzdělávací obsah." />
        <meta name="twitter:image" content="https://mai.cz/ai-platform-meta.png" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://mai.cz/obsah" />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <section className="py-12 bg-gradient-to-br from-white via-slate-50 to-gray-100">
            <div className="container px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                  Objevte svět AI
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Prozkoumejte nejnovější články, tutoriály a nástroje, které vám pomohou lépe porozumět umělé inteligenci a využít ji ve svůj prospěch.
                </p>
              </div>
            </div>
          </section>

          <section className="py-8">
            <div className="container px-4 sm:px-6 lg:px-8">
              <Tabs
                defaultValue="novinky"
                className="w-full"
                onValueChange={(value) => setActiveTab(value)}
              >
                <TabsList className="flex justify-center space-x-4">
                  <TabsTrigger value="novinky" className="data-[state=active]:bg-agent-purple data-[state=active]:text-white">
                    Novinky
                  </TabsTrigger>
                  <TabsTrigger value="tutorialy" className="data-[state=active]:bg-agent-purple data-[state=active]:text-white">
                    Tutoriály
                  </TabsTrigger>
                  <TabsTrigger value="nastroje" className="data-[state=active]:bg-agent-purple data-[state=active]:text-white">
                    Nástroje
                  </TabsTrigger>
                  <TabsTrigger value="akademie" className="data-[state=active]:bg-agent-purple data-[state=active]:text-white">
                    Akademie
                  </TabsTrigger>
                </TabsList>
                <div className="mt-6">
                  <TabsContent value="novinky" className="outline-none">
                    <NovinkyContent />
                  </TabsContent>
                  <TabsContent value="tutorialy" className="outline-none">
                    <TutorialyContent />
                  </TabsContent>
                  <TabsContent value="nastroje" className="outline-none">
                    <NastrojeContent />
                  </TabsContent>
                  <TabsContent value="akademie" className="outline-none">
                    <AkademieContent />
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ContentPage;
