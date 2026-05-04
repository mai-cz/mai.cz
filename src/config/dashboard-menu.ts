import {
  Home,
  History,
  Bot,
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
        path: "/dashboard",
        color: "text-slate-700 dark:text-slate-300"
      },
      {
        id: "history",
        label: "Historie",
        icon: History,
        description: "Vaše rozpracované aktivity",
        path: "/dashboard/historie",
        color: "text-slate-600 dark:text-slate-400"
      }
    ]
  },
  {
    title: "Tvorba",
    items: [
      {
        id: "create-agent",
        label: "AI Agenti",
        icon: Bot,
        description: "Vytvoř vlastního AI agenta",
        path: "/dashboard/vytvorit-agenta",
        color: "text-indigo-600 dark:text-indigo-400"
      },
      {
        id: "studio",
        label: "AI Studio",
        icon: Wand2,
        description: "Tvorba textů, obrázků a videí",
        path: "/dashboard/studio",
        color: "text-teal-600 dark:text-teal-400"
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
        path: "/dashboard/moje-data",
        color: "text-amber-700 dark:text-amber-400"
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
        path: "/dashboard/predplatne",
        color: "text-sky-600 dark:text-sky-400"
      },
      {
        id: "guides",
        label: "Návody",
        icon: BookOpen,
        description: "Postupy a tutoriály",
        path: "/dashboard/navody",
        color: "text-slate-600 dark:text-slate-400"
      },
      {
        id: "community",
        label: "Komunita",
        icon: Users,
        description: "Připoj se k AI komunitě",
        path: "/dashboard/komunita",
        color: "text-rose-600 dark:text-rose-400"
      }
    ]
  }
]; 