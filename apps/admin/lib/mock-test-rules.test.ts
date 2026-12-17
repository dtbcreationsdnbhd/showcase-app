import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanQuestionPrompt, filterSubmissions, groupSubmissions, type Submission } from "./mock-test-rules.ts";

test("a question prompt is trimmed", () => {
  assert.deepEqual(cleanQuestionPrompt("  What is HTTP?  "), { ok: true, prompt: "What is HTTP?" });
});

test("an empty question prompt is rejected", () => {
  assert.equal(cleanQuestionPrompt("   ").ok, false);
});

test("a very long question prompt is rejected", () => {
  assert.equal(cleanQuestionPrompt("a".repeat(2001)).ok, false);
});

const questions = [
  { id: "q2", prompt: "Second", sort_order: 2 },
  { id: "q1", prompt: "First", sort_order: 1 },
];

test("answers are grouped per submit in question order, newest submission first", () => {
  const groups = groupSubmissions(
    questions,
    [
      { user_id: "u1", attempt_id: "a1", question_id: "q2", answer: "b", submitted_at: "2026-12-01T10:00:00Z" },
      { user_id: "u1", attempt_id: "a1", question_id: "q1", answer: "a", submitted_at: "2026-12-01T10:00:00Z" },
      { user_id: "u1", attempt_id: "a3", question_id: "q1", answer: "again", submitted_at: "2026-12-03T10:00:00Z" },
      { user_id: "u2", attempt_id: "a2", question_id: "q1", answer: "x", submitted_at: "2026-12-02T10:00:00Z" },
    ],
    new Map([["u1", "one@example.com"]]),
  );

  assert.deepEqual(groups, [
    {
      attemptId: "a3",
      userId: "u1",
      login: "one@example.com",
      submittedAt: "2026-12-03T10:00:00Z",
      items: [{ questionId: "q1", prompt: "First", answer: "again" }],
    },
    {
      attemptId: "a2",
      userId: "u2",
      login: "u2",
      submittedAt: "2026-12-02T10:00:00Z",
      items: [{ questionId: "q1", prompt: "First", answer: "x" }],
    },
    {
      attemptId: "a1",
      userId: "u1",
      login: "one@example.com",
      submittedAt: "2026-12-01T10:00:00Z",
      items: [
        { questionId: "q1", prompt: "First", answer: "a" },
        { questionId: "q2", prompt: "Second", answer: "b" },
      ],
    },
  ]);
});

test("no answers means no groups", () => {
  assert.deepEqual(groupSubmissions(questions, [], new Map()), []);
});

function submission(login: string): Submission {
  return { attemptId: login, userId: login, login, submittedAt: "", items: [] };
}

test("searching answers matches part of the account, ignoring case", () => {
  const list = [submission("kanglin@mdigitalmkt.com"), submission("ada@example.com")];

  assert.deepEqual(
    filterSubmissions(list, "  KANG ").map((item) => item.login),
    ["kanglin@mdigitalmkt.com"],
  );
});

test("a blank answer search keeps every submission", () => {
  const list = [submission("a"), submission("b")];

  assert.equal(filterSubmissions(list, " ").length, 2);
});
