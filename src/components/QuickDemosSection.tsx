import { Play } from "lucide-react";

// YouTube Shorts videos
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

const QuickDemosSection = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-7xl">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50 mb-4">
            <Play className="h-3.5 w-3.5 text-gray-700 dark:text-gray-300" />
            <span className="text-[11px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Rychlé ukázky</span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-950 dark:text-white mb-3 tracking-[-0.02em]">
            Podívejte se, jak agenti pracují
          </h2>
          <p className="text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal max-w-2xl">
            Krátká videa ukazující konkrétní funkce a možnosti AI agentů v akci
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
    </section>
  );
};

export default QuickDemosSection;
