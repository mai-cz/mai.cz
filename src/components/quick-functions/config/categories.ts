import { 
  Brain, 
  MessageSquare, 
  Users, 
  Building, 
  FileText 
} from "lucide-react";
import React from "react";
import { CategoryConfig } from "../types";

export const categories: CategoryConfig[] = [
  { 
    id: 'all', 
    name: 'Vše',
    description: 'Všechny dostupné funkce'
  },
  { 
    id: 'ai-tools', 
    name: 'AI Nástroje',
    icon: React.createElement(Brain, { className: "h-4 w-4" }),
    description: 'Pokročilé AI nástroje pro analýzu a generování'
  },
  { 
    id: 'communication', 
    name: 'Komunikace',
    icon: React.createElement(MessageSquare, { className: "h-4 w-4" }),
    description: 'Nástroje pro efektivní komunikaci'
  },
  { 
    id: 'social', 
    name: 'Sociální sítě',
    icon: React.createElement(Users, { className: "h-4 w-4" }),
    description: 'Obsah pro sociální platformy'
  },
  { 
    id: 'business', 
    name: 'Business',
    icon: React.createElement(Building, { className: "h-4 w-4" }),
    description: 'Obchodní a prodejní nástroje'
  },
  { 
    id: 'content', 
    name: 'Content',
    icon: React.createElement(FileText, { className: "h-4 w-4" }),
    description: 'Tvorba a úprava obsahu'
  }
]; 