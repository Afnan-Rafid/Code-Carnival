import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseConfig } from "./config";

export function createSupabaseBrowserClient() {
  const { url, anonKey, isSupabaseAuthEnabled } = getSupabaseConfig();
  if (!isSupabaseAuthEnabled) return null;
  return createBrowserClient(url, anonKey);
}
