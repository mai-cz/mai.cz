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
    id: "1",
    name: "Marketingový agent",
    description: "Generuje reklamní texty, příspěvky na sociální sítě, články z produktů",
    category: "Marketing",
    roi: 4.8,
    timeSavingsPerMonth: 32,
    moneySavingsPerMonth: 15000,
    imageUrl: "/img/agent-marketing-alt.png",
    color: "primary",
    rating: 4.8,
    usageCount: 15420
  },
  {
    id: "2",
    name: "SEO agent",
    description: "Tvoří optimalizované popisky, meta tagy, blog posty pro produkty a kategorie",
    category: "Marketing",
    roi: 4.5,
    timeSavingsPerMonth: 24,
    moneySavingsPerMonth: 12500,
    imageUrl: "/img/agent-seo-alt.png",
    color: "primary",
    rating: 4.6,
    usageCount: 12300
  },
  {
    id: "3",
    name: "Sales agent (outbound)",
    description: "Najde leady, vytáhne data, napíše personalizovaný cold e-mail",
    category: "E-commerce",
    roi: 4.2,
    timeSavingsPerMonth: 40,
    moneySavingsPerMonth: 50000,
    imageUrl: "/img/agent-sales.png",
    color: "secondary",
    rating: 4.5,
    usageCount: 18700
  },
  {
    id: "4",
    name: "Support agent (mail/chat/voice)",
    description: "Odpovídá na nejčastější dotazy, stížnosti, stavy objednávek, informace",
    category: "Podpora",
    roi: 3.9,
    timeSavingsPerMonth: 80,
    moneySavingsPerMonth: 60000,
    imageUrl: "/img/agent-support.png",
    color: "secondary",
    rating: 4.3,
    usageCount: 9850
  },
  {
    id: "5",
    name: "Product content agent",
    description: "Vytváří unikátní popisky produktů, výhody, varianty, porovnání",
    category: "Marketing",
    roi: 3.7,
    timeSavingsPerMonth: 25,
    moneySavingsPerMonth: 12000,
    imageUrl: "/img/agent-content.png",
    color: "secondary",
    rating: 4.4,
    usageCount: 11200
  },
  {
    id: "6",
    name: "Competitor intelligence agent",
    description: "Sleduje konkurenci, ceny, nové produkty, slevy, pohyby",
    category: "Analytika",
    roi: 3.5,
    timeSavingsPerMonth: 20,
    moneySavingsPerMonth: 10000,
    imageUrl: "/img/agent-competitor.png",
    color: "neutral",
    rating: 4.2,
    usageCount: 14600
  },
  {
    id: "7",
    name: "Trend & news agent",
    description: "Skenuje novinky v AI, marketingu, e-com, a shrnuje je",
    category: "Analytika",
    roi: 3.2,
    timeSavingsPerMonth: 16,
    moneySavingsPerMonth: 8000,
    imageUrl: "/img/agent-news.png",
    color: "neutral",
    rating: 4.1,
    usageCount: 8950
  },
  {
    id: "8",
    name: "Account manager agent",
    description: "Udržuje přehled o klientech, follow-upech, připomínkách",
    category: "Podpora",
    roi: 3.0,
    timeSavingsPerMonth: 24,
    moneySavingsPerMonth: 20000,
    imageUrl: "/img/agent-account.png",
    color: "neutral",
    rating: 4.3,
    usageCount: 10500
  },
  {
    id: "9",
    name: "Product idea validator",
    description: "Validuje poptávku na základě trendů, search volume, konkurence",
    category: "E-commerce",
    roi: 2.7,
    timeSavingsPerMonth: 15,
    moneySavingsPerMonth: 8000,
    imageUrl: "/img/agent-idea.png",
    color: "neutral",
    rating: 4.0,
    usageCount: 7820
  },
  {
    id: "10",
    name: "Terapeutický agent (Klidomat)",
    description: "Poskytuje empatický rozhovor (text/voice) v náročné situaci",
    category: "Podpora",
    roi: 2.5,
    timeSavingsPerMonth: 10,
    moneySavingsPerMonth: 0,
    imageUrl: "/img/agent-therapy.png",
    color: "neutral",
    rating: 4.7,
    usageCount: 6450
  },
  {
    id: "11",
    name: "Pohádkový agent (Pohadka.app)",
    description: "Generuje personalizované pohádky (text + obrázek + audio)",
    category: "Marketing",
    roi: 3.1,
    timeSavingsPerMonth: 8,
    moneySavingsPerMonth: 5000,
    imageUrl: "/img/agent-fairy.png",
    color: "primary",
    rating: 4.9,
    usageCount: 9800
  },
  {
    id: "12",
    name: "AI chatbot z vlastních dat",
    description: "Vytvoří AI chatbota z tvých dokumentů, PDF, webu nebo dat",
    category: "Podpora",
    roi: 3.8,
    timeSavingsPerMonth: 30,
    moneySavingsPerMonth: 25000,
    imageUrl: "/img/agent-chatbot.png",
    color: "secondary",
    rating: 4.5,
    usageCount: 8200
  }
];

export const categories = Array.from(new Set(agents.map(agent => agent.category)));
