import assert from "node:assert/strict";
import { test } from "node:test";
import { accountTableRows, deleteAccountDecision, pageAccounts, type AccountRow } from "./accounts.ts";

test("a staff email is listed by username as Admin", () => {
  const [row] = accountTableRows([
    {
      id: "1",
      email: "Ada@internal.invalid",
      app_metadata: { role: "admin" },
      created_at: "2026-01-02T00:00:00.000Z",
    },
  ]);

  assert.deepEqual(row, {
    id: "1",
    login: "ada",
    role: "Admin",
    createdAt: "2026-01-02T00:00:00.000Z",
  });
});

test("a website email is listed as User", () => {
  const [row] = accountTableRows([
    {
      id: "2",
      email: "Ada@Example.com",
      app_metadata: { role: "user" },
      created_at: "2026-01-01T00:00:00.000Z",
    },
  ]);

  assert.equal(row?.login, "ada@example.com");
  assert.equal(row?.role, "User");
});

test("an explicit user role wins over the staff email in the table", () => {
  const [row] = accountTableRows([
    {
      id: "3",
      email: "ada@internal.invalid",
      app_metadata: { role: "user" },
      created_at: "2026-01-01T00:00:00.000Z",
    },
  ]);

  assert.equal(row?.login, "ada");
  assert.equal(row?.role, "User");
});

test("newer accounts are listed first", () => {
  const rows = accountTableRows([
    {
      id: "old",
      email: "old@example.com",
      app_metadata: { role: "user" },
      created_at: "2026-01-01T00:00:00.000Z",
    },
    {
      id: "new",
      email: "new@example.com",
      app_metadata: { role: "user" },
      created_at: "2026-03-01T00:00:00.000Z",
    },
  ]);

  assert.deepEqual(
    rows.map((row) => row.id),
    ["new", "old"],
  );
});

const OTHER_ID = "11111111-1111-4111-8111-111111111111";
const SELF_ID = "22222222-2222-4222-8222-222222222222";

test("an admin can delete a different account", () => {
  assert.deepEqual(deleteAccountDecision(SELF_ID, OTHER_ID), { ok: true });
});

test("an admin cannot delete the account they are signed in with", () => {
  const result = deleteAccountDecision(SELF_ID, SELF_ID);
  assert.equal(result.ok, false);
  if (!result.ok) assert.match(result.message, /signed in/i);
});

test("a missing sign-in cannot delete an account", () => {
  assert.equal(deleteAccountDecision(undefined, OTHER_ID).ok, false);
});

test("a blank account id cannot be deleted", () => {
  assert.equal(deleteAccountDecision(SELF_ID, "").ok, false);
});

function accounts(count: number): AccountRow[] {
  return Array.from({ length: count }, (_, index) => ({
    id: String(index + 1),
    login: `user${index + 1}`,
    role: "User" as const,
    createdAt: "",
  }));
}

test("searching matches part of the account, ignoring case", () => {
  const rows: AccountRow[] = [
    { id: "1", login: "kanglin@mdigitalmkt.com", role: "User", createdAt: "" },
    { id: "2", login: "admin01", role: "Admin", createdAt: "" },
  ];

  const result = pageAccounts(rows, { query: "  KANG ", page: 1, pageSize: 10 });

  assert.deepEqual(result.rows.map((row) => row.id), ["1"]);
  assert.equal(result.total, 1);
});

test("a blank search lists every account", () => {
  assert.equal(pageAccounts(accounts(3), { query: "", page: 1, pageSize: 10 }).total, 3);
});

test("the second page holds the accounts after the first page", () => {
  const result = pageAccounts(accounts(12), { query: "", page: 2, pageSize: 10 });

  assert.deepEqual(result.rows.map((row) => row.login), ["user11", "user12"]);
  assert.equal(result.page, 2);
  assert.equal(result.total, 12);
});

test("a page past the end falls back to the last page", () => {
  const result = pageAccounts(accounts(12), { query: "", page: 9, pageSize: 10 });

  assert.equal(result.page, 2);
  assert.equal(result.rows.length, 2);
});

test("an unsupported page size falls back to the default", () => {
  assert.equal(pageAccounts(accounts(30), { query: "", page: 1, pageSize: 7 }).pageSize, 10);
});

test("no match still reports page one", () => {
  const result = pageAccounts(accounts(3), { query: "nobody", page: 4, pageSize: 10 });

  assert.equal(result.page, 1);
  assert.equal(result.total, 0);
  assert.deepEqual(result.rows, []);
});
