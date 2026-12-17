export type AccountRole = "admin" | "user";

type Account = {
  email?: string | null;
  app_metadata?: unknown;
} | null;

const STAFF_EMAIL_SUFFIX = "@internal.invalid";

export function accountRole(appMetadata: unknown): AccountRole | null {
  if (!appMetadata || typeof appMetadata !== "object") return null;
  const role = (appMetadata as { role?: unknown }).role;
  if (role === "admin" || role === "user") return role;
  return null;
}

export function roleOf(account: Account): AccountRole | null {
  const explicit = accountRole(account?.app_metadata);
  if (explicit) return explicit;
  const email = account?.email?.trim().toLowerCase() ?? "";
  if (email.endsWith(STAFF_EMAIL_SUFFIX)) return "admin";
  return null;
}
