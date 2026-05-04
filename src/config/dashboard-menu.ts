import {
  Home,
  History,
  Plus,
  Wand2,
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
        label: "AI Agenti",
        icon: Plus,
        description: "Vytvoř vlastního AI agenta",
        path: "/dashboard/vytvorit-agenta"
      },
      {
        id: "studio",
        label: "AI Studio",
        icon: Wand2,
        description: "Tvorba textů, obrázků a videí",
        path: "/dashboard/studio"
      }
    ]
  },
  {
    title: "Správa dat",
    items: [
      {
        id: "my-data",
        label: "Moje Data",
        icon: Database,
        description: "Nahrát data a personalizovat AI",
        path: "/dashboard/moje-data"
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