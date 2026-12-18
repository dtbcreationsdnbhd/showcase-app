import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

import { authCookieOptions, getSupabaseEnv } from "@/lib/supabase/env";

type CookieOptions = {
  domain?: string;
  expires?: Date;
  httpOnly?: boolean;
  maxAge?: number;
  path?: string;
  sameSite?: boolean | "lax" | "strict" | "none";
  secure?: boolean;
};

export async function createClient(remember = true) {
  const cookieStore = await cookies();
  const { url, key } = getSupabaseEnv();

  return createServerClient(url, key, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, remember ? options : sessionCookie(options));
          });
        } catch {
          // Called from a Server Component. The proxy refreshes the session cookie.
        }
      },
    },
  });
}

function sessionCookie(options: CookieOptions): CookieOptions {
  const next = { ...options };
  delete next.maxAge;
  delete next.expires;
  return next;
}
