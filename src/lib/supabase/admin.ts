import { createClient } from "@supabase/supabase-js";
import { getSupabaseConfig } from "./config";

export function createSupabaseAdminClient() {
  const { url, serviceRoleKey, isSupabaseAdminEnabled } = getSupabaseConfig();
  if (!isSupabaseAdminEnabled) return null;
  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
