import {
  Home,
  History,
  Plus,
  Zap,
  Database,
  CreditCard,
  BookOpen,
  Users,
  Sparkles
} from "lucide-react";
import { MenuSection } from "@/types/dashboard";

export const menuSections: MenuSection[] = [
  {
    title: "Hlavní panel",
    items: [
      {
        id: "overview",
        label: "Přehled",
        icon: Home,
        description: "Celkový přehled aktivit",
        path: "/dashboard"
      },
      {
        id: "history",
        label: "Historie",
        icon: History,
        description: "Vaše rozpracované aktivity",
        path: "/dashboard/historie"
      }
    ]
  },
  {
    title: "Tvorba",
    items: [
      {
        id: "create-agent",
        label: "Vytvořit Agenta",
        icon: Plus,
        description: "Vytvoř vlastního AI agenta",
        path: "/dashboard/vytvorit-agenta"
      },
      {
        id: "quick-functions",
        label: "Rychlé funkce",
        icon: Zap,
        description: "AI šablony pro obsah",
        path: "/dashboard/rychle-funkce"
      }
    ]
  },
  {
    title: "Správa dat",
    items: [
      {
        id: "my-data",
        label: "Moje Paměť",
        icon: Database,
        description: "Správa souborů a dat",
        path: "/dashboard/moje-data"
      },
      {
        id: "brand-memory",
        label: "Moje Značka",
        icon: Sparkles,
        description: "Personalizace značky pro AI",
        path: "/dashboard/brand-memory"
      }
    ]
  },
  {
    title: "Účet",
    items: [
      {
        id: "subscription",
        label: "Předplatné",
        icon: CreditCard,
        description: "Správa předplatného",
        path: "/dashboard/predplatne"
      },
      {
        id: "guides",
        label: "Návody",
        icon: BookOpen,
        description: "Postupy a tutoriály",
        path: "/dashboard/navody"
      },
      {
        id: "community",
        label: "Komunita",
        icon: Users,
        description: "Připoj se k AI komunitě",
        path: "/dashboard/komunita"
      }
    ]
  }
]; 