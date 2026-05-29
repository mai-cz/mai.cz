import React, { useState } from "react";
import {
  ShoppingBag,
  RefreshCw,
  Unlink,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Package,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  useShopifyConnection,
  PlatformConnection,
  ShopifyProduct,
} from "@/hooks/useShopifyConnection";

const formatDate = (iso: string | null) => {
  if (!iso) return "Nikdy";
  return new Intl.DateTimeFormat("cs-CZ", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
};

const formatPrice = (min: number | null, max: number | null) => {
  if (min === null) return null;
  if (max !== null && max !== min) {
    return `${min.toFixed(0)} – ${max.toFixed(0)} Kč`;
  }
  return `${min.toFixed(0)} Kč`;
};

const StatusBadge = ({ status }: { status: string }) => {
  if (status === "active") {
    return (
      <Badge variant="outline" className="gap-1 text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-400">
        <CheckCircle2 className="w-3 h-3" />
        Aktivní
      </Badge>
    );
  }
  if (status === "syncing") {
    return (
      <Badge variant="outline" className="gap-1 text-amber-600 border-amber-200 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-800 dark:text-amber-400">
        <Loader2 className="w-3 h-3 animate-spin" />
        Synchronizuje se
      </Badge>
    );
  }
  return (
    <Badge variant="outline" className="gap-1 text-red-600 border-red-200 bg-red-50 dark:bg-red-950/30 dark:border-red-800 dark:text-red-400">
      <AlertCircle className="w-3 h-3" />
      Chyba
    </Badge>
  );
};

interface ProductCardProps {
  product: ShopifyProduct;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const image = product.images?.[0]?.src ?? null;
  const price = formatPrice(product.price_min, product.price_max);

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border border-border/60 bg-card hover:bg-accent/30 transition-colors">
      <div className="w-12 h-12 rounded-md overflow-hidden bg-muted flex-shrink-0">
        {image ? (
          <img
            src={image}
            alt={product.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package className="w-5 h-5 text-muted-foreground" />
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{product.title}</p>
        {product.vendor && (
          <p className="text-xs text-muted-foreground truncate">{product.vendor}</p>
        )}
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        {price && (
          <span className="text-sm font-medium">{price}</span>
        )}
        <Badge
          variant="outline"
          className={`text-xs ${
            product.status === "active"
              ? "text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-950/30"
              : "text-muted-foreground"
          }`}
        >
          {product.status === "active" ? "Aktivní" : product.status}
        </Badge>
      </div>
    </div>
  );
};

interface ConnectFormProps {
  connect: (shopUrl: string, clientId: string, clientSecret: string) => Promise<void>;
  isConnecting: boolean;
}

const ConnectForm = ({ connect, isConnecting }: ConnectFormProps) => {
  const [shopUrl, setShopUrl] = useState("");
  const [clientId, setClientId] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [showHelp, setShowHelp] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopUrl.trim() || !clientId.trim() || !clientSecret.trim()) return;
    const cleanUrl = shopUrl.trim().replace(/^https?:\/\//, "").replace(/\/$/, "");
    await connect(cleanUrl, clientId.trim(), clientSecret.trim());
  };

  const isValid = shopUrl.trim() && clientId.trim() && clientSecret.trim();

  return (
    <div className="max-w-lg mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#96bf48]/10 mb-4">
          <ShoppingBag className="w-8 h-8 text-[#96bf48]" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Připojit Shopify</h3>
        <p className="text-sm text-muted-foreground">
          Propoj svůj Shopify store a získej přístup k produktům, zákazníkům a objednávkám přímo v AI agentech.
        </p>
      </div>

      <Card className="border-border/60">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="shop-url">Shop URL</Label>
              <Input
                id="shop-url"
                placeholder="mujshop.myshopify.com"
                value={shopUrl}
                onChange={(e) => setShopUrl(e.target.value)}
                disabled={isConnecting}
                autoComplete="off"
              />
              <p className="text-xs text-muted-foreground">
                Doména tvého Shopify shopu (bez https://)
              </p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="client-id">Client ID</Label>
              <Input
                id="client-id"
                placeholder="b23cb247cb275b4d91c5c3862b532582"
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                disabled={isConnecting}
                autoComplete="off"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="client-secret">Client Secret</Label>
              <Input
                id="client-secret"
                type="password"
                placeholder="shpss_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                value={clientSecret}
                onChange={(e) => setClientSecret(e.target.value)}
                disabled={isConnecting}
                autoComplete="off"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowHelp(!showHelp)}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors w-full text-left"
            >
              {showHelp ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              Kde najdu Client ID a Client Secret?
            </button>

            {showHelp && (
              <div className="rounded-lg bg-muted/50 border border-border/40 p-4 space-y-2 text-xs text-muted-foreground">
                <ol className="space-y-1.5 list-decimal list-inside">
                  <li>Otevři <strong className="text-foreground">Shopify Dev Dashboard</strong> na <code className="bg-muted rounded px-1">dev.shopify.com</code></li>
                  <li>Vyber svou aplikaci → klikni na <strong className="text-foreground">Settings</strong></li>
                  <li>V sekci <strong className="text-foreground">Credentials</strong> najdeš <strong className="text-foreground">Client ID</strong> a <strong className="text-foreground">Secret</strong></li>
                  <li>Ujisti se, že aplikace má oprávnění <code className="bg-muted rounded px-1">read_products</code></li>
                </ol>
                <a
                  href="https://shopify.dev/docs/apps/build/authentication-authorization/client-secrets"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline mt-1"
                >
                  Shopify dokumentace
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}

            <Button
              type="submit"
              disabled={isConnecting || !isValid}
              className="w-full"
            >
              {isConnecting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Připojuji...
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Připojit Shopify
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

interface ConnectedViewProps {
  connection: PlatformConnection;
  products: ShopifyProduct[];
  isSyncing: boolean;
  isDisconnecting: boolean;
  sync: (id: string) => Promise<void>;
  disconnect: (id: string) => Promise<void>;
}

const ConnectedView = ({
  connection,
  products,
  isSyncing,
  isDisconnecting,
  sync,
  disconnect,
}: ConnectedViewProps) => {
  const isBusy = isSyncing || connection.status === "syncing";

  return (
    <div className="space-y-6">
      <Card className="border-border/60">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#96bf48]/10 flex items-center justify-center flex-shrink-0">
                <ShoppingBag className="w-5 h-5 text-[#96bf48]" />
              </div>
              <div>
                <CardTitle className="text-base">{connection.name}</CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">{connection.shop_url}</p>
              </div>
            </div>
            <StatusBadge status={connection.status} />
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {connection.error_message && (
            <div className="mb-4 rounded-md bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 px-3 py-2 text-xs text-red-600 dark:text-red-400">
              {connection.error_message}
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex gap-6">
              <div>
                <p className="text-2xl font-semibold">{connection.products_count}</p>
                <p className="text-xs text-muted-foreground">Produktů</p>
              </div>
              <div>
                <p className="text-sm font-medium">{formatDate(connection.last_synced_at)}</p>
                <p className="text-xs text-muted-foreground">Poslední sync</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => sync(connection.id)}
                disabled={isBusy}
              >
                {isBusy ? (
                  <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                ) : (
                  <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                )}
                Synchronizovat
              </Button>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive">
                    <Unlink className="w-3.5 h-3.5 mr-1.5" />
                    Odpojit
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Odpojit Shopify?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Tato akce odstraní napojení na <strong>{connection.name}</strong> a smaže všechna synchronizovaná data. Nelze vrátit zpět.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Zrušit</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => disconnect(connection.id)}
                      disabled={isDisconnecting}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      {isDisconnecting && (
                        <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                      )}
                      Odpojit
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Produkty ({products.length})
          </h4>
          {connection.products_count === 0 && !isBusy && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => sync(connection.id)}
              className="text-xs h-7"
            >
              <RefreshCw className="w-3 h-3 mr-1" />
              Načíst produkty
            </Button>
          )}
        </div>

        {products.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border/60 p-10 text-center">
            <Package className="w-8 h-8 text-muted-foreground/40 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              {connection.products_count === 0
                ? "Žádné produkty. Klikni na Synchronizovat."
                : "Načítám produkty..."}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const ShopifyConnectionTab = () => {
  const {
    connection,
    products,
    isLoading,
    isConnecting,
    isSyncing,
    isDisconnecting,
    connect,
    sync,
    disconnect,
  } = useShopifyConnection();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (connection) {
    return (
      <ConnectedView
        connection={connection}
        products={products}
        isSyncing={isSyncing}
        isDisconnecting={isDisconnecting}
        sync={sync}
        disconnect={disconnect}
      />
    );
  }

  return <ConnectForm connect={connect} isConnecting={isConnecting} />;
};
