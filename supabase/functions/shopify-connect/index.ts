import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function getShopifyAccessToken(shopUrl: string, clientId: string, clientSecret: string): Promise<string> {
  const res = await fetch(
    `https://${shopUrl}/admin/oauth/access_token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: clientId,
        client_secret: clientSecret,
      }),
    }
  );

  if (!res.ok) {
    const body = await res.text();
    console.error("Shopify token exchange failed:", res.status, body);
    throw new Error(
      res.status === 401 || res.status === 403
        ? "Neplatné credentials. Zkontrolujte Client ID a Client Secret."
        : `Nepodařilo se získat access token (${res.status}). Zkontrolujte URL shopu.`
    );
  }

  const data = await res.json();
  return data.access_token;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: "Chybí autentifikace" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: "Neplatná autentifikace" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { shop_url, client_id, client_secret, name } = await req.json();

    if (!shop_url || !client_id || !client_secret) {
      return new Response(
        JSON.stringify({ error: "Chybí povinné parametry: shop_url, client_id, client_secret" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Normalize shop URL
    const cleanShopUrl = shop_url
      .replace(/^https?:\/\//, "")
      .replace(/\/$/, "")
      .toLowerCase()
      .replace(/\.myshopify\.com$/, "") + ".myshopify.com";

    // Exchange credentials for access token — validates credentials work
    let accessToken: string;
    try {
      accessToken = await getShopifyAccessToken(cleanShopUrl, client_id, client_secret);
    } catch (err: unknown) {
      return new Response(
        JSON.stringify({ error: err instanceof Error ? err.message : "Nepodařilo se ověřit credentials" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Fetch shop name using the fresh token
    const shopRes = await fetch(
      `https://${cleanShopUrl}/admin/api/2026-04/shop.json`,
      { headers: { "X-Shopify-Access-Token": accessToken } }
    );

    const shopName = shopRes.ok
      ? (await shopRes.json()).shop?.name ?? (name || cleanShopUrl)
      : (name || cleanShopUrl);

    // Upsert connection — credentials stored server-side only
    const { data: existing } = await supabase
      .from("platform_connections")
      .select("id")
      .eq("user_id", user.id)
      .eq("shop_url", cleanShopUrl)
      .maybeSingle();

    let connection_id: string;

    if (existing) {
      const { error: updateError } = await supabase
        .from("platform_connections")
        .update({
          name: shopName,
          client_id,
          client_secret,
          status: "active",
          error_message: null,
        })
        .eq("id", existing.id);

      if (updateError) throw updateError;
      connection_id = existing.id;
    } else {
      const { data: conn, error: insertError } = await supabase
        .from("platform_connections")
        .insert({
          user_id: user.id,
          platform: "shopify",
          name: shopName,
          shop_url: cleanShopUrl,
          client_id,
          client_secret,
          status: "active",
        })
        .select("id")
        .single();

      if (insertError) throw insertError;
      connection_id = conn.id;
    }

    return new Response(
      JSON.stringify({ connection_id, shop_name: shopName }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("shopify-connect error:", err);
    return new Response(
      JSON.stringify({ error: "Interní chyba serveru" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
