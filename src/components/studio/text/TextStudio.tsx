import { useState } from "react";
import StudioWorkspace from "../shared/StudioWorkspace";
import OptionGroup from "../shared/OptionGroup";
import type { StudioPreset } from "@/types/studio";

const presets: StudioPreset[] = [
  {
    id: "linkedin",
    label: "LinkedIn příspěvek",
    prompt:
      "Napiš LinkedIn příspěvek o ... (téma). Cílem je vzbudit zájem a zahájit diskuzi. Tonality: profesionální, přátelská, inspirující.",
  },
  {
    id: "email",
    label: "E-mail klientovi",
    prompt:
      "Napiš e-mail klientovi: oznam ... Buď přímý, vstřícný a uveď jasný call-to-action.",
  },
  {
    id: "ad",
    label: "Krátká reklama",
    prompt:
      "Vytvoř krátký reklamní text pro ... (produkt/službu). Maximálně 60 slov, hook v prvních 8 slovech, výzva k akci na konci.",
  },
  {
    id: "summary",
    label: "Shrnutí",
    prompt:
      "Shrň následující text do přehledných odrážek - klíčové myšlenky, fakta a další kroky:\n\n[vlož text sem]",
  },
];

type TextLength = "short" | "medium" | "long";
type TextTone = "professional" | "friendly" | "playful";

const TextStudio = () => {
  const [length, setLength] = useState<TextLength>("medium");
  const [tone, setTone] = useState<TextTone>("professional");

  return (
    <StudioWorkspace
      modality="text"
      title="Tvorba textů"
      subtitle="Příspěvky, e-maily, reklamy - automaticky vaším tónem"
      placeholder="Popište, co chcete napsat. Např. 'LinkedIn příspěvek o našem novém produktu pro zubaře...'"
      presets={presets}
      defaultModel="GPT-4o"
      buildInputData={() => ({ length, tone })}
      optionsArea={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <OptionGroup
            label="Délka"
            value={length}
            onChange={(v) => setLength(v as TextLength)}
            options={[
              { value: "short", label: "Krátký" },
              { value: "medium", label: "Střední" },
              { value: "long", label: "Dlouhý" },
            ]}
          />
          <OptionGroup
            label="Tón"
            value={tone}
            onChange={(v) => setTone(v as TextTone)}
            options={[
              { value: "professional", label: "Profesionální" },
              { value: "friendly", label: "Přátelský" },
              { value: "playful", label: "Hravý" },
            ]}
          />
        </div>
      }
    />
  );
};

export default TextStudio;
