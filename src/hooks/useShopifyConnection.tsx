import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";

export interface PlatformConnection {
  id: string;
  platform: string;
  name: string;
  shop_url: string;
  status: "active" | "error" | "syncing";
  error_message: string | null;
  last_synced_at: string | null;
  products_count: number;
  created_at: string;
}

export interface ShopifyProduct {
  id: string;
  shopify_id: string;
  title: string;
  description: string | null;
  vendor: string | null;
  product_type: string | null;
  handle: string | null;
  status: string;
  price_min: number | null;
  price_max: number | null;
  images: Array<{ src: string; alt: string | null }>;
  variants: Array<{
    id: number;
    title: string;
    price: string;
    sku: string;
    inventory_quantity: number;
  }>;
  tags: string[];
  synced_at: string;
}

export function useShopifyConnection() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [connection, setConnection] = useState<PlatformConnection | null>(null);
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isDisconnecting, setIsDisconnecting] = useState(false);

  const loadConnection = useCallback(async () => {
    if (!user?.id) return;
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("platform_connections")
        .select("id, platform, name, shop_url, status, error_message, last_synced_at, products_count, created_at")
        .eq("user_id", user.id)
        .eq("platform", "shopify")
        .maybeSingle();

      if (error) throw error;
      setConnection(data ?? null);

      if (data) {
        await loadProducts(data.id);
      }
    } catch (err) {
      console.error("loadConnection error:", err);
    } finally {
      setIsLoading(false);
    }
  }, [user?.id]);

  const loadProducts = async (connectionId: string) => {
    const { data, error } = await supabase
      .from("shopify_products")
      .select("id, shopify_id, title, description, vendor, product_type, handle, status, price_min, price_max, images, variants, tags, synced_at")
      .eq("connection_id", connectionId)
      .order("title", { ascending: true });

    if (error) {
      console.error("loadProducts error:", error);
      return;
    }
    setProducts((data ?? []) as ShopifyProduct[]);
  };

  useEffect(() => {
    loadConnection();
  }, [loadConnection]);

  const connect = async (shopUrl: string, clientId: string, clientSecret: string) => {
    if (!user) return;
    setIsConnecting(true);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const authToken = sessionData.session?.access_token;

      const { data, error } = await supabase.functions.invoke("shopify-connect", {
        body: { shop_url: shopUrl, client_id: clientId, client_secret: clientSecret },
        headers: authToken ? { Authorization: `Bearer ${authToken}` } : undefined,
      });

      if (error) throw new Error(error.message);
      if (data?.error) throw new Error(data.error);

      toast({
        title: "Shopify připojeno",
        description: `Shop "${data.shop_name}" byl úspěšně připojen.`,
      });

      await loadConnection();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Nepodařilo se připojit shop";
      toast({ title: "Chyba připojení", description: msg, variant: "destructive" });
    } finally {
      setIsConnecting(false);
    }
  };

  const sync = async (connectionId: string) => {
    setIsSyncing(true);
    // Optimistically reflect syncing status
    setConnection((prev) => prev ? { ...prev, status: "syncing" } : prev);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const authToken = sessionData.session?.access_token;

      const { data, error } = await supabase.functions.invoke("shopify-sync", {
        body: { connection_id: connectionId },
        headers: authToken ? { Authorization: `Bearer ${authToken}` } : undefined,
      });

      if (error) throw new Error(error.message);
      if (data?.error) throw new Error(data.error);

      toast({
        title: "Synchronizace dokončena",
        description: `Načteno ${data.products_synced} produktů.`,
      });

      await loadConnection();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Synchronizace selhala";
      toast({ title: "Chyba synchronizace", description: msg, variant: "destructive" });
      setConnection((prev) => prev ? { ...prev, status: "error" } : prev);
    } finally {
      setIsSyncing(false);
    }
  };

  const disconnect = async (connectionId: string) => {
    setIsDisconnecting(true);
    try {
      // Delete products first (cascade handles it, but explicit for clarity)
      const { error: deleteError } = await supabase
        .from("platform_connections")
        .delete()
        .eq("id", connectionId);

      if (deleteError) throw deleteError;

      setConnection(null);
      setProducts([]);

      toast({
        title: "Shop odpojen",
        description: "Napojení na Shopify bylo odstraněno.",
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Nepodařilo se odpojit shop";
      toast({ title: "Chyba", description: msg, variant: "destructive" });
    } finally {
      setIsDisconnecting(false);
    }
  };

  return {
    connection,
    products,
    isLoading,
    isConnecting,
    isSyncing,
    isDisconnecting,
    connect,
    sync,
    disconnect,
    reload: loadConnection,
  };
}
