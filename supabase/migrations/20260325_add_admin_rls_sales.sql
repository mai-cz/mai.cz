-- Add RLS policies for admin access to sales_emails table
-- Admins can read all emails (not just their own)
CREATE POLICY "Admins can read all emails" 
ON sales_emails 
FOR SELECT 
TO public 
USING (is_admin());

-- Admins can update all emails (for status changes, customer names, etc.)
CREATE POLICY "Admins can update all emails" 
ON sales_emails 
FOR UPDATE 
TO public 
USING (is_admin()) 
WITH CHECK (is_admin());

COMMENT ON POLICY "Admins can read all emails" ON sales_emails IS 
'Allows admin users to view all sales emails from all users for CRM oversight';

COMMENT ON POLICY "Admins can update all emails" ON sales_emails IS 
'Allows admin users to update any sales email (status, customer_name, etc.)';
