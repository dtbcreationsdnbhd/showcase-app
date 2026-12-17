import assert from "node:assert/strict";
import { test } from "node:test";
import { accountRole, roleOf } from "./roles.ts";

test("admin app metadata is the admin role", () => {
  assert.equal(accountRole({ role: "admin" }), "admin");
});

test("user app metadata is the user role", () => {
  assert.equal(accountRole({ role: "user" }), "user");
});

test("missing or unexpected metadata is neither role", () => {
  assert.equal(accountRole(undefined), null);
  assert.equal(accountRole(null), null);
  assert.equal(accountRole({}), null);
  assert.equal(accountRole({ role: "Admin" }), null);
  assert.equal(accountRole({ role: "staff" }), null);
  assert.equal(accountRole("admin"), null);
});

test("an explicit role wins over the staff email", () => {
  assert.equal(
    roleOf({ email: "ada@internal.invalid", app_metadata: { role: "user" } }),
    "user",
  );
});

test("a staff email with no role is treated as admin", () => {
  assert.equal(roleOf({ email: "Ada@internal.invalid", app_metadata: {} }), "admin");
});

test("any other account with no role is neither", () => {
  assert.equal(roleOf({ email: "ada@gmail.com", app_metadata: {} }), null);
  assert.equal(roleOf(null), null);
});
