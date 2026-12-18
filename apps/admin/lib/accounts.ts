import { emailToUsername } from "./auth";
import { roleOf } from "./roles";
import { createServiceClient } from "./supabase/service";
import { USER_PAGE_SIZE, isUserPageSize } from "./user-filters";

export type AccountRow = {
  id: string;
  login: string;
  role: "Admin" | "User" | "—";
  createdAt: string;
};

type ListedUser = {
  id: string;
  email?: string | null;
  app_metadata?: unknown;
  created_at?: string | null;
};

export function accountTableRows(users: ListedUser[]): AccountRow[] {
  return users
    .map((user) => {
      const email = user.email?.trim().toLowerCase() ?? "";
      const role = roleOf({ email, app_metadata: user.app_metadata });
      return {
        id: user.id,
        login: emailToUsername(email) ?? (email || "—"),
        role: role === "admin" ? ("Admin" as const) : role === "user" ? ("User" as const) : ("—" as const),
        createdAt: user.created_at ?? "",
      };
    })
    .sort((left, right) => {
      if (left.createdAt === right.createdAt) return left.login.localeCompare(right.login);
      return left.createdAt < right.createdAt ? 1 : -1;
    });
}

export function pageAccounts(
  rows: AccountRow[],
  { query, page, pageSize }: { query: string; page: number; pageSize: number },
) {
  const needle = query.trim().toLowerCase();
  const matched = needle
    ? rows.filter((row) => row.login.toLowerCase().includes(needle))
    : rows;
  const size = isUserPageSize(pageSize) ? pageSize : USER_PAGE_SIZE;
  const pageCount = Math.max(1, Math.ceil(matched.length / size));
  const safePage = Math.min(Math.max(1, page), pageCount);
  const start = (safePage - 1) * size;

  return {
    rows: matched.slice(start, start + size),
    total: matched.length,
    page: safePage,
    pageSize: size,
  };
}

const ACCOUNT_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function deleteAccountDecision(
  currentUserId: string | undefined,
  targetId: string,
): { ok: true } | { ok: false; message: string } {
  if (!ACCOUNT_ID.test(targetId)) {
    return { ok: false, message: "Could not delete this account." };
  }
  if (!currentUserId) {
    return { ok: false, message: "Sign in to delete an account." };
  }
  if (currentUserId === targetId) {
    return { ok: false, message: "You can't delete the account you're signed in with." };
  }
  return { ok: true };
}

const PAGE_SIZE = 200;
const MAX_PAGES = 20;

export async function listAccounts(): Promise<
  { ok: true; rows: AccountRow[] } | { ok: false; message: string }
> {
  let service;
  try {
    service = createServiceClient();
  } catch {
    return {
      ok: false,
      message: "Add SUPABASE_SERVICE_ROLE_KEY on the admin server to load accounts.",
    };
  }

  try {
    const users: ListedUser[] = [];
    for (let page = 1; page <= MAX_PAGES; page += 1) {
      const { data, error } = await service.auth.admin.listUsers({
        page,
        perPage: PAGE_SIZE,
      });
      if (error) return { ok: false, message: "Could not load accounts." };
      users.push(...data.users);
      if (data.users.length < PAGE_SIZE) break;
    }
    return { ok: true, rows: accountTableRows(users) };
  } catch {
    return { ok: false, message: "Could not load accounts." };
  }
}
