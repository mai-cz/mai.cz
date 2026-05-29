import React, { useState } from "react";
import {
  ShoppingBag,
  BarChart2,
  FileText,
  Mail,
  Youtube,
  Megaphone,
  Globe,
  Store,
  Instagram,
  Facebook,
  HardDrive,
  Plug2,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { ShopifyConnectionContent } from "./ShopifyConnectionTab";
import { useShopifyConnection } from "@/hooks/useShopifyConnection";

// ─── Platform definitions ──────────────────────────────────────────────────

type PlatformStatus = "available" | "coming_soon";
type PlatformCategory = "input" | "output";

interface Platform {
  id: string;
  name: string;
  description: string;
  category: PlatformCategory;
  status: PlatformStatus;
  icon: React.ReactNode;
  iconBg: string;
  tags?: string[];
}

const INPUT_PLATFORMS: Platform[] = [
  {
    id: "shopify",
    name: "Shopify",
    description: "Produkty, zákazníci, objednávky a analytika",
    category: "input",
    status: "available",
    icon: <ShoppingBag className="w-5 h-5" />,
    iconBg: "bg-[#96bf48]/15 text-[#5a8a00]",
    tags: ["e-shop", "produkty"],
  },
  {
    id: "shoptet",
    name: "Shoptet",
    description: "Český e-shop — produkty, objednávky, zákazníci",
    category: "input",
    status: "coming_soon",
    icon: <Store className="w-5 h-5" />,
    iconBg: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    tags: ["e-shop"],
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    description: "WordPress e-shop — produkty a objednávky",
    category: "input",
    status: "coming_soon",
    icon: <Globe className="w-5 h-5" />,
    iconBg: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
    tags: ["e-shop"],
  },
  {
    id: "google_analytics",
    name: "Google Analytics",
    description: "Traffic, konverze, chování uživatelů",
    category: "input",
    status: "coming_soon",
    icon: <BarChart2 className="w-5 h-5" />,
    iconBg: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
    tags: ["analytika"],
  },
  {
    id: "google_drive",
    name: "Google Drive",
    description: "Dokumenty a tabulky jako kontext pro agenty",
    category: "input",
    status: "coming_soon",
    icon: <HardDrive className="w-5 h-5" />,
    iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    tags: ["dokumenty"],
  },
  {
    id: "hubspot",
    name: "HubSpot CRM",
    description: "Kontakty, dealy a pipeline pro Sales agenta",
    category: "input",
    status: "coming_soon",
    icon: <FileText className="w-5 h-5" />,
    iconBg: "bg-orange-100 text-orange-500 dark:bg-orange-900/30 dark:text-orange-400",
    tags: ["CRM"],
  },
];

const OUTPUT_PLATFORMS: Platform[] = [
  {
    id: "meta",
    name: "Meta (FB & Instagram)",
    description: "Posty, stories a reklamy na Facebook a Instagram",
    category: "output",
    status: "coming_soon",
    icon: <Facebook className="w-5 h-5" />,
    iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    tags: ["sociální sítě", "reklama"],
  },
  {
    id: "instagram",
    name: "Instagram",
    description: "Příspěvky, reels a stories přímo z agenta",
    category: "output",
    status: "coming_soon",
    icon: <Instagram className="w-5 h-5" />,
    iconBg: "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
    tags: ["sociální sítě"],
  },
  {
    id: "youtube",
    name: "YouTube",
    description: "Nahrávání videí a optimalizace popisků",
    category: "output",
    status: "coming_soon",
    icon: <Youtube className="w-5 h-5" />,
    iconBg: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
    tags: ["video"],
  },
  {
    id: "google_ads",
    name: "Google Ads",
    description: "Reklamní texty a kampaně generované AI",
    category: "output",
    status: "coming_soon",
    icon: <Megaphone className="w-5 h-5" />,
    iconBg: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
    tags: ["reklama"],
  },
  {
    id: "mailchimp",
    name: "Mailchimp",
    description: "Email kampaně a newslettery",
    category: "output",
    status: "coming_soon",
    icon: <Mail className="w-5 h-5" />,
    iconBg: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
    tags: ["email"],
  },
  {
    id: "wordpress",
    name: "WordPress",
    description: "Blogové články a landing pages",
    category: "output",
    status: "coming_soon",
    icon: <Globe className="w-5 h-5" />,
    iconBg: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
    tags: ["obsah"],
  },
];

// ─── Platform Card ─────────────────────────────────────────────────────────

interface PlatformCardProps {
  platform: Platform;
  isConnected?: boolean;
  productsCount?: number;
  onClick: () => void;
}

const PlatformCard = ({ platform, isConnected, productsCount, onClick }: PlatformCardProps) => {
  const isAvailable = platform.status === "available";

  return (
    <button
      onClick={isAvailable ? onClick : undefined}
      disabled={!isAvailable}
      className={`
        group relative w-full text-left rounded-2xl border p-5 transition-all duration-200
        ${isAvailable
          ? "bg-card border-border/60 hover:border-border hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
          : "bg-muted/30 border-border/30 cursor-default opacity-60"
        }
        ${isConnected ? "border-emerald-200 dark:border-emerald-800 bg-emerald-50/30 dark:bg-emerald-950/10" : ""}
      `}
    >
      {/* Connected indicator */}
      {isConnected && (
        <div className="absolute top-3 right-3">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
        </div>
      )}

      {/* Icon */}
      <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl mb-4 ${platform.iconBg}`}>
        {platform.icon}
      </div>

      {/* Name + description */}
      <p className="font-semibold text-sm mb-1">{platform.name}</p>
      <p className="text-xs text-muted-foreground leading-relaxed mb-3">{platform.description}</p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        {isConnected ? (
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
            {productsCount != null ? `${productsCount} produktů` : "Připojeno"}
          </span>
        ) : platform.status === "coming_soon" ? (
          <span className="text-xs text-muted-foreground/60">Brzy dostupné</span>
        ) : (
          <span className="text-xs text-muted-foreground">Nepřipojeno</span>
        )}

        {isAvailable && !isConnected && (
          <span className="text-xs text-primary font-medium group-hover:gap-1.5 flex items-center gap-1 transition-all">
            Připojit <ArrowRight className="w-3 h-3" />
          </span>
        )}
        {isAvailable && isConnected && (
          <span className="text-xs text-muted-foreground flex items-center gap-1 group-hover:text-foreground transition-colors">
            Detail <ChevronRight className="w-3 h-3" />
          </span>
        )}
      </div>
    </button>
  );
};

// ─── Section ───────────────────────────────────────────────────────────────

interface SectionProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  platforms: Platform[];
  onPlatformClick: (id: string) => void;
  connectedPlatforms: Record<string, { connected: boolean; count?: number }>;
}

const Section = ({ title, subtitle, icon, platforms, onPlatformClick, connectedPlatforms }: SectionProps) => (
  <div>
    <div className="flex items-center gap-3 mb-5">
      <div className="w-8 h-8 rounded-lg bg-foreground/5 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h2 className="text-base font-semibold">{title}</h2>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {platforms.map((platform) => (
        <PlatformCard
          key={platform.id}
          platform={platform}
          isConnected={connectedPlatforms[platform.id]?.connected}
          productsCount={connectedPlatforms[platform.id]?.count}
          onClick={() => onPlatformClick(platform.id)}
        />
      ))}
    </div>
  </div>
);

// ─── Main page ─────────────────────────────────────────────────────────────

const ConnectionsPage = () => {
  const [openSheet, setOpenSheet] = useState<string | null>(null);
  const { connection } = useShopifyConnection();

  const connectedPlatforms: Record<string, { connected: boolean; count?: number }> = {
    shopify: {
      connected: !!connection,
      count: connection?.products_count,
    },
  };

  const totalConnected = Object.values(connectedPlatforms).filter((p) => p.connected).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
                <Plug2 className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight">Napojení</h1>
            </div>
            <p className="text-sm text-muted-foreground max-w-lg">
              Propoj svůj business s AI agenty. Vstupuj s daty nebo publikuj výstupy přímo na platformy.
            </p>
          </div>
          {totalConnected > 0 && (
            <Badge variant="outline" className="gap-1.5 text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-400 self-start sm:self-auto">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {totalConnected} {totalConnected === 1 ? "napojení" : "napojení"} aktivní
            </Badge>
          )}
        </div>

        {/* Input section */}
        <Section
          title="Vstup dat"
          subtitle="Platformy, ze kterých AI agenti čerpají data a kontext"
          icon={<BarChart2 className="w-4 h-4 text-muted-foreground" />}
          platforms={INPUT_PLATFORMS}
          onPlatformClick={(id) => setOpenSheet(id)}
          connectedPlatforms={connectedPlatforms}
        />

        {/* Output section */}
        <Section
          title="Výstup obsahu"
          subtitle="Platformy, kam agenti publikují hotový obsah"
          icon={<Megaphone className="w-4 h-4 text-muted-foreground" />}
          platforms={OUTPUT_PLATFORMS}
          onPlatformClick={(id) => setOpenSheet(id)}
          connectedPlatforms={connectedPlatforms}
        />
      </div>

      {/* Shopify Sheet */}
      <Sheet open={openSheet === "shopify"} onOpenChange={(open) => !open && setOpenSheet(null)}>
        <SheetContent className="w-full sm:max-w-[480px] overflow-y-auto">
          <SheetHeader className="mb-6">
            <SheetTitle>Shopify</SheetTitle>
            <SheetDescription>
              Napoj svůj Shopify store pro přístup k produktům, zákazníkům a objednávkám.
            </SheetDescription>
          </SheetHeader>
          <ShopifyConnectionContent />
        </SheetContent>
      </Sheet>

      {/* Coming soon sheets */}
      {[...INPUT_PLATFORMS, ...OUTPUT_PLATFORMS]
        .filter((p) => p.status === "coming_soon")
        .map((platform) => (
          <Sheet
            key={platform.id}
            open={openSheet === platform.id}
            onOpenChange={(open) => !open && setOpenSheet(null)}
          >
            <SheetContent className="w-full sm:max-w-[420px]">
              <SheetHeader className="mb-8">
                <SheetTitle>{platform.name}</SheetTitle>
                <SheetDescription>{platform.description}</SheetDescription>
              </SheetHeader>
              <div className="flex flex-col items-center text-center py-8 gap-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${platform.iconBg}`}>
                  {React.cloneElement(platform.icon as React.ReactElement, { className: "w-8 h-8" })}
                </div>
                <div>
                  <p className="font-semibold mb-1">Brzy dostupné</p>
                  <p className="text-sm text-muted-foreground">
                    Integrace s {platform.name} je v přípravě. Dáme ti vědět, jakmile bude připravena.
                  </p>
                </div>
                <Badge variant="outline" className="text-muted-foreground">Coming soon</Badge>
              </div>
            </SheetContent>
          </Sheet>
        ))}
    </div>
  );
};

export default ConnectionsPage;
