
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AgentGrid from "@/components/AgentGrid";
import ContentSection from "@/components/ContentSection";
import AcademySection from "@/components/AcademySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-gradient-to-br from-agent-purple/10 to-agent-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-tr from-agent-orange/10 to-agent-red/5 rounded-full blur-3xl"></div>
      </div>
      
      <Navbar />
      <main className="flex-grow relative z-10">
        <HeroSection />
        <AgentGrid />
        <ContentSection />
        <AcademySection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
