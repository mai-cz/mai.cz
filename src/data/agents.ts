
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
    name: "Prodejní asistent",
    description: "Pomáhá vytvářet přesvědčivé produktové popisy a prodejní texty pro váš e-shop",
    category: "E-commerce",
    rating: 4.8,
    usageCount: 8743,
    imageUrl: "/placeholder.svg",
    color: "blue"
  },
  {
    id: "2",
    name: "Správce obsahu",
    description: "Generuje a optimalizuje produktový obsah, popisky a metadata pro váš e-shop",
    category: "Marketing",
    rating: 4.7,
    usageCount: 6521,
    imageUrl: "/placeholder.svg",
    color: "purple"
  },
  {
    id: "3",
    name: "SEO optimalizátor",
    description: "Analyzuje a vylepšuje SEO vaší e-commerce stránky pro lepší viditelnost ve vyhledávačích",
    category: "Marketing",
    rating: 4.9,
    usageCount: 9876,
    imageUrl: "/placeholder.svg",
    color: "red"
  },
  {
    id: "4",
    name: "Zákaznický servis",
    description: "Automatizuje odpovědi na časté dotazy zákazníků a pomáhá řešit problémy s objednávkami",
    category: "Podpora",
    rating: 4.6,
    usageCount: 7832,
    imageUrl: "/placeholder.svg",
    color: "orange"
  },
  {
    id: "5",
    name: "Finanční poradce",
    description: "Poskytuje analýzy, přehledy a doporučení pro zlepšení finančních výsledků vašeho podnikání",
    category: "Finance",
    rating: 4.5,
    usageCount: 5421,
    imageUrl: "/placeholder.svg",
    color: "blue"
  },
  {
    id: "6",
    name: "E-mailový marketér",
    description: "Vytváří efektivní e-mailové kampaně a automatizace pro zvýšení konverzí a retence zákazníků",
    category: "Marketing",
    rating: 4.8,
    usageCount: 8124,
    imageUrl: "/placeholder.svg",
    color: "purple"
  },
  {
    id: "7",
    name: "Správce sociálních sítí",
    description: "Generuje poutavý obsah pro sociální sítě k propagaci vašeho e-shopu a produktů",
    category: "Marketing",
    rating: 4.7,
    usageCount: 7563,
    imageUrl: "/placeholder.svg",
    color: "red"
  },
  {
    id: "8",
    name: "Analytik prodeje",
    description: "Analyzuje prodejní data a identifikuje trendy pro optimalizaci strategie vašeho e-shopu",
    category: "Analytika",
    rating: 4.9,
    usageCount: 6254,
    imageUrl: "/placeholder.svg",
    color: "orange"
  },
  {
    id: "9",
    name: "Správce zásob",
    description: "Pomáhá s optimalizací skladových zásob, předpovídá poptávku a minimalizuje náklady",
    category: "Logistika",
    rating: 4.6,
    usageCount: 4579,
    imageUrl: "/placeholder.svg",
    color: "blue"
  },
  {
    id: "10",
    name: "Copywriter",
    description: "Vytváří poutavé reklamní texty, slogany a popisy pro váš marketing a produkty",
    category: "Marketing",
    rating: 4.8,
    usageCount: 7238,
    imageUrl: "/placeholder.svg",
    color: "purple"
  }
];

export const categories = Array.from(new Set(agents.map(agent => agent.category)));
