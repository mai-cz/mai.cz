-- Přidání follow-up sloupců do sales_emails tabulky

-- Přidání is_follow_up sloupce
ALTER TABLE sales_emails 
ADD COLUMN IF NOT EXISTS is_follow_up BOOLEAN DEFAULT FALSE;

-- Přidání original_email_id sloupce pro propojení s původním emailem
ALTER TABLE sales_emails 
ADD COLUMN IF NOT EXISTS original_email_id UUID REFERENCES sales_emails(id) ON DELETE SET NULL;

-- Index pro rychlejší vyhledávání follow-up emailů
CREATE INDEX IF NOT EXISTS idx_sales_emails_is_follow_up ON sales_emails(is_follow_up);
CREATE INDEX IF NOT EXISTS idx_sales_emails_original_email_id ON sales_emails(original_email_id);

-- Komentáře
COMMENT ON COLUMN sales_emails.is_follow_up IS 'Zda je tento email follow-up připomínka';
COMMENT ON COLUMN sales_emails.original_email_id IS 'ID původního emailu, pokud je toto follow-up';
