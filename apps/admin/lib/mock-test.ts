import { listAccounts } from "@/lib/accounts";
import { groupSubmissions, type Submission, type TestAnswer, type TestQuestion } from "@/lib/mock-test-rules";
import { createClient } from "@/lib/supabase/server";

export type { Submission, TestQuestion } from "@/lib/mock-test-rules";

export function mockTestTable(kind: "questions" | "answers") {
  const prefix = process.env.NEXT_PUBLIC_PROJECT_TABLE === "production_projects" ? "production" : "staging";
  return `${prefix}_test_${kind}` as const;
}

const MISSING_TABLE =
  "Mock test tables are not in the database yet. Run apps/web/supabase/schema.sql in the Supabase SQL editor, then reload this page.";

export async function getMockTest(): Promise<
  | { ok: true; questions: TestQuestion[]; submissions: Submission[]; notice: string | null }
  | { ok: false; message: string }
> {
  const supabase = await createClient();
  const [questionsResult, answersResult, accounts] = await Promise.all([
    supabase
      .from(mockTestTable("questions"))
      .select("id, prompt, sort_order")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
    supabase.from(mockTestTable("answers")).select("user_id, attempt_id, question_id, answer, submitted_at"),
    listAccounts(),
  ]);

  if (questionsResult.error || answersResult.error) return { ok: false, message: MISSING_TABLE };

  const questions = (questionsResult.data ?? []) as TestQuestion[];
  const logins = new Map(accounts.ok ? accounts.rows.map((row) => [row.id, row.login]) : []);

  return {
    ok: true,
    questions,
    submissions: groupSubmissions(questions, (answersResult.data ?? []) as TestAnswer[], logins),
    notice: accounts.ok ? null : `${accounts.message} Answers are listed by account ID.`,
  };
}
