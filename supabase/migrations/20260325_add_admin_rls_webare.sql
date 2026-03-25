-- Add RLS policies for admin access to webare_generations table
-- Admins can read all generations (not just their own)
CREATE POLICY "Admins can read all generations" 
ON webare_generations 
FOR SELECT 
TO public 
USING (is_admin());

-- Admins can update all generations
CREATE POLICY "Admins can update all generations" 
ON webare_generations 
FOR UPDATE 
TO public 
USING (is_admin()) 
WITH CHECK (is_admin());

COMMENT ON POLICY "Admins can read all generations" ON webare_generations IS 
'Allows admin users to view all web generations from all users';

COMMENT ON POLICY "Admins can update all generations" ON webare_generations IS 
'Allows admin users to update any web generation';
