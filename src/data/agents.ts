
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
    name: "CodeAssistant",
    description: "Advanced coding assistant that helps with programming tasks, debugging, and code optimization",
    category: "Development",
    rating: 4.8,
    usageCount: 12543,
    imageUrl: "/placeholder.svg",
    color: "blue"
  },
  {
    id: "2",
    name: "ContentWriter",
    description: "AI agent that creates engaging blog posts, articles, and social media content",
    category: "Writing",
    rating: 4.6,
    usageCount: 9875,
    imageUrl: "/placeholder.svg",
    color: "purple"
  },
  {
    id: "3",
    name: "DataAnalyst",
    description: "Helps analyze complex datasets and generates insightful visualizations and reports",
    category: "Analytics",
    rating: 4.7,
    usageCount: 7654,
    imageUrl: "/placeholder.svg",
    color: "red"
  },
  {
    id: "4",
    name: "DesignCreator",
    description: "Creates beautiful design mockups, UI elements, and visual assets for your projects",
    category: "Design",
    rating: 4.5,
    usageCount: 8521,
    imageUrl: "/placeholder.svg",
    color: "orange"
  },
  {
    id: "5",
    name: "EmailCrafter",
    description: "Crafts persuasive and effective email campaigns with high conversion rates",
    category: "Marketing",
    rating: 4.4,
    usageCount: 6789,
    imageUrl: "/placeholder.svg",
    color: "blue"
  },
  {
    id: "6",
    name: "StudyBuddy",
    description: "Your personal tutor for learning new subjects and preparing for exams",
    category: "Education",
    rating: 4.9,
    usageCount: 10234,
    imageUrl: "/placeholder.svg",
    color: "purple"
  },
  {
    id: "7",
    name: "MeetingScribe",
    description: "Takes detailed notes during meetings and creates actionable summaries",
    category: "Productivity",
    rating: 4.6,
    usageCount: 5432,
    imageUrl: "/placeholder.svg",
    color: "red"
  },
  {
    id: "8",
    name: "ResearchAssistant",
    description: "Helps with academic and business research, finding relevant sources and summarizing findings",
    category: "Research",
    rating: 4.7,
    usageCount: 7890,
    imageUrl: "/placeholder.svg",
    color: "orange"
  }
];

export const categories = Array.from(new Set(agents.map(agent => agent.category)));
