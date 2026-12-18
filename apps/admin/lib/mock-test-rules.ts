const MAX_PROMPT_LENGTH = 2000;

export type TestQuestion = {
  id: string;
  prompt: string;
  sort_order: number;
};

export type TestAnswer = {
  user_id: string;
  attempt_id: string;
  question_id: string;
  answer: string;
  submitted_at: string;
};

export type Submission = {
  attemptId: string;
  userId: string;
  login: string;
  submittedAt: string;
  items: { questionId: string; prompt: string; answer: string }[];
};

export function filterSubmissions(submissions: Submission[], query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return submissions;
  return submissions.filter((submission) => submission.login.toLowerCase().includes(needle));
}

export function cleanQuestionPrompt(
  value: string,
): { ok: true; prompt: string } | { ok: false; message: string } {
  const prompt = value.trim();
  if (!prompt) return { ok: false, message: "Enter a question." };
  if (prompt.length > MAX_PROMPT_LENGTH) {
    return { ok: false, message: `Keep the question under ${MAX_PROMPT_LENGTH} characters.` };
  }
  return { ok: true, prompt };
}

export function groupSubmissions(
  questions: TestQuestion[],
  answers: TestAnswer[],
  logins: Map<string, string>,
): Submission[] {
  const order = [...questions].sort((left, right) => left.sort_order - right.sort_order);
  const byAttempt = new Map<string, TestAnswer[]>();
  for (const answer of answers) {
    const list = byAttempt.get(answer.attempt_id) ?? [];
    list.push(answer);
    byAttempt.set(answer.attempt_id, list);
  }

  return [...byAttempt.entries()]
    .map(([attemptId, list]) => {
      const byQuestion = new Map(list.map((answer) => [answer.question_id, answer.answer]));
      const userId = list[0]?.user_id ?? "";
      return {
        attemptId,
        userId,
        login: logins.get(userId) ?? userId,
        submittedAt: list.reduce(
          (latest, answer) => (answer.submitted_at > latest ? answer.submitted_at : latest),
          "",
        ),
        items: order
          .filter((question) => byQuestion.has(question.id))
          .map((question) => ({
            questionId: question.id,
            prompt: question.prompt,
            answer: byQuestion.get(question.id) ?? "",
          })),
      };
    })
    .sort((left, right) => (left.submittedAt < right.submittedAt ? 1 : -1));
}
