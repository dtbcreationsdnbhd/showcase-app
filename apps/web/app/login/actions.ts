"use server";

import { verifyRecaptcha } from "@/lib/recaptcha";
import { roleOf } from "@/lib/roles";
import { createClient } from "@/lib/supabase/server";

export async function signInAccount(input: {
  email: string;
  password: string;
  token: string;
  remember: boolean;
}): Promise<"ok" | "captcha" | "invalid" | "forbidden"> {
  const email = input.email.trim();
  if (!email || input.password.length === 0) return "invalid";

  const captchaOk = await verifyRecaptcha(input.token);
  if (!captchaOk) return "captcha";

  const supabase = await createClient(input.remember);
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: input.password,
  });

  if (error) return "invalid";
  if (roleOf(data.user) === "user") return "ok";

  await supabase.auth.signOut({ scope: "local" });
  return "forbidden";
}
