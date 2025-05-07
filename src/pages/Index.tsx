
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AgentGrid from "@/components/AgentGrid";
import ContentSection from "@/components/ContentSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <AgentGrid />
        <ContentSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
