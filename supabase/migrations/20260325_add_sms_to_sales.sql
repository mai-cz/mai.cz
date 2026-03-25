-- Add SMS functionality to sales_emails table
ALTER TABLE sales_emails 
ADD COLUMN IF NOT EXISTS customer_phone TEXT,
ADD COLUMN IF NOT EXISTS sms_sent BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS sms_sent_at TIMESTAMPTZ,
ADD COLUMN IF NOT EXISTS sms_message TEXT,
ADD COLUMN IF NOT EXISTS sms_id TEXT;

-- Add index for phone number
CREATE INDEX IF NOT EXISTS idx_sales_emails_customer_phone ON sales_emails(customer_phone);

-- Add comments
COMMENT ON COLUMN sales_emails.customer_phone IS 'Telefonní číslo zákazníka pro SMS';
COMMENT ON COLUMN sales_emails.sms_sent IS 'Zda byla SMS odeslána';
COMMENT ON COLUMN sales_emails.sms_sent_at IS 'Čas odeslání SMS';
COMMENT ON COLUMN sales_emails.sms_message IS 'Text odeslané SMS zprávy';
COMMENT ON COLUMN sales_emails.sms_id IS 'ID SMS z SMSBrana.cz pro tracking';
