import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";

const WebRedesignPage = () => {
  const [websiteUrl, setWebsiteUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (websiteUrl.trim()) {
      console.log("Processing:", websiteUrl);
    }
  };

  const showcaseWebsites = [
    { title: "Aviation", category: "Luxury", image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=800" },
    { title: "Restaurant", category: "Food & Drink", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800" },
    { title: "Software", category: "Tech", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" },
    { title: "Gallery", category: "Art", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100">
      <Helmet>
        <title>AI Webař – Redesign a tvorba webu novou generací | MAI.cz</title>
        <meta name="description" content="Automatizovaný redesign a modernizace webů pomocí AI. Proměňte starý web v moderní, konverzní a rychlý zážitek během minut." />
        <link rel="canonical" href="https://www.mai.cz/web" />
        <meta property="og:title" content="AI Webař – Redesign a tvorba webu | MAI.cz" />
        <meta property="og:description" content="Automatizovaný redesign a modernizace webů pomocí AI. Proměňte starý web v moderní a rychlý zážitek." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mai.cz/web" />
        <meta property="og:image" content="https://www.mai.cz/ai-platform-meta.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Webař – Redesign a tvorba webu | MAI.cz" />
        <meta name="twitter:description" content="Automatizovaný redesign a modernizace webů pomocí AI." />
        <meta name="twitter:image" content="https://www.mai.cz/ai-platform-meta.png" />
      </Helmet>

      {/* Minimal Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">AI Webař</span>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            className="text-sm font-medium rounded-full"
            onClick={() => window.location.href = 'https://www.mai.cz'}
          >
            Zpět na MAI.cz
          </Button>
        </div>
      </header>

      {/* Hero Section - Dynamic & Alive */}
      <section className="relative pt-40 pb-32 overflow-hidden">
        {/* Background blobs for "life" */}
        <div className="absolute top-20 right-[10%] w-96 h-96 bg-blue-400/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-10 left-[5%] w-72 h-72 bg-purple-400/10 rounded-full blur-[100px] animate-pulse" />

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50 mb-8">
              <span className="text-base">🎨</span>
              <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Redesign webu poháněný AI</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-8 leading-[0.9]">
              VÁŠ WEB.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-blue-400">PŘEPRACOVANÝ.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto font-medium">
              Vezmeme váš starý obsah a vytvoříme z něj moderní zážitek. Bez čekání, bez agentur.
            </p>

            {/* URL Input - Spotify Style with Life */}
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mb-12">
              <div className="relative group p-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[32px] hover:from-blue-600/40 hover:to-purple-600/40 transition-all duration-500">
                <div className="relative flex items-center bg-white dark:bg-gray-950 rounded-[28px] overflow-hidden shadow-2xl">
                  <Input
                    type="url"
                    placeholder="Vložte URL vašeho webu (např. mai.cz)"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    className="w-full h-16 px-8 text-lg border-0 bg-transparent focus-visible:ring-0 placeholder:text-gray-400"
                    required
                  />
                  <Button
                    type="submit"
                    size="lg"
                    className="h-14 mr-1 px-10 bg-black dark:bg-white text-white dark:text-black hover:scale-[1.02] active:scale-[0.98] rounded-[24px] font-bold text-lg transition-all"
                  >
                    Redesignovat
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </div>
              <p className="mt-4 text-sm text-gray-500 font-medium">
                Zkuste to zdarma. Žádná karta. Jen výsledek.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Showcase Section - Images & Life */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Postaveno naší AI</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">Prozkoumejte transformace, které naše platforma dokáže vytvořit během okamžiku.</p>
            </div>
            <div className="flex gap-2">
              <div className="px-6 py-2 bg-white dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 font-bold shadow-sm">
                +1 300 webů
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {showcaseWebsites.map((site, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="group relative aspect-[4/5] rounded-3xl overflow-hidden bg-gray-200 dark:bg-gray-800 cursor-pointer"
              >
                <img 
                  src={site.image} 
                  alt={site.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <p className="text-blue-400 text-sm font-bold mb-1 uppercase tracking-widest">{site.category}</p>
                  <h3 className="text-2xl font-bold text-white">{site.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Visual & Clean */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 uppercase">Jak to funguje</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">Ze starého webu na nový za pár minut. Bez agentur, bez čekání.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { num: "01", title: "Vložte URL", desc: "Zadejte adresu webu. AI ho analyzuje." },
              { num: "02", title: "Zpracování", desc: "Vylepšíme design a technologii." },
              { num: "03", title: "Úpravy", desc: "Upravte si návrh podle sebe." },
              { num: "04", title: "Start", desc: "Spusťte web na vlastní doméně." }
            ].map((step, i) => (
              <div key={i} className="relative p-8 rounded-[32px] bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-900 shadow-sm hover:shadow-xl transition-all group">
                <div className="text-5xl font-black text-gray-100 dark:text-gray-900 mb-6 group-hover:text-blue-600/20 transition-colors">{step.num}</div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits - High Impact */}
      <section className="py-32 bg-black text-white overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-tight">
                WEB, KTERÝ <br />
                <span className="text-blue-500">PRODÁVÁ.</span>
              </h2>
              <div className="space-y-6">
                {[
                  "Vyhledávače vás konečně uvidí",
                  "Získáte důvěru zákazníků na první pohled",
                  "Růst příjmů díky chytrému UX",
                  "Reprezentativní vzhled bez kompromisů"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                      <CheckCircle2 className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-lg font-medium text-gray-300">{text}</span>
                  </div>
                ))}
              </div>
              <Button className="mt-12 h-14 px-10 bg-white text-black hover:bg-gray-200 rounded-full font-bold text-lg">
                Chci nový web
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[48px] overflow-hidden border border-white/10 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200" 
                  className="w-full h-full object-cover"
                  alt="Modern workspace"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 p-8 bg-blue-600 rounded-3xl shadow-2xl -rotate-6 hidden md:block">
                <p className="text-2xl font-black text-white">3 vteřiny</p>
                <p className="text-blue-100 text-sm font-medium">na první dojem</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-12">
            PŘIPRAVENI NA <br />
            <span className="text-gray-400 dark:text-gray-600">ZMĚNU?</span>
          </h2>
          <Button
            size="lg"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="h-20 px-16 bg-black dark:bg-white text-white dark:text-black hover:scale-105 rounded-full text-2xl font-black transition-all shadow-2xl"
          >
            ZAČÍT REDESIGN
            <ArrowRight className="ml-3 h-8 w-8" />
          </Button>
          <p className="mt-8 text-gray-500 font-medium">Žádná registrace. Žádné čekání.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 dark:border-gray-900">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-sm font-medium text-gray-500">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span>AI Webař od MAI.cz</span>
          </div>
          <div>© 2026 Všechna práva vyhrazena</div>
        </div>
      </footer>
    </div>
  );
};

export default WebRedesignPage;
