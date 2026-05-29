import React, { useState } from "react";
import { Plug2, CheckCircle2, ArrowRight, ChevronRight, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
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

// ─── Types ─────────────────────────────────────────────────────────────────

type PlatformStatus = "available" | "coming_soon";

interface Platform {
  id: string;
  name: string;
  description: string;
  status: PlatformStatus;
  logo: React.ReactNode;
  logoBg: string;
}

// ─── Platform config ────────────────────────────────────────────────────────

const INPUT_PLATFORMS: Platform[] = [
  {
    id: "shopify",
    name: "Shopify",
    description: "Produkty, zákazníci, objednávky",
    status: "available",
    logo: <ShopifyLogo size={20} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#96bf48]/30",
  },
  {
    id: "shoptet",
    name: "Shoptet",
    description: "Český e-shop — produkty a objednávky",
    status: "coming_soon",
    logo: <ShoptetLogo size={34} />,
    logoBg: "",
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    description: "WordPress e-shop",
    status: "coming_soon",
    logo: <WooCommerceLogo size={20} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#96588a]/20",
  },
  {
    id: "google_analytics",
    name: "Google Analytics",
    description: "Traffic, konverze, chování uživatelů",
    status: "coming_soon",
    logo: <GoogleAnalyticsLogo size={20} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#e37400]/20",
  },
  {
    id: "google_drive",
    name: "Google Drive",
    description: "Dokumenty jako kontext pro agenty",
    status: "coming_soon",
    logo: <GoogleDriveLogo size={20} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#4285f4]/20",
  },
  {
    id: "hubspot",
    name: "HubSpot CRM",
    description: "Kontakty, dealy a pipeline",
    status: "coming_soon",
    logo: <HubSpotLogo size={20} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#ff7a59]/20",
  },
];

const OUTPUT_PLATFORMS: Platform[] = [
  {
    id: "meta",
    name: "Meta Ads",
    description: "Posty a reklamy na FB a Instagram",
    status: "coming_soon",
    logo: <MetaLogo size={20} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#0467df]/20",
  },
  {
    id: "instagram",
    name: "Instagram",
    description: "Příspěvky, reels a stories",
    status: "coming_soon",
    logo: <InstagramLogo size={20} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#ff0069]/20",
  },
  {
    id: "youtube",
    name: "YouTube",
    description: "Videa a optimalizace popisků",
    status: "coming_soon",
    logo: <YoutubeLogo size={20} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#ff0000]/20",
  },
  {
    id: "google_ads",
    name: "Google Ads",
    description: "Reklamní texty a kampaně",
    status: "coming_soon",
    logo: <GoogleAdsLogo size={20} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#4285f4]/20",
  },
  {
    id: "mailchimp",
    name: "Mailchimp",
    description: "Email kampaně a newslettery",
    status: "coming_soon",
    logo: <MailchimpLogo size={20} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#ffe01b]/30",
  },
  {
    id: "wordpress",
    name: "WordPress",
    description: "Blogové články a landing pages",
    status: "coming_soon",
    logo: <WordPressLogo size={20} />,
    logoBg: "bg-white dark:bg-zinc-800 border border-[#21759b]/20",
  },
];

// ─── Platform card ──────────────────────────────────────────────────────────

interface PlatformCardProps {
  platform: Platform;
  isConnected?: boolean;
  productsCount?: number;
  index: number;
  fromLeft: boolean;
  onClick: () => void;
}

const PlatformCard = ({ platform, isConnected, productsCount, index, fromLeft, onClick }: PlatformCardProps) => {
  const isAvailable = platform.status === "available";

  return (
    <motion.button
      initial={{ opacity: 0, x: fromLeft ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4, ease: "easeOut" }}
      onClick={isAvailable ? onClick : undefined}
      disabled={!isAvailable}
      className={`
        group w-full text-left flex items-center gap-3 px-4 py-3.5 rounded-2xl border transition-all duration-200
        ${isAvailable
          ? isConnected
            ? "bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-800 hover:border-emerald-300 hover:shadow-sm cursor-pointer"
            : "bg-card border-border/60 hover:border-border hover:shadow-sm hover:-translate-y-px cursor-pointer"
          : "bg-muted/15 border-border/25 cursor-default opacity-55"
        }
      `}
    >
      {/* Logo */}
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden ${platform.logoBg || "bg-transparent"}`}>
        {platform.logo}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold leading-tight ${!isAvailable ? "text-muted-foreground" : ""}`}>
          {platform.name}
        </p>
        <p className="text-xs text-muted-foreground/70 truncate mt-0.5">{platform.description}</p>
      </div>

      {/* Status / action */}
      <div className="flex-shrink-0 flex items-center gap-1.5">
        {isConnected ? (
          <>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              {productsCount != null ? `${productsCount}` : ""}
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </>
        ) : isAvailable ? (
          <span className="text-xs text-primary font-medium flex items-center gap-0.5 group-hover:gap-1 transition-all">
            Připojit <ArrowRight className="w-3 h-3" />
          </span>
        ) : (
          <span className="text-[10px] text-muted-foreground/50 font-medium">Brzy</span>
        )}
      </div>
    </motion.button>
  );
};

