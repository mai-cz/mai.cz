-- Tabulka pro ukládání Webaře generací
CREATE TABLE IF NOT EXISTS webare_generations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Vstupní data
  text_input TEXT NOT NULL,
  image_urls TEXT[],
  image_count INTEGER DEFAULT 0,
  
  -- Výstupní data
  optimized_prompt TEXT NOT NULL,
  lovable_link TEXT NOT NULL,
  
  -- Metadata
  metadata JSONB,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexy pro rychlejší vyhledávání
CREATE INDEX IF NOT EXISTS idx_webare_generations_user_id ON webare_generations(user_id);
CREATE INDEX IF NOT EXISTS idx_webare_generations_created_at ON webare_generations(created_at DESC);

-- RLS (Row Level Security) policies
ALTER TABLE webare_generations ENABLE ROW LEVEL SECURITY;

-- Policy: Uživatelé mohou číst své vlastní generace
CREATE POLICY "Users can read own generations"
  ON webare_generations
  FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Uživatelé mohou vytvářet své vlastní generace
CREATE POLICY "Users can create own generations"
  ON webare_generations
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Uživatelé mohou aktualizovat své vlastní generace
CREATE POLICY "Users can update own generations"
  ON webare_generations
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy: Uživatelé mohou mazat své vlastní generace
CREATE POLICY "Users can delete own generations"
  ON webare_generations
  FOR DELETE
  USING (auth.uid() = user_id);

-- Trigger pro automatickou aktualizaci updated_at
CREATE TRIGGER update_webare_generations_updated_at
  BEFORE UPDATE ON webare_generations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Komentář k tabulce
COMMENT ON TABLE webare_generations IS 'Ukládá Lovable web generace vytvořené AI Webař agentem';
