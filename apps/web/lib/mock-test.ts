const MAX_ANSWER_LENGTH = 5000;

export type PreparedAnswer = { question_id: string; answer: string };

export function prepareAnswers(
  questionIds: string[],
  input: Record<string, string>,
):
  | { ok: true; answers: PreparedAnswer[] }
  | { ok: false; reason: "empty" | "missing" | "too_long" } {
  if (questionIds.length === 0) return { ok: false, reason: "empty" };

  const answers: PreparedAnswer[] = [];
  for (const id of questionIds) {
    const answer = (input[id] ?? "").trim();
    if (!answer) return { ok: false, reason: "missing" };
    if (answer.length > MAX_ANSWER_LENGTH) return { ok: false, reason: "too_long" };
    answers.push({ question_id: id, answer });
  }
  return { ok: true, answers };
}

export function mockTestTable(kind: "questions" | "answers") {
  const prefix = process.env.NEXT_PUBLIC_PROJECT_TABLE === "production_projects" ? "production" : "staging";
  return `${prefix}_test_${kind}` as const;
}
