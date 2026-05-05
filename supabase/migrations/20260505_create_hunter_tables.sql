-- Hunter Agent - Tabulky pro scraping marketplace inzerátů

-- Hlavní tabulka pro inzeráty z Bazoše
CREATE TABLE IF NOT EXISTS public.bazos_listings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    platform VARCHAR(50) NOT NULL DEFAULT 'bazos',
    category VARCHAR(100) NOT NULL,
    external_id VARCHAR(255) NOT NULL,
    url TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    price NUMERIC(10, 2),
    location VARCHAR(255),
    zip_code VARCHAR(10),
    contact_name VARCHAR(255),
    contact_phone VARCHAR(50),
    contact_email VARCHAR(255),
    images JSONB DEFAULT '[]'::jsonb,
    view_count INTEGER DEFAULT 0,
    status VARCHAR(50) DEFAULT 'active',
    first_seen_at TIMESTAMPTZ DEFAULT NOW(),
    last_seen_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    raw_data JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    CONSTRAINT unique_external_id UNIQUE(platform, external_id)
);

-- Index pro rychlé vyhledávání
CREATE INDEX IF NOT EXISTS idx_bazos_external_id ON public.bazos_listings(external_id);
CREATE INDEX IF NOT EXISTS idx_bazos_platform_category ON public.bazos_listings(platform, category);
CREATE INDEX IF NOT EXISTS idx_bazos_status ON public.bazos_listings(status);
CREATE INDEX IF NOT EXISTS idx_bazos_created_at ON public.bazos_listings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bazos_price ON public.bazos_listings(price) WHERE price IS NOT NULL;

-- Tabulka pro historii scrapování
CREATE TABLE IF NOT EXISTS public.scraping_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    platform VARCHAR(50) NOT NULL,
    category VARCHAR(100) NOT NULL,
    scrape_mode VARCHAR(50) DEFAULT 'incremental',
    run_started_at TIMESTAMPTZ DEFAULT NOW(),
    run_completed_at TIMESTAMPTZ,
    status VARCHAR(50) DEFAULT 'running',
    listings_found INTEGER DEFAULT 0,
    listings_new INTEGER DEFAULT 0,
    listings_updated INTEGER DEFAULT 0,
    listings_deleted INTEGER DEFAULT 0,
    pages_scraped INTEGER DEFAULT 0,
    error_message TEXT,
    metadata JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_scraping_history_platform ON public.scraping_history(platform, category);
CREATE INDEX IF NOT EXISTS idx_scraping_history_created ON public.scraping_history(created_at DESC);

-- RLS Policies
ALTER TABLE public.bazos_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scraping_history ENABLE ROW LEVEL SECURITY;

-- Public read access pro listings (může se změnit podle požadavků)
CREATE POLICY "Anyone can view active listings" ON public.bazos_listings
    FOR SELECT
    USING (status = 'active');

-- Admin můžou dělat vše
CREATE POLICY "Admins can do everything with listings" ON public.bazos_listings
    FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.user_roles
            WHERE user_roles.user_id = auth.uid()
            AND user_roles.role = 'admin'
        )
    );

-- Scraping history - pouze admin
CREATE POLICY "Only admins can view scraping history" ON public.scraping_history
    FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.user_roles
            WHERE user_roles.user_id = auth.uid()
            AND user_roles.role = 'admin'
        )
    );

-- Service role může vše (pro edge funkce)
CREATE POLICY "Service role can do everything" ON public.bazos_listings
    FOR ALL
    USING (auth.jwt()->>'role' = 'service_role');

CREATE POLICY "Service role can do everything with history" ON public.scraping_history
    FOR ALL
    USING (auth.jwt()->>'role' = 'service_role');

-- Trigger pro automatický update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_bazos_listings_updated_at
    BEFORE UPDATE ON public.bazos_listings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
