-- Add RLS policies for admin access to business_analyses table
-- Admins can read all analyses (not just their own)
CREATE POLICY "Admins can read all analyses" 
ON business_analyses 
FOR SELECT 
TO public 
USING (is_admin());

-- Admins can update all analyses
CREATE POLICY "Admins can update all analyses" 
ON business_analyses 
FOR UPDATE 
TO public 
USING (is_admin()) 
WITH CHECK (is_admin());

COMMENT ON POLICY "Admins can read all analyses" ON business_analyses IS 
'Allows admin users to view all business analyses from all users';

COMMENT ON POLICY "Admins can update all analyses" ON business_analyses IS 
'Allows admin users to update any business analysis';
