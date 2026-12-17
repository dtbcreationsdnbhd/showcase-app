"use server";

import { revalidatePath } from "next/cache";

import { deleteAccountDecision } from "@/lib/accounts";
import { accountCreateError, prepareAccount } from "@/lib/create-account";
import { roleOf } from "@/lib/roles";
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";

type ActionResult = { ok: true; message: string } | { ok: false; message: string };

export async function createAccount(formData: FormData): Promise<ActionResult> {
  const prepared = prepareAccount({
    role: String(formData.get("role") ?? ""),
    username: String(formData.get("username") ?? ""),
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });

  if (!prepared.ok) return prepared;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (roleOf(user) !== "admin") {
    return { ok: false, message: "Admin access is required." };
  }

  let service;
  try {
    service = createServiceClient();
  } catch {
    return {
      ok: false,
      message: "Account creation is not configured. Add SUPABASE_SERVICE_ROLE_KEY on the admin server.",
    };
  }

  try {
    const { error } = await service.auth.admin.createUser({
      email: prepared.account.email,
      password: prepared.account.password,
      email_confirm: true,
      app_metadata: { role: prepared.account.role },
    });

    if (error) {
      return { ok: false, message: accountCreateError(prepared.account.role, error) };
    }
  } catch {
    return { ok: false, message: "Could not create this account." };
  }

  const { login, role } = prepared.account;
  const message =
    role === "admin"
      ? `Created ${login}. They sign in to the admin site with that username.`
      : `Created ${login}. They sign in to the website with that email.`;

  return { ok: true, message };
}

export async function deleteAccount(id: string): Promise<ActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (roleOf(user) !== "admin") {
    return { ok: false, message: "Admin access is required." };
  }

  const decision = deleteAccountDecision(user?.id, id);
  if (!decision.ok) return decision;

  let service;
  try {
    service = createServiceClient();
  } catch {
    return {
      ok: false,
      message: "Account deletion is not configured. Add SUPABASE_SERVICE_ROLE_KEY on the admin server.",
    };
  }

  try {
    const { error } = await service.auth.admin.deleteUser(id);
    if (error) return { ok: false, message: "Could not delete this account." };
  } catch {
    return { ok: false, message: "Could not delete this account." };
  }

  revalidatePath("/users");
  return { ok: true, message: "Account deleted" };
}
