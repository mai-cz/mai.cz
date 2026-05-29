import {
  Home,
  History,
  Bot,
  Wand2,
  Plug2,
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
    title: "Data",
    items: [
      {
        id: "my-data",
        label: "Napojení",
        icon: Plug2,
        description: "Připoj platformy a e-shopy",
        path: "/dashboard/moje-data",
        color: "text-violet-600 dark:text-violet-400"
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