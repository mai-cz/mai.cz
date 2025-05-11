
export interface Agent {
  id: string;
  name: string;
  description: string;
  category: string;
  roi: number; // Return on investment metric
  timeSavingsPerMonth: number; // Hours saved per month
  moneySavingsPerMonth: number; // Money saved per month in CZK
  imageUrl: string;
  color: "primary" | "secondary" | "neutral";
  rating?: number; // Optional rating property
  usageCount?: number; // Optional usage count property
}

export const agents: Agent[] = [
  {
    id: "3",
    name: "SEO optimalizátor",
    description: "Analyzuje a vylepšuje SEO vaší e-commerce stránky pro lepší viditelnost ve vyhledávačích",
    category: "Marketing",
    roi: 4.8,
    timeSavingsPerMonth: 28,
    moneySavingsPerMonth: 12500,
    imageUrl: "/placeholder.svg",
    color: "primary",
    rating: 4.8,
    usageCount: 15420
  },
  {
    id: "7",
    name: "Správce sociálních sítí",
    description: "Generuje poutavý obsah pro sociální sítě k propagaci vašeho e-shopu a produktů",
    category: "Marketing",
    roi: 4.2,
    timeSavingsPerMonth: 24,
    moneySavingsPerMonth: 10800,
    imageUrl: "/placeholder.svg",
    color: "primary",
    rating: 4.6,
    usageCount: 12300
  },
  {
    id: "1",
    name: "Prodejní asistent",
    description: "Pomáhá vytvářet přesvědčivé produktové popisy a prodejní texty pro váš e-shop",
    category: "E-commerce",
    roi: 3.9,
    timeSavingsPerMonth: 22,
    moneySavingsPerMonth: 9500,
    imageUrl: "/placeholder.svg",
    color: "secondary",
    rating: 4.5,
    usageCount: 18700
  },
  {
    id: "6",
    name: "E-mailový marketér",
    description: "Vytváří efektivní e-mailové kampaně a automatizace pro zvýšení konverzí a retence zákazníků",
    category: "Marketing",
    roi: 3.7,
    timeSavingsPerMonth: 20,
    moneySavingsPerMonth: 9000,
    imageUrl: "/placeholder.svg",
    color: "secondary",
    rating: 4.3,
    usageCount: 9850
  },
  {
    id: "2",
    name: "Správce obsahu",
    description: "Generuje a optimalizuje produktový obsah, popisky a metadata pro váš e-shop",
    category: "Marketing",
    roi: 3.5,
    timeSavingsPerMonth: 18,
    moneySavingsPerMonth: 8200,
    imageUrl: "/placeholder.svg",
    color: "secondary",
    rating: 4.4,
    usageCount: 11200
  },
  {
    id: "4",
    name: "Zákaznický servis",
    description: "Automatizuje odpovědi na časté dotazy zákazníků a pomáhá řešit problémy s objednávkami",
    category: "Podpora",
    roi: 3.2,
    timeSavingsPerMonth: 25,
    moneySavingsPerMonth: 7500,
    imageUrl: "/placeholder.svg",
    color: "neutral",
    rating: 4.2,
    usageCount: 14600
  },
  {
    id: "8",
    name: "Analytik prodeje",
    description: "Analyzuje prodejní data a identifikuje trendy pro optimalizaci strategie vašeho e-shopu",
    category: "Analytika",
    roi: 3.0,
    timeSavingsPerMonth: 16,
    moneySavingsPerMonth: 7200,
    imageUrl: "/placeholder.svg",
    color: "neutral",
    rating: 4.1,
    usageCount: 8950
  },
  {
    id: "10",
    name: "Copywriter",
    description: "Vytváří poutavé reklamní texty, slogany a popisy pro váš marketing a produkty",
    category: "Marketing",
    roi: 2.9,
    timeSavingsPerMonth: 15,
    moneySavingsPerMonth: 6800,
    imageUrl: "/placeholder.svg",
    color: "neutral",
    rating: 4.3,
    usageCount: 10500
  },
  {
    id: "5",
    name: "Finanční poradce",
    description: "Poskytuje analýzy, přehledy a doporučení pro zlepšení finančních výsledků vašeho podnikání",
    category: "Finance",
    roi: 2.7,
    timeSavingsPerMonth: 12,
    moneySavingsPerMonth: 6500,
    imageUrl: "/placeholder.svg",
    color: "neutral",
    rating: 4.0,
    usageCount: 7820
  },
  {
    id: "9",
    name: "Správce zásob",
    description: "Pomáhá s optimalizací skladových zásob, předpovídá poptávku a minimalizuje náklady",
    category: "Logistika",
    roi: 2.5,
    timeSavingsPerMonth: 10,
    moneySavingsPerMonth: 5500,
    imageUrl: "/placeholder.svg",
    color: "neutral",
    rating: 3.9,
    usageCount: 6450
  }
];

export const categories = Array.from(new Set(agents.map(agent => agent.category)));
