-- Přidání notes sloupce do sales_emails tabulky pro poznámky k leadům

-- Přidání notes sloupce
ALTER TABLE sales_emails 
ADD COLUMN IF NOT EXISTS notes TEXT;

-- Komentář
COMMENT ON COLUMN sales_emails.notes IS 'Poznámky k leadu - např. výsledek hovoru, další kroky apod.';
