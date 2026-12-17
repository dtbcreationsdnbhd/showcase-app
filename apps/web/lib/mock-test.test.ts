import assert from "node:assert/strict";
import { test } from "node:test";
import { prepareAnswers } from "./mock-test.ts";

const ids = ["q1", "q2"];

test("every question needs a trimmed answer", () => {
  assert.deepEqual(prepareAnswers(ids, { q1: "  yes ", q2: "no" }), {
    ok: true,
    answers: [
      { question_id: "q1", answer: "yes" },
      { question_id: "q2", answer: "no" },
    ],
  });
});

test("a blank or missing answer is rejected", () => {
  assert.deepEqual(prepareAnswers(ids, { q1: "yes", q2: "   " }), { ok: false, reason: "missing" });
  assert.deepEqual(prepareAnswers(ids, { q1: "yes" }), { ok: false, reason: "missing" });
});

test("a very long answer is rejected", () => {
  assert.deepEqual(prepareAnswers(ids, { q1: "a".repeat(5001), q2: "no" }), {
    ok: false,
    reason: "too_long",
  });
});

test("answers for unknown questions are ignored", () => {
  assert.deepEqual(prepareAnswers(["q1"], { q1: "yes", other: "x" }), {
    ok: true,
    answers: [{ question_id: "q1", answer: "yes" }],
  });
});

test("a test with no questions cannot be submitted", () => {
  assert.deepEqual(prepareAnswers([], {}), { ok: false, reason: "empty" });
});
