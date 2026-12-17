"use server";

import { revalidatePath } from "next/cache";

import { mockTestTable } from "@/lib/mock-test";
import { cleanQuestionPrompt } from "@/lib/mock-test-rules";
import { roleOf } from "@/lib/roles";
import { createClient } from "@/lib/supabase/server";

type ActionResult = { ok: true; message: string } | { ok: false; message: string };

async function adminClient() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return roleOf(user) === "admin" ? supabase : null;
}

export async function addQuestion(formData: FormData): Promise<ActionResult> {
  const cleaned = cleanQuestionPrompt(String(formData.get("prompt") ?? ""));
  if (!cleaned.ok) return cleaned;

  const supabase = await adminClient();
  if (!supabase) return { ok: false, message: "Admin access is required." };

  const { data: last, error: lastError } = await supabase
    .from(mockTestTable("questions"))
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (lastError) return { ok: false, message: "Could not add this question." };

  const { error } = await supabase
    .from(mockTestTable("questions"))
    .insert({ prompt: cleaned.prompt, sort_order: (last?.sort_order ?? 0) + 1 });
  if (error) return { ok: false, message: "Could not add this question." };

  revalidatePath("/mock-test");
  return { ok: true, message: "Question added" };
}

export async function deleteQuestion(id: string): Promise<ActionResult> {
  const supabase = await adminClient();
  if (!supabase) return { ok: false, message: "Admin access is required." };

  const { error } = await supabase.from(mockTestTable("questions")).delete().eq("id", id);
  if (error) return { ok: false, message: "Could not delete this question." };

  revalidatePath("/mock-test");
  return { ok: true, message: "Question deleted" };
}
