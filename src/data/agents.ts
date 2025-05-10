
export interface Agent {
  id: string;
  name: string;
  description: string;
  category: string;
  rating: number;
  usageCount: number;
  imageUrl: string;
  color: "purple" | "blue" | "red" | "orange";
}

export const agents: Agent[] = [
  {
    id: "1",
    name: "Programátor",
    description: "Pokročilý asistent kódování, který pomáhá s programováním, debugováním a optimalizací kódu",
    category: "Vývoj",
    rating: 4.8,
    usageCount: 12543,
    imageUrl: "/placeholder.svg",
    color: "blue"
  },
  {
    id: "2",
    name: "Tvůrce obsahu",
    description: "AI agent, který vytváří poutavé blogové příspěvky, články a obsah pro sociální média",
    category: "Psaní",
    rating: 4.6,
    usageCount: 9875,
    imageUrl: "/placeholder.svg",
    color: "purple"
  },
  {
    id: "3",
    name: "Datový analytik",
    description: "Pomáhá analyzovat komplexní datové sady a generuje přehledné vizualizace a reporty",
    category: "Analytika",
    rating: 4.7,
    usageCount: 7654,
    imageUrl: "/placeholder.svg",
    color: "red"
  },
  {
    id: "4",
    name: "Designér",
    description: "Vytváří krásné návrhy, UI elementy a vizuální materiály pro vaše projekty",
    category: "Design",
    rating: 4.5,
    usageCount: 8521,
    imageUrl: "/placeholder.svg",
    color: "orange"
  },
  {
    id: "5",
    name: "E-mailový expert",
    description: "Vytváří přesvědčivé a efektivní e-mailové kampaně s vysokou mírou konverze",
    category: "Marketing",
    rating: 4.4,
    usageCount: 6789,
    imageUrl: "/placeholder.svg",
    color: "blue"
  },
  {
    id: "6",
    name: "Studijní pomocník",
    description: "Váš osobní tutor pro učení nových předmětů a přípravu na zkoušky",
    category: "Vzdělávání",
    rating: 4.9,
    usageCount: 10234,
    imageUrl: "/placeholder.svg",
    color: "purple"
  },
  {
    id: "7",
    name: "Zapisovatel schůzek",
    description: "Pořizuje podrobné poznámky ze schůzek a vytváří akční souhrny",
    category: "Produktivita",
    rating: 4.6,
    usageCount: 5432,
    imageUrl: "/placeholder.svg",
    color: "red"
  },
  {
    id: "8",
    name: "Výzkumný asistent",
    description: "Pomáhá s akademickým a obchodním výzkumem, hledáním relevantních zdrojů a shrnutím zjištění",
    category: "Výzkum",
    rating: 4.7,
    usageCount: 7890,
    imageUrl: "/placeholder.svg",
    color: "orange"
  }
];

export const categories = Array.from(new Set(agents.map(agent => agent.category)));
