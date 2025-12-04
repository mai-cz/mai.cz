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
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Header - Spotify Style */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-full mb-4">
            <Video className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">Video Demo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
            Sledujte naše AI agenty <span className="text-blue-600 dark:text-blue-400">v akci</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
            Prozkoumejte ukázky práce našich AI agentů a rychlých funkcí
          </p>
        </div>

        {/* Long-form Videos Section - Horizontal */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Kompletní ukázky</h3>
            <Badge className="bg-blue-600 text-white border-0 rounded-full">
              {longFormVideos.length} videí
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {longFormVideos.map((video) => (
              <Card 
                key={video.id}
                className="group relative overflow-hidden bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border-0"
              >
                <div className="relative aspect-video bg-black rounded-t-2xl overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white text-base group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {video.title}
                  </h4>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* YouTube Shorts Section - Vertical */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Quick Demos</h3>
            <Badge className="bg-blue-600 text-white border-0 rounded-full">
              {shortsVideos.length} shorts
            </Badge>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-start">
            {shortsVideos.map((video) => (
              <div
                key={video.id}
                className="relative bg-black rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-200"
                style={{
                  width: '240px',
                  height: '426px'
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

        {/* Call to Action - Spotify Style */}
        <div className="mt-16 text-center">
          <Card className="max-w-3xl mx-auto bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 border-0 rounded-3xl shadow-lg overflow-hidden">
            <div className="p-8 sm:p-12 relative">
              {/* Subtle pattern overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(255,255,255,0.05)_1px,_transparent_1px)] bg-[size:24px_24px]" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-6 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <Play className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                  Vyzkoušejte si to sami
                </h3>
                <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                  Zaregistrujte se zdarma a začněte používat AI agenty ještě dnes
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a
                    href="/registrace"
                    className="inline-flex items-center justify-center bg-white text-blue-600 hover:bg-gray-50 rounded-full h-14 px-10 font-bold shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    Začít zdarma
                  </a>
                  <a
                    href="/agenti"
                    className="inline-flex items-center justify-center border-2 border-white/30 text-white hover:bg-white/10 rounded-full h-14 px-10 font-semibold transition-all duration-200"
                  >
                    Prohlédnout agenty
                  </a>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TutorialyContent; 