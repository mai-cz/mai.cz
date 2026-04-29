import { useNavigate } from "react-router-dom";
import { Type, Image as ImageIcon, Video, Sparkles, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useStudioOutputs } from "@/hooks/useStudioOutputs";
import OutputCard from "./shared/OutputCard";
import { cn } from "@/lib/utils";
import { STUDIO_CREDITS } from "@/types/studio";

interface StudioTile {
  id: "text" | "image" | "video";
  title: string;
  description: string;
  icon: React.ReactNode;
  examples: string[];
  path: string;
}

const tiles: StudioTile[] = [
  {
    id: "text",
    title: "Text",
    description: "Pište s vaším tónem a fakty",
    icon: <Type className="h-6 w-6" />,
    examples: ["Příspěvky", "E-maily", "Reklamy"],
    path: "/dashboard/studio/text",
  },
  {
    id: "image",
    title: "Obrázek",
    description: "FLUX, Imagen, Ideogram, GPT Image",
    icon: <ImageIcon className="h-6 w-6" />,
    examples: ["Produktové foto", "Loga", "Vizuály"],
    path: "/dashboard/studio/image",
  },
  {
    id: "video",
    title: "Video",
    description: "Kling 2.1, Veo 3 - krátká videa z textu",
    icon: <Video className="h-6 w-6" />,
    examples: ["Reklamy", "Animace", "Promo"],
    path: "/dashboard/studio/video",
  },
];

const StudioPage = () => {
  const navigate = useNavigate();
  const { recent, remove } = useStudioOutputs();
  const recentOutputs = recent(undefined, 6);

  return (
    <div className="max-w-6xl mx-auto pb-12">
      {/* Hero */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 flex items-center justify-center shadow-sm">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            AI Studio
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-950 dark:text-white tracking-tight">
          Co vytvoříme?
        </h1>
        <p className="text-base text-gray-600 dark:text-gray-400 mt-2 font-normal max-w-2xl">
          Texty, obrázky a videa - automaticky propojená s vaší značkou a vašimi daty.
        </p>
      </div>

      {/* Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        {tiles.map((tile) => (
          <button
            key={tile.id}
            onClick={() => navigate(tile.path)}
            className="text-left group focus:outline-none"
          >
            <Card
              className={cn(
                "relative overflow-hidden h-full transition-all duration-200",
                "bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30",
                "border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm",
                "hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5"
              )}
            >
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-blue-500/8 to-purple-500/8 rounded-full -mr-14 -mt-14 transition-opacity group-hover:from-blue-500/15 group-hover:to-purple-500/15"></div>

              <CardContent className="relative z-10 p-7 flex flex-col h-full min-h-[220px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 flex items-center justify-center shadow-sm mb-5">
                  {tile.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-1.5">
                  {tile.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-5 leading-relaxed">
                  {tile.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {tile.examples.map((example) => (
                    <span
                      key={example}
                      className="text-[11px] px-2 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-medium"
                    >
                      {example}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between">
                  <span className="text-[11px] text-gray-500 dark:text-gray-500 font-medium">
                    od {STUDIO_CREDITS[tile.id]} kreditů
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-gray-700 dark:text-gray-300 group-hover:text-gray-950 dark:group-hover:text-white transition-colors">
                    Vytvořit
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </CardContent>
            </Card>
          </button>
        ))}
      </div>

      {/* Recent outputs */}
      {recentOutputs.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4 px-1">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Vaše nedávné výstupy
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentOutputs.map((output) => (
              <OutputCard key={output.id} output={output} onDelete={remove} />
            ))}
          </div>
        </div>
      )}

      {recentOutputs.length === 0 && (
        <Card className="bg-white dark:bg-gray-900 border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl">
          <CardContent className="p-10 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-gray-400 dark:text-gray-500" />
            </div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
              Zatím jste nic nevytvořili
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              Vyberte si modalitu výše a začněte tvořit. Vaše výstupy se zde budou
              automaticky ukládat.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StudioPage;
