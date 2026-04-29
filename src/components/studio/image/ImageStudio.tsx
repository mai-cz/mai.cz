import { useState } from "react";
import StudioWorkspace from "../shared/StudioWorkspace";
import OptionGroup from "../shared/OptionGroup";
import type { StudioPreset } from "@/types/studio";

const presets: StudioPreset[] = [
  {
    id: "product",
    label: "Produktové foto",
    prompt:
      "Profesionální produktová fotografie: [popis produktu], čisté bílé pozadí, studio osvětlení, ostrý detail, top-down nebo 3/4 úhel.",
  },
  {
    id: "logo",
    label: "Logo",
    prompt:
      "Minimalistické logo pro [název značky / odvětví], moderní geometrický styl, vektorový charakter, jednoduchá paleta, dobře čitelné v malé velikosti.",
  },
  {
    id: "ad",
    label: "Reklama",
    prompt:
      "Reklamní vizuál pro sociální sítě: [produkt/téma], dynamická kompozice, prostor pro headline vlevo nahoře, atraktivní paleta, formát 1:1.",
  },
  {
    id: "scene",
    label: "Scéna / lifestyle",
    prompt:
      "Lifestyle fotografie: [scéna], přirozené světlo, autentický moment, hloubka ostrosti, decentní barevný grading.",
  },
];

type ImageModel = "flux" | "imagen" | "ideogram" | "gpt-image";
type AspectRatio = "1:1" | "16:9" | "9:16" | "4:3";
type ImageCount = "1" | "4";

const ImageStudio = () => {
  const [model, setModel] = useState<ImageModel>("flux");
  const [aspect, setAspect] = useState<AspectRatio>("1:1");
  const [count, setCount] = useState<ImageCount>("1");

  return (
    <StudioWorkspace
      modality="image"
      title="Tvorba obrázků"
      subtitle="Profesionální vizuály z textu - FLUX, Imagen, Ideogram, GPT Image"
      placeholder="Popište obrázek. Např. 'Produktové foto kávy v keramickém hrnku, minimalistická bílá kuchyně, ranní světlo...'"
      presets={presets}
      defaultModel={modelLabels[model]}
      buildInputData={() => ({ model, aspect, count: Number(count) })}
      showMemoryToggle={false}
      defaultUseBrand={false}
      brandTooltip="Aplikuje pouze váš vizuální styl značky (paleta, atmosféra) - jen pokud máte ve značce vyplněnou vizuální identitu"
      optionsArea={
        <div className="space-y-5">
          <OptionGroup
            label="Model"
            value={model}
            onChange={(v) => setModel(v as ImageModel)}
            options={[
              { value: "flux", label: "FLUX 1.1 Pro", hint: "Vysoká kvalita, fotorealismus" },
              { value: "imagen", label: "Imagen 4", hint: "Google Imagen, kreativní vizuály" },
              { value: "ideogram", label: "Ideogram", hint: "Skvělé pro typografii a loga" },
              { value: "gpt-image", label: "GPT Image", hint: "OpenAI image generation" },
            ]}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <OptionGroup
              label="Poměr stran"
              value={aspect}
              onChange={(v) => setAspect(v as AspectRatio)}
              options={[
                { value: "1:1", label: "1:1" },
                { value: "16:9", label: "16:9" },
                { value: "9:16", label: "9:16" },
                { value: "4:3", label: "4:3" },
              ]}
            />
            <OptionGroup
              label="Počet variant"
              value={count}
              onChange={(v) => setCount(v as ImageCount)}
              options={[
                { value: "1", label: "1 obrázek" },
                { value: "4", label: "4 varianty" },
              ]}
            />
          </div>
        </div>
      }
    />
  );
};

const modelLabels: Record<ImageModel, string> = {
  flux: "FLUX 1.1 Pro",
  imagen: "Imagen 4",
  ideogram: "Ideogram",
  "gpt-image": "GPT Image",
};

export default ImageStudio;
