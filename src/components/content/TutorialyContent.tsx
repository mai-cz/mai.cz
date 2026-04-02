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
    <div className="py-6">
      {/* Compact Intro */}
      <div className="mb-8">
        <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
          Prozkoumejte ukázky práce našich AI agentů a rychlých funkcí
        </p>
      </div>

      {/* Long-form Videos Section */}
      <div className="mb-10">
        <div className="flex items-center gap-2.5 mb-4">
          <h3 className="text-base font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Kompletní ukázky</h3>
          <span className="text-[11px] text-gray-500 font-normal">
            {longFormVideos.length} videí
          </span>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {longFormVideos.map((video) => (
              <Card 
                key={video.id}
                className="group relative overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200/80 dark:border-gray-800/80"
              >
                <div className="relative aspect-video bg-gradient-to-br from-gray-900 to-black rounded-t-lg overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
                <div className="p-3 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30">
                  <h4 className="font-medium text-gray-900 dark:text-white text-[13px] leading-tight tracking-[-0.01em]">
                    {video.title}
                  </h4>
                </div>
              </Card>
            ))}
        </div>
      </div>

      {/* YouTube Shorts Section */}
      <div className="mb-10">
        <div className="flex items-center gap-2.5 mb-4">
          <h3 className="text-base font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Quick Demos</h3>
          <span className="text-[11px] text-gray-500 font-normal">
            {shortsVideos.length} shorts
          </span>
        </div>
        
        <div className="flex flex-wrap gap-3 justify-start">
          {shortsVideos.map((video) => (
            <div
              key={video.id}
              className="relative bg-gradient-to-br from-gray-900 to-black rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200/80 dark:border-gray-800/80"
              style={{
                width: '220px',
                height: '391px'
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

      {/* Call to Action */}
      <div className="mt-10">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 dark:from-gray-900 dark:to-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.03),_transparent_50%)]"></div>
          <div className="p-8 text-center relative">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-950 dark:text-white mb-2 leading-tight tracking-[-0.02em]">
              Vyzkoušejte si to sami
            </h3>
            <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-5 max-w-xl mx-auto leading-relaxed font-normal">
              Zaregistrujte se zdarma a začněte používat AI agenty ještě dnes
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5 justify-center items-center">
              <a
                href="/registrace"
                className="inline-flex items-center justify-center bg-gray-900 dark:bg-white text-white dark:text-gray-950 hover:bg-gray-800 dark:hover:bg-gray-100 rounded-md h-9 px-4 font-medium text-[13px] shadow-sm hover:shadow transition-all duration-200"
              >
                Začít zdarma
              </a>
              <a
                href="/agenti"
                className="inline-flex items-center justify-center border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md h-9 px-4 font-medium text-[13px] transition-all duration-200"
              >
                Prohlédnout agenty
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorialyContent; 