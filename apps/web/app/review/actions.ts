"use server";

import { redirect } from "next/navigation";
import { getLocale } from "@/lib/get-locale";
import { withLocale } from "@/lib/locale";
import { mockTestTable, prepareAnswers } from "@/lib/mock-test";
import { roleOf } from "@/lib/roles";
import { createClient } from "@/lib/supabase/server";

export async function signOutAccount() {
  const locale = await getLocale();
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect(withLocale("/login", locale));
}

export type SubmitTestResult = "ok" | "forbidden" | "empty" | "missing" | "too_long" | "error";

export async function submitTest(input: Record<string, string>): Promise<SubmitTestResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || roleOf(user) !== "user") return "forbidden";

  const { data: questions, error: questionError } = await supabase
    .from(mockTestTable("questions"))
    .select("id");
  if (questionError) return "error";

  const prepared = prepareAnswers(
    (questions ?? []).map((question) => question.id as string),
    input,
  );
  if (!prepared.ok) return prepared.reason;

  const attemptId = crypto.randomUUID();
  const { error } = await supabase.from(mockTestTable("answers")).insert(
    prepared.answers.map((answer) => ({
      ...answer,
      user_id: user.id,
      attempt_id: attemptId,
    })),
  );
  if (error) return "error";

  return "ok";
}
