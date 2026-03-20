-- Tabulka pro ukládání Sales Agent emailů
CREATE TABLE IF NOT EXISTS sales_emails (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Vstupní data
  customer_email TEXT NOT NULL,
  website_url TEXT NOT NULL,
  
  -- Email data
  sender TEXT NOT NULL DEFAULT 'web@mai.cz',
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  
  -- Status
  sent BOOLEAN DEFAULT FALSE,
  sent_at TIMESTAMPTZ,
  
  -- Metadata
  metadata JSONB,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexy pro rychlejší vyhledávání
CREATE INDEX IF NOT EXISTS idx_sales_emails_user_id ON sales_emails(user_id);
CREATE INDEX IF NOT EXISTS idx_sales_emails_created_at ON sales_emails(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sales_emails_customer_email ON sales_emails(customer_email);
CREATE INDEX IF NOT EXISTS idx_sales_emails_sent ON sales_emails(sent);

-- RLS (Row Level Security) policies
ALTER TABLE sales_emails ENABLE ROW LEVEL SECURITY;

-- Policy: Uživatelé mohou číst své vlastní emaily
CREATE POLICY "Users can read own emails"
  ON sales_emails
  FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Uživatelé mohou vytvářet své vlastní emaily
CREATE POLICY "Users can create own emails"
  ON sales_emails
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Uživatelé mohou aktualizovat své vlastní emaily
CREATE POLICY "Users can update own emails"
  ON sales_emails
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy: Uživatelé mohou mazat své vlastní emaily
CREATE POLICY "Users can delete own emails"
  ON sales_emails
  FOR DELETE
  USING (auth.uid() = user_id);

-- Trigger pro automatickou aktualizaci updated_at
CREATE TRIGGER update_sales_emails_updated_at
  BEFORE UPDATE ON sales_emails
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Komentář k tabulce
COMMENT ON TABLE sales_emails IS 'Ukládá prodejní cold emaily vytvořené AI Sales Agent agentem';
