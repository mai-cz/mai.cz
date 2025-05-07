
export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: "Tutorial" | "Blog";
  imageUrl: string;
  readTime: number;
  date: string;
}

export const articles: Article[] = [
  {
    id: "1",
    title: "Getting Started with AI Agents",
    excerpt: "Learn how to effectively use AI agents to boost your productivity and streamline your workflow.",
    category: "Tutorial",
    imageUrl: "/placeholder.svg",
    readTime: 5,
    date: "May 1, 2025"
  },
  {
    id: "2",
    title: "Top 10 AI Agents for Content Creation",
    excerpt: "Discover the best AI agents that can help you create engaging content for your audience.",
    category: "Blog",
    imageUrl: "/placeholder.svg",
    readTime: 8,
    date: "May 3, 2025"
  },
  {
    id: "3",
    title: "Advanced Prompt Engineering Techniques",
    excerpt: "Master the art of crafting effective prompts to get the best results from your AI agents.",
    category: "Tutorial",
    imageUrl: "/placeholder.svg",
    readTime: 12,
    date: "May 5, 2025"
  },
  {
    id: "4",
    title: "The Future of AI Agents in Business",
    excerpt: "How AI agents are transforming businesses and what you need to know to stay ahead.",
    category: "Blog",
    imageUrl: "/placeholder.svg",
    readTime: 10,
    date: "May 7, 2025"
  }
];
