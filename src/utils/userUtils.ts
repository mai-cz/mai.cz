/**
 * Get display name for a user from their metadata
 * Priority: full_name -> first_name + last_name -> name -> email prefix
 */
export const getDisplayName = (user: any): string => {
  if (!user) return "Uživatel";
  
  const metadata = user.user_metadata || user.raw_user_meta_data || {};
  
  // Try full_name first
  if (metadata.full_name) {
    return metadata.full_name;
  }
  
  // Try first_name + last_name combination
  if (metadata.first_name || metadata.last_name) {
    const firstName = metadata.first_name || '';
    const lastName = metadata.last_name || '';
    const fullName = [firstName, lastName].filter(Boolean).join(' ').trim();
    if (fullName) return fullName;
  }
  
  // Try name field
  if (metadata.name) {
    return metadata.name;
  }
  
  // Fallback to email prefix
  if (user.email) {
    return user.email.split('@')[0];
  }
  
  return "Uživatel";
}; 