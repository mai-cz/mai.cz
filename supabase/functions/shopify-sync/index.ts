import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SHOPIFY_API_VERSION = "2026-04";

interface ShopifyProduct {
  id: number;
  title: string;
  body_html: string;
  vendor: string;
  product_type: string;
  handle: string;
  status: string;
  images: Array<{ id: number; src: string; alt?: string }>;
  variants: Array<{
    id: number;
    title: string;
    price: string;
    sku: string;
    inventory_quantity: number;
  }>;
  tags: string;
}

async function getShopifyAccessToken(
  shopUrl: string,
  clientId: string,
  clientSecret: string
): Promise<{ token: string; scope: string }> {
  const res = await fetch(`https://${shopUrl}/admin/oauth/access_token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });
  const body = await res.text();
  console.log("Token exchange:", res.status);
  if (!res.ok) throw new Error(`Token exchange failed: ${res.status} ${body}`);
  const data = JSON.parse(body);
  return { token: data.access_token, scope: data.scope ?? "" };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Chybi autentifikace" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) {
      return new Response(JSON.stringify({ error: "Neplatna autentifikace" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { connection_id } = await req.json();
    if (!connection_id) {
      return new Response(JSON.stringify({ error: "Chybi connection_id" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { data: connection, error: connError } = await supabase
      .from("platform_connections")
      .select("id, user_id, shop_url, client_id, client_secret")
      .eq("id", connection_id)
      .eq("user_id", user.id)
      .single();

    if (connError || !connection) {
      return new Response(JSON.stringify({ error: "Napojeni nebylo nalezeno" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    await supabase
      .from("platform_connections")
      .update({ status: "syncing" })
      .eq("id", connection_id);

    let accessToken: string;
    let grantedScope: string;
    try {
      const result = await getShopifyAccessToken(
        connection.shop_url,
        connection.client_id,
        connection.client_secret
      );
      accessToken = result.token;
      grantedScope = result.scope;
      console.log("Token granted, scope:", grantedScope);
    } catch (err) {
      await supabase
        .from("platform_connections")
        .update({ status: "error", error_message: "Nepodarilo se obnovit access token." })
        .eq("id", connection_id);
      return new Response(JSON.stringify({ error: "Nepodarilo se obnovit access token" }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const allProducts: ShopifyProduct[] = [];
    // published_status=any returns both published and unpublished products
    let nextPageUrl: string | null =
      `https://${connection.shop_url}/admin/api/${SHOPIFY_API_VERSION}/products.json?limit=250&published_status=any`;

    while (nextPageUrl) {
      const res = await fetch(nextPageUrl, {
        headers: { "X-Shopify-Access-Token": accessToken },
      });
      const responseText = await res.text();
      console.log("Products fetch:", res.status, "first 200 chars:", responseText.substring(0, 200));

      if (!res.ok) {
        await supabase
          .from("platform_connections")
          .update({ status: "error", error_message: `Shopify API error: ${res.status}` })
          .eq("id", connection_id);
        return new Response(
          JSON.stringify({ error: `Nepodarilo se nacist produkty (${res.status}): ${responseText.substring(0, 300)}` }),
          { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const data = JSON.parse(responseText);
      const batch: ShopifyProduct[] = data.products ?? [];
      console.log("Batch size:", batch.length);
      allProducts.push(...batch);

      // Cursor-based pagination via Link header
      const linkHeader = res.headers.get("Link") ?? "";
      const nextMatch = linkHeader.match(/<([^>]+)>;\s*rel="next"/);
      nextPageUrl = nextMatch ? nextMatch[1] : null;
    }

    console.log("Total products fetched:", allProducts.length);

    const productsToUpsert = allProducts.map((p) => {
      const prices = p.variants.map((v) => parseFloat(v.price)).filter((n) => !isNaN(n));
      return {
        connection_id: connection.id,
        user_id: user.id,
        shopify_id: String(p.id),
        title: p.title,
        description: p.body_html ?? null,
        vendor: p.vendor ?? null,
        product_type: p.product_type ?? null,
        handle: p.handle ?? null,
        status: p.status ?? "active",
        price_min: prices.length ? Math.min(...prices) : null,
        price_max: prices.length ? Math.max(...prices) : null,
        images: p.images?.map((img) => ({ src: img.src, alt: img.alt ?? null })) ?? [],
        variants: p.variants?.map((v) => ({
          id: v.id,
          title: v.title,
          price: v.price,
          sku: v.sku,
          inventory_quantity: v.inventory_quantity,
        })) ?? [],
        tags: p.tags ? p.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
        synced_at: new Date().toISOString(),
      };
    });

    if (productsToUpsert.length > 0) {
      const { error: upsertError } = await supabase
        .from("shopify_products")
        .upsert(productsToUpsert, { onConflict: "connection_id,shopify_id" });
      if (upsertError) throw upsertError;
    }

    await supabase
      .from("platform_connections")
      .update({
        status: "active",
        error_message: null,
        products_count: allProducts.length,
        last_synced_at: new Date().toISOString(),
      })
      .eq("id", connection_id);

    return new Response(
      JSON.stringify({ success: true, products_synced: allProducts.length, scope: grantedScope }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("shopify-sync error:", err);
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Interni chyba serveru" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
