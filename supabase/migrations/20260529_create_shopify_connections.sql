-- platform_connections: stores e-shop platform credentials per user
CREATE TABLE IF NOT EXISTS platform_connections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  platform text NOT NULL DEFAULT 'shopify',
  name text NOT NULL,
  shop_url text NOT NULL,
  access_token text NOT NULL,
  status text NOT NULL DEFAULT 'active',
  error_message text,
  last_synced_at timestamptz,
  products_count int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE platform_connections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own connections"
  ON platform_connections FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- shopify_products: synced product data from connected Shopify stores
CREATE TABLE IF NOT EXISTS shopify_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  connection_id uuid NOT NULL REFERENCES platform_connections(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  shopify_id text NOT NULL,
  title text NOT NULL,
  description text,
  vendor text,
  product_type text,
  handle text,
  status text DEFAULT 'active',
  price_min numeric,
  price_max numeric,
  images jsonb DEFAULT '[]'::jsonb,
  variants jsonb DEFAULT '[]'::jsonb,
  tags text[],
  synced_at timestamptz DEFAULT now(),
  UNIQUE(connection_id, shopify_id)
);

ALTER TABLE shopify_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own products"
  ON shopify_products FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_platform_connections_user_id ON platform_connections(user_id);
CREATE INDEX IF NOT EXISTS idx_shopify_products_connection_id ON shopify_products(connection_id);
CREATE INDEX IF NOT EXISTS idx_shopify_products_user_id ON shopify_products(user_id);
