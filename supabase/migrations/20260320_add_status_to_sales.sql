-- Přidání status a customer_name sloupců do sales_emails tabulky pro CRM funkcionalitu

-- Přidání status sloupce
ALTER TABLE sales_emails 
ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'draft' 
CHECK (status IN ('draft', 'sent', 'opened', 'replied', 'paid'));

-- Přidání customer_name sloupce
ALTER TABLE sales_emails 
ADD COLUMN IF NOT EXISTS customer_name TEXT;

-- Index pro rychlejší filtrování podle statusu
CREATE INDEX IF NOT EXISTS idx_sales_emails_status ON sales_emails(status);

-- Komentáře
COMMENT ON COLUMN sales_emails.status IS 'Stav leadu: draft, sent, opened, replied, paid';
COMMENT ON COLUMN sales_emails.customer_name IS 'Jméno klienta extrahované z emailu nebo manuálně zadané';
