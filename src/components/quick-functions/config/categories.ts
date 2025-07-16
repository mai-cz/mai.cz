import { 
  ShoppingCart,
  Package,
  TrendingUp,
  Home,
  Car,
  Briefcase,
  GraduationCap,
  Building2,
  Sparkles
} from "lucide-react";
import React from "react";
import { CategoryConfig } from "../types";

export const categories: CategoryConfig[] = [
  { 
    id: 'all', 
    name: '🎯 Vše',
    description: 'Všechny dostupné funkce'
  },
  { 
    id: 'eshopaři', 
    name: '🛒 Eshopaři',
    icon: React.createElement(ShoppingCart, { className: "h-4 w-4" }),
    description: 'Nástroje pro provozovatele e-shopů a online obchodů'
  },
  { 
    id: 'bazaristi', 
    name: '📦 Bazaristi',
    icon: React.createElement(Package, { className: "h-4 w-4" }),
    description: 'Funkce pro prodej na bazarech a tržištích'
  },
  { 
    id: 'markeťáci', 
    name: '📈 Markeťáci',
    icon: React.createElement(TrendingUp, { className: "h-4 w-4" }),
    description: 'Marketing a reklamní nástroje'
  },
  { 
    id: 'realiťáci', 
    name: '🏠 Realiťáci',
    icon: React.createElement(Home, { className: "h-4 w-4" }),
    description: 'Specializované nástroje pro realitní makléře'
  },
  { 
    id: 'auto-moto', 
    name: '🚗 Auto/Moto',
    icon: React.createElement(Car, { className: "h-4 w-4" }),
    description: 'Nástroje pro automotive sektor'
  },
  { 
    id: 'freelanceři', 
    name: '💼 Freelanceři',
    icon: React.createElement(Briefcase, { className: "h-4 w-4" }),
    description: 'Nástroje pro samostatně výdělečně činné'
  },
  { 
    id: 'studenti', 
    name: '🎓 Studenti',
    icon: React.createElement(GraduationCap, { className: "h-4 w-4" }),
    description: 'Studijní a akademické nástroje'
  },
  { 
    id: 'podnikatelé', 
    name: '🏢 Podnikatelé',
    icon: React.createElement(Building2, { className: "h-4 w-4" }),
    description: 'Obecné business nástroje pro podnikatele'
  },
  { 
    id: 'ai-tools', 
    name: '✨ AI & Kreativní nástroje',
    icon: React.createElement(Sparkles, { className: "h-4 w-4" }),
    description: 'AI nástroje, kreativní generátory a univerzální funkce'
  }
]; 