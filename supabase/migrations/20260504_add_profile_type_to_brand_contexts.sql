-- Add profile_type and auto_detected_from columns to user_brand_contexts table
ALTER TABLE user_brand_contexts 
  ADD COLUMN IF NOT EXISTS profile_type text DEFAULT 'auto_detected',
  ADD COLUMN IF NOT EXISTS auto_detected_from text;

-- Add comment for documentation
COMMENT ON COLUMN user_brand_contexts.profile_type IS 'Type of profile: personal, business, or auto_detected';
COMMENT ON COLUMN user_brand_contexts.auto_detected_from IS 'Description of how AI detected the profile type';
