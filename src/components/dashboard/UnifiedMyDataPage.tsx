import React, { useState } from "react";
import { BarChart2, Megaphone, Plug2, CheckCircle2, ArrowRight, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { ShopifyConnectionContent } from "./ShopifyConnectionTab";
import { useShopifyConnection } from "@/hooks/useShopifyConnection";
import {
  ShopifyLogo,
  ShoptetLogo,
  WooCommerceLogo,
  GoogleAnalyticsLogo,
  GoogleDriveLogo,
  HubSpotLogo,
  MetaLogo,
  InstagramLogo,
  YoutubeLogo,
  GoogleAdsLogo,
  MailchimpLogo,
  WordPressLogo,
} from "./PlatformLogos";

// ─── Platform definitions ──────────────────────────────────────────────────

type PlatformStatus = "available" | "coming_soon";
type PlatformCategory = "input" | "output";

interface Platform {
  id: string;
  name: string;
  description: string;
  category: PlatformCategory;
  status: PlatformStatus;
  logo: React.ReactNode;
  logoBg: string;
}

const INPUT_PLATFORMS: Platform[] = [
  {
    id: "shopify",
    name: "Shopify",
    description: "Produkty, zákazníci, objednávky a analytika",
    category: "input",
    status: "available",
    logo: <ShopifyLogo size={22} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#96bf48]/30",
  },
  {
    id: "shoptet",
    name: "Shoptet",
    description: "Český e-shop — produkty, objednávky, zákazníci",
    category: "input",
    status: "coming_soon",
    logo: <ShoptetLogo size={36} />,
    logoBg: "",
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    description: "WordPress e-shop — produkty a objednávky",
    category: "input",
    status: "coming_soon",
    logo: <WooCommerceLogo size={22} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#96588a]/20",
  },
  {
    id: "google_analytics",
    name: "Google Analytics",
    description: "Traffic, konverze, chování uživatelů",
    category: "input",
    status: "coming_soon",
    logo: <GoogleAnalyticsLogo size={22} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#e37400]/20",
  },
  {
    id: "google_drive",
    name: "Google Drive",
    description: "Dokumenty a tabulky jako kontext pro agenty",
    category: "input",
    status: "coming_soon",
    logo: <GoogleDriveLogo size={22} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#4285f4]/20",
  },
  {
    id: "hubspot",
    name: "HubSpot CRM",
    description: "Kontakty, dealy a pipeline pro Sales agenta",
    category: "input",
    status: "coming_soon",
    logo: <HubSpotLogo size={22} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#ff7a59]/20",
  },
];

const OUTPUT_PLATFORMS: Platform[] = [
  {
    id: "meta",
    name: "Meta (FB & Instagram)",
    description: "Posty, stories a reklamy na Facebook a Instagram",
    category: "output",
    status: "coming_soon",
    logo: <MetaLogo size={22} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#0467df]/20",
  },
  {
    id: "instagram",
    name: "Instagram",
    description: "Příspěvky, reels a stories přímo z agenta",
    category: "output",
    status: "coming_soon",
    logo: <InstagramLogo size={22} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#ff0069]/20",
  },
  {
    id: "youtube",
    name: "YouTube",
    description: "Nahrávání videí a optimalizace popisků",
    category: "output",
    status: "coming_soon",
    logo: <YoutubeLogo size={22} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#ff0000]/20",
  },
  {
    id: "google_ads",
    name: "Google Ads",
    description: "Reklamní texty a kampaně generované AI",
    category: "output",
    status: "coming_soon",
    logo: <GoogleAdsLogo size={22} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#4285f4]/20",
  },
  {
    id: "mailchimp",
    name: "Mailchimp",
    description: "Email kampaně a newslettery",
    category: "output",
    status: "coming_soon",
    logo: <MailchimpLogo size={22} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#ffe01b]/30",
  },
  {
    id: "wordpress",
    name: "WordPress",
    description: "Blogové články a landing pages",
    category: "output",
    status: "coming_soon",
    logo: <WordPressLogo size={22} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#21759b]/20",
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
          : "bg-muted/20 border-border/30 cursor-default"
        }
        ${isConnected ? "border-emerald-200 dark:border-emerald-800 bg-emerald-50/30 dark:bg-emerald-950/10" : ""}
      `}
    >
      {isConnected && (
        <div className="absolute top-3 right-3">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
        </div>
      )}

      {/* Logo */}
      <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl mb-4 overflow-hidden
        ${platform.logoBg || "bg-transparent"}`}
      >
        {platform.logo}
      </div>

      {/* Text */}
      <p className={`font-semibold text-sm mb-1 ${!isAvailable ? "text-muted-foreground" : ""}`}>
        {platform.name}
      </p>
      <p className="text-xs text-muted-foreground leading-relaxed mb-4">
        {platform.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        {isConnected ? (
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
            {productsCount != null ? `${productsCount} produktů` : "Připojeno"}
          </span>
        ) : platform.status === "coming_soon" ? (
          <Badge variant="outline" className="text-[10px] py-0 px-1.5 text-muted-foreground/50 border-border/30">
            Brzy dostupné
          </Badge>
        ) : (
          <span className="text-xs text-muted-foreground">Nepřipojeno</span>
        )}

        {isAvailable && !isConnected && (
          <span className="text-xs text-primary font-medium flex items-center gap-1 group-hover:gap-1.5 transition-all">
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
    <div className="min-h-screen">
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
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center overflow-hidden
                  ${platform.logoBg || "bg-muted"}`}
                >
                  {React.cloneElement(platform.logo as React.ReactElement, { size: 36 })}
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
