import { createBrowserClient } from "@supabase/ssr";

import { authCookieOptions, getSupabaseEnv } from "@/lib/supabase/env";

export function createClient() {
  const { url, key } = getSupabaseEnv();
  return createBrowserClient(url, key, { cookieOptions: authCookieOptions });
}
