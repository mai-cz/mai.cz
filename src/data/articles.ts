
export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: "Návod" | "Blog";
  imageUrl: string;
  readTime: number;
  date: string;
}

export const articles: Article[] = [
  {
    id: "1",
    title: "Začínáme s AI agenty",
    excerpt: "Naučte se efektivně využívat AI agenty k zvýšení produktivity a zefektivnění pracovního postupu.",
    category: "Návod",
    imageUrl: "/placeholder.svg",
    readTime: 5,
    date: "1. května 2025"
  },
  {
    id: "2",
    title: "Top 10 AI agentů pro tvorbu obsahu",
    excerpt: "Objevte nejlepší AI agenty, kteří vám pomohou vytvořit poutavý obsah pro vaše publikum.",
    category: "Blog",
    imageUrl: "/placeholder.svg",
    readTime: 8,
    date: "3. května 2025"
  },
  {
    id: "3",
    title: "Pokročilé techniky tvorby promptů",
    excerpt: "Ovládněte umění vytváření efektivních promptů pro získání nejlepších výsledků od vašich AI agentů.",
    category: "Návod",
    imageUrl: "/placeholder.svg",
    readTime: 12,
    date: "5. května 2025"
  },
  {
    id: "4",
    title: "Budoucnost AI agentů v podnikání",
    excerpt: "Jak AI agenti transformují firmy a co potřebujete vědět, abyste zůstali napřed.",
    category: "Blog",
    imageUrl: "/placeholder.svg",
    readTime: 10,
    date: "7. května 2025"
  }
];
