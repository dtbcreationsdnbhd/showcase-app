"use server";

import { redirect } from "next/navigation";
import { getLocale } from "@/lib/get-locale";
import { withLocale } from "@/lib/locale";
import { createClient } from "@/lib/supabase/server";

export async function signOutAccount() {
  const locale = await getLocale();
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect(withLocale("/login", locale));
}
