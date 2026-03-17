-- Tabulka pro ukládání business analýz
CREATE TABLE IF NOT EXISTS business_analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Základní informace o firmě
  business_name TEXT NOT NULL,
  industry TEXT NOT NULL,
  location TEXT,
  
  -- Kompletní data analýzy (JSONB pro flexibilitu)
  analysis_data JSONB NOT NULL,
  
  -- Zdrojové URLs
  source_urls TEXT[] NOT NULL,
  
  -- Metadata
  screenshot_count INTEGER DEFAULT 0,
  analysis_metadata JSONB,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabulka pro ukládání screenshotů
CREATE TABLE IF NOT EXISTS business_screenshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  analysis_id UUID REFERENCES business_analyses(id) ON DELETE CASCADE,
  
  -- Screenshot info
  url TEXT NOT NULL,
  page_type TEXT CHECK (page_type IN ('landing', 'about', 'services', 'contact', 'other')),
  device_type TEXT CHECK (device_type IN ('desktop', 'mobile', 'tablet')),
  
  -- Storage
  storage_url TEXT NOT NULL,
  width INTEGER NOT NULL,
  height INTEGER NOT NULL,
  
  -- Timestamp
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexy pro rychlejší vyhledávání
CREATE INDEX IF NOT EXISTS idx_business_analyses_user_id ON business_analyses(user_id);
CREATE INDEX IF NOT EXISTS idx_business_analyses_created_at ON business_analyses(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_business_analyses_business_name ON business_analyses(business_name);
CREATE INDEX IF NOT EXISTS idx_business_analyses_industry ON business_analyses(industry);

CREATE INDEX IF NOT EXISTS idx_business_screenshots_analysis_id ON business_screenshots(analysis_id);
CREATE INDEX IF NOT EXISTS idx_business_screenshots_device_type ON business_screenshots(device_type);
CREATE INDEX IF NOT EXISTS idx_business_screenshots_page_type ON business_screenshots(page_type);

-- RLS (Row Level Security) policies
ALTER TABLE business_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_screenshots ENABLE ROW LEVEL SECURITY;

-- Policy: Uživatelé mohou číst své vlastní analýzy
CREATE POLICY "Users can read own analyses"
  ON business_analyses
  FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Uživatelé mohou vytvářet své vlastní analýzy
CREATE POLICY "Users can create own analyses"
  ON business_analyses
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Uživatelé mohou aktualizovat své vlastní analýzy
CREATE POLICY "Users can update own analyses"
  ON business_analyses
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy: Uživatelé mohou mazat své vlastní analýzy
CREATE POLICY "Users can delete own analyses"
  ON business_analyses
  FOR DELETE
  USING (auth.uid() = user_id);

-- Policy: Uživatelé mohou číst screenshoty svých analýz
CREATE POLICY "Users can read screenshots of own analyses"
  ON business_screenshots
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM business_analyses
      WHERE business_analyses.id = business_screenshots.analysis_id
      AND business_analyses.user_id = auth.uid()
    )
  );

-- Policy: Service role může vkládat screenshoty
CREATE POLICY "Service role can insert screenshots"
  ON business_screenshots
  FOR INSERT
  WITH CHECK (true);

-- Function pro automatickou aktualizaci updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pro automatickou aktualizaci updated_at
CREATE TRIGGER update_business_analyses_updated_at
  BEFORE UPDATE ON business_analyses
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Komentáře k tabulkám
COMMENT ON TABLE business_analyses IS 'Ukládá business analýzy firem vytvořené AI Analytik agentem';
COMMENT ON TABLE business_screenshots IS 'Ukládá screenshoty webových stránek pro business analýzy';
