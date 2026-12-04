export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

  const isSupabaseAuthEnabled = Boolean(url && anonKey);
  const isSupabaseAdminEnabled = Boolean(url && serviceRoleKey);
  const isSupabaseDb =
    Boolean(process.env.DATABASE_URL?.includes("supabase.co")) ||
    Boolean(process.env.DATABASE_URL?.includes("supabase.com"));

  return {
    url,
    anonKey,
    serviceRoleKey,
    isSupabaseAuthEnabled,
    isSupabaseAdminEnabled,
    isSupabaseDb,
  };
}
