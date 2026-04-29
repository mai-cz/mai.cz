import { useState } from "react";
import StudioWorkspace from "../shared/StudioWorkspace";
import OptionGroup from "../shared/OptionGroup";
import type { StudioPreset } from "@/types/studio";

const presets: StudioPreset[] = [
  {
    id: "ad",
    label: "Reklamní spot",
    prompt:
      "Krátký reklamní spot: [produkt/služba], dynamická kamera, atraktivní záběr, plynulý pohyb, koncovka s logem.",
  },
  {
    id: "promo",
    label: "Promo na sociální sítě",
    prompt:
      "Vertikální video pro Instagram Reels / TikTok: [téma], rychlý střih, energie, hook v první sekundě.",
  },
  {
    id: "loop",
    label: "Animace / loop",
    prompt:
      "Bezešvý loop animace: [scéna nebo objekt], pomalý cinematický pohyb, atmosférické osvětlení.",
  },
];

type VideoModel = "kling" | "veo";
type VideoAspect = "16:9" | "9:16" | "1:1";
type VideoDuration = "5" | "10";

const VideoStudio = () => {
  const [model, setModel] = useState<VideoModel>("kling");
  const [aspect, setAspect] = useState<VideoAspect>("9:16");
  const [duration, setDuration] = useState<VideoDuration>("5");

  return (
    <StudioWorkspace
      modality="video"
      title="Tvorba videí"
      subtitle="Krátká AI videa z textu - Kling 2.1, Veo 3"
      placeholder="Popište video. Např. 'Cinematický záběr na šálek kávy stoupající na dřevěném stole, pomalý zoom in, ranní světlo...'"
      presets={presets}
      defaultModel={modelLabels[model]}
      buildInputData={() => ({
        model,
        aspect,
        duration_seconds: Number(duration),
      })}
      showBrandToggle={false}
      showMemoryToggle={false}
      optionsArea={
        <div className="space-y-5">
          <OptionGroup
            label="Model"
            value={model}
            onChange={(v) => setModel(v as VideoModel)}
            options={[
              { value: "kling", label: "Kling 2.1", hint: "Vysoká kvalita pohybu" },
              { value: "veo", label: "Veo 3", hint: "Google Veo 3 - cinematický look" },
            ]}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <OptionGroup
              label="Poměr stran"
              value={aspect}
              onChange={(v) => setAspect(v as VideoAspect)}
              options={[
                { value: "16:9", label: "16:9" },
                { value: "9:16", label: "9:16" },
                { value: "1:1", label: "1:1" },
              ]}
            />
            <OptionGroup
              label="Délka"
              value={duration}
              onChange={(v) => setDuration(v as VideoDuration)}
              options={[
                { value: "5", label: "5 sekund" },
                { value: "10", label: "10 sekund" },
              ]}
            />
          </div>
        </div>
      }
    />
  );
};

const modelLabels: Record<VideoModel, string> = {
  kling: "Kling 2.1",
  veo: "Veo 3",
};

export default VideoStudio;