// ─── Vertical flow dots ─────────────────────────────────────────────────────

const VerticalFlowDots = ({ direction }: { direction: "down" | "up" }) => (
  <div className="flex flex-col items-center gap-1.5 py-2">
    {[0, 1, 2, 3].map((i) => (
      <motion.div
        key={i}
        className="w-1.5 h-1.5 rounded-full bg-violet-300 dark:bg-violet-700"
        animate={{ opacity: [0.15, 1, 0.15] }}
        transition={{
          duration: 1.6,
          delay: direction === "down" ? i * 0.2 : (3 - i) * 0.2,
          repeat: Infinity,
        }}
      />
    ))}
  </div>
);

// ─── Hub circle ─────────────────────────────────────────────────────────────

const HubCircle = () => (
  <div className="flex flex-col items-center gap-1">
    <div className="relative flex items-center justify-center w-16 h-16">
      <motion.div
        className="absolute inset-0 rounded-full bg-violet-200 dark:bg-violet-800"
        animate={{ scale: [1, 1.5, 1], opacity: [0.25, 0, 0.25] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute inset-0 rounded-full bg-violet-300 dark:bg-violet-700"
        animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0, 0.35] }}
        transition={{ duration: 2.8, repeat: Infinity, delay: 0.4, ease: "easeInOut" }}
      />
      <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg shadow-violet-200/60 dark:shadow-violet-900/50">
        <Zap className="w-6 h-6 text-white" />
      </div>
    </div>
    <p className="text-[10px] font-medium text-muted-foreground/60 tracking-wide mt-1">AI</p>
  </div>
);

// ─── Section label ──────────────────────────────────────────────────────────

const SectionLabel = ({ title, subtitle, className = "" }: { title: string; subtitle: string; className?: string }) => (
  <div className={`mb-3 ${className}`}>
    <p className="text-[11px] font-semibold text-muted-foreground/60 uppercase tracking-widest">{title}</p>
    <p className="text-xs text-muted-foreground/50 mt-0.5">{subtitle}</p>
  </div>
);

// ─── Main page ─────────────────────────────────────────────────────────────

const ConnectionsPage = () => {
  const [openSheet, setOpenSheet] = useState<string | null>(null);
  const { connection } = useShopifyConnection();

  const connectedMap: Record<string, { connected: boolean; count?: number }> = {
    shopify: { connected: !!connection, count: connection?.products_count },
  };

  const totalConnected = Object.values(connectedMap).filter((p) => p.connected).length;

  const allPlatforms = [...INPUT_PLATFORMS, ...OUTPUT_PLATFORMS];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-7 h-7 rounded-lg bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
              <Plug2 className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Napojení</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Propoj svůj business s AI agenty — vstup s daty nebo publikuj výstupy.
          </p>
        </div>
        {totalConnected > 0 && (
          <Badge variant="outline" className="gap-1.5 text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-400 self-start sm:self-auto">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {totalConnected} aktivní
          </Badge>
        )}
      </div>

      {/* ── Hub layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_64px_1fr] gap-x-4 gap-y-8 items-start">

        {/* Input column */}
        <div>
          <SectionLabel title="Vstup dat" subtitle="Platformy, ze kterých agenti čerpají data" />
          <div className="space-y-2">
            {INPUT_PLATFORMS.map((p, i) => (
              <PlatformCard
                key={p.id}
                platform={p}
                isConnected={connectedMap[p.id]?.connected}
                productsCount={connectedMap[p.id]?.count}
                index={i}
                fromLeft={true}
                onClick={() => setOpenSheet(p.id)}
              />
            ))}
          </div>
        </div>

        {/* Center hub — desktop only */}
        <div className="hidden lg:flex flex-col items-center sticky top-8 pt-8">
          <VerticalFlowDots direction="down" />
          <HubCircle />
          <VerticalFlowDots direction="up" />
        </div>

        {/* Mobile divider */}
        <div className="lg:hidden flex flex-col items-center py-2">
          <div className="w-px h-8 bg-border/50" />
          <HubCircle />
          <div className="w-px h-8 bg-border/50" />
        </div>

        {/* Output column */}
        <div>
          <SectionLabel title="Výstup obsahu" subtitle="Platformy, kam agenti publikují obsah" />
          <div className="space-y-2">
            {OUTPUT_PLATFORMS.map((p, i) => (
              <PlatformCard
                key={p.id}
                platform={p}
                isConnected={connectedMap[p.id]?.connected}
                productsCount={connectedMap[p.id]?.count}
                index={i}
                fromLeft={false}
                onClick={() => setOpenSheet(p.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Sheets ── */}

      {/* Shopify */}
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

      {/* Coming soon */}
      {allPlatforms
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
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center overflow-hidden ${platform.logoBg || "bg-muted"}`}>
                  {React.cloneElement(platform.logo as React.ReactElement, { size: 36 })}
                </div>
                <div>
                  <p className="font-semibold mb-1">Brzy dostupné</p>
                  <p className="text-sm text-muted-foreground">
                    Integrace s {platform.name} je v přípravě.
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
