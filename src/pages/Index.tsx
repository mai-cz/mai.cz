
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AgentGrid from "@/components/AgentGrid";
import ContentSection from "@/components/ContentSection";
import AcademySection from "@/components/AcademySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <AgentGrid />
        <div className="bg-gradient-to-b from-white to-blue-50/10 py-2">
          <ContentSection />
        </div>
        <AcademySection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
