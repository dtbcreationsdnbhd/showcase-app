"use server";

import { redirect } from "next/navigation";

import { usernameToEmail } from "@/lib/auth";
import { roleOf } from "@/lib/roles";
import { createClient } from "@/lib/supabase/server";

export async function signIn(formData: FormData) {
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");
  const email = usernameToEmail(username);

  if (!email || password.length === 0) {
    redirect("/login?notice=invalid");
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    redirect("/login?notice=invalid");
  }

  if (roleOf(data.user) !== "admin") {
    await supabase.auth.signOut({ scope: "local" });
    redirect("/login?notice=forbidden");
  }

  redirect("/?notice=signed-in");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login?notice=signed-out");
}
