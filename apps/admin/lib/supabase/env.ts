/** Kept apart from the website. Both run on localhost and would otherwise share one cookie. */
export const authCookieOptions = { name: "sb-admin-auth-token" } as const;

export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Check apps/admin/.env.",
    );
  }

  return { url, key };
}
