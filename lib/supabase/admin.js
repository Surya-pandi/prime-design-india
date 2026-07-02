import { createClient } from "@supabase/supabase-js";
import { getSupabaseSecretKey, getSupabaseUrl } from "./config";

export function createAdminClient() {
  const url = getSupabaseUrl();
  const secret = getSupabaseSecretKey();

  if (!url || !secret) {
    throw new Error("Supabase server credentials are not configured.");
  }

  return createClient(url, secret, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false
    }
  });
}
