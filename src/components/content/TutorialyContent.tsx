import { Video, Play } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// YouTube video data
const longFormVideos = [
  {
    id: "q8iy2YO6pnc",
    title: "AI Grafik - Ukázka práce",
    url: "https://www.youtube.com/watch?v=q8iy2YO6pnc"
  },
  {
    id: "iYorPBnI9KU",
    title: "Monstera Agent - Demo",
    url: "https://www.youtube.com/watch?v=iYorPBnI9KU"
  },
  {
    id: "Mdip-fsqLok",
    title: "AI Prodejce pro E-shopy",
    url: "https://www.youtube.com/watch?v=Mdip-fsqLok"
  }
];

const shortsVideos = [
  {
    id: "bMvOeAzxWns",
    url: "https://www.youtube.com/shorts/bMvOeAzxWns"
  },
  {
    id: "kSmwh2zoL5o",
    url: "https://www.youtube.com/shorts/kSmwh2zoL5o"
  },
  {
    id: "sgCfPJVixuY",
    url: "https://www.youtube.com/shorts/sgCfPJVixuY"
  },
  {
    id: "RjqBgerNEwo",
    url: "https://www.youtube.com/shorts/RjqBgerNEwo"
  },
  {
    id: "3GsllpOcfyU",
    url: "https://www.youtube.com/shorts/3GsllpOcfyU"
  },
  {
    id: "sByiQBl3Ty8",
    url: "https://www.youtube.com/shorts/sByiQBl3Ty8"
  },
  {
    id: "uzW6PuaLkBA",
    url: "https://www.youtube.com/shorts/uzW6PuaLkBA"
  }
];

const TutorialyContent = () => {

  return (
    <div className="space-y-12">
      {/* Quick Demos Section - Now First */}
      <div>
        <div className="mb-5">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50 mb-3">
            <Play className="h-3.5 w-3.5 text-gray-700 dark:text-gray-300" />
            <span className="text-[11px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Rychlé ukázky</span>
          </div>
          <h3 className="text-lg font-medium text-gray-950 dark:text-white mb-1.5 tracking-[-0.01em]">Quick Demos</h3>
          <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
            Krátká videa ukazující konkrétní funkce a možnosti agentů
          </p>
        </div>
        
        {/* Horizontal scrollable container */}
        <div className="relative -mx-4 sm:mx-0">
          <div className="overflow-x-auto pb-4 px-4 sm:px-0 scrollbar-hide">
            <div className="flex gap-3 min-w-min">
              {shortsVideos.map((video) => (
                <div
                  key={video.id}
                  className="relative bg-gradient-to-br from-gray-900 to-black rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200/80 dark:border-gray-800/80 flex-shrink-0"
                  style={{
                    width: '200px',
                    height: '356px'
                  }}
                >
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}?autoplay=0&rel=0&modestbranding=1&playsinline=1`}
                    title={`Short ${video.id}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>
          
          {/* Scroll indicator */}
          <div className="flex justify-center mt-3 sm:hidden">
            <div className="flex gap-1">
              {[...Array(Math.ceil(shortsVideos.length / 2))].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-700" />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full Demos - Smaller Size */}
      <div>
        <div className="mb-5">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50 mb-3">
            <Video className="h-3.5 w-3.5 text-gray-700 dark:text-gray-300" />
            <span className="text-[11px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Kompletní ukázky</span>
          </div>
          <h3 className="text-lg font-medium text-gray-950 dark:text-white mb-1.5 tracking-[-0.01em]">Detailní procházky agenty</h3>
          <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
            Podívejte se, jak AI agenti pracují v reálném čase a vytváří profesionální výstupy
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {longFormVideos.map((video) => (
            <div 
              key={video.id}
              className="group relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200/80 dark:border-gray-800/80"
            >
              <div className="relative aspect-video bg-gradient-to-br from-gray-900 to-black overflow-hidden">
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
              <div className="p-3">
                <h4 className="font-medium text-gray-950 dark:text-white text-[13px] leading-tight tracking-[-0.01em]">
                  {video.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 border border-gray-200/80 dark:border-gray-800/80 rounded-lg overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.04),_transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.06),_transparent_60%)]"></div>
        <div className="p-8 text-center relative">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-950 dark:text-white mb-2 leading-tight tracking-[-0.02em]">
            Připraveni vyzkoušet?
          </h3>
          <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-5 max-w-xl mx-auto leading-relaxed font-normal">
            Začněte používat AI agenty zdarma a ušetřete desítky hodin měsíčně
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 justify-center items-center">
            <a
              href="/registrace"
              className="inline-flex items-center justify-center bg-gray-900 dark:bg-white text-white dark:text-gray-950 hover:bg-gray-800 dark:hover:bg-gray-100 rounded-lg h-9 px-4 font-medium text-[13px] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] hover:shadow-[0_2px_4px_0_rgba(0,0,0,0.1)] transition-all duration-200"
            >
              Začít zdarma
            </a>
            <a
              href="/agenti"
              className="inline-flex items-center justify-center border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg h-9 px-4 font-medium text-[13px] transition-all duration-200"
            >
              Prohlédnout agenty
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorialyContent; 