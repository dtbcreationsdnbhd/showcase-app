import assert from "node:assert/strict";
import { test } from "node:test";
import { accountCreateError, prepareAccount } from "./create-account.ts";

test("an admin username becomes a staff email with the admin role", () => {
  const result = prepareAccount({
    role: "admin",
    username: "Ada",
    email: "",
    password: "secret1",
  });

  assert.deepEqual(result, {
    ok: true,
    account: {
      email: "ada@internal.invalid",
      password: "secret1",
      role: "admin",
      login: "ada",
    },
  });
});

test("a website user keeps their email and the user role", () => {
  const result = prepareAccount({
    role: "user",
    username: "",
    email: "Ada@Example.com",
    password: "secret1",
  });

  assert.deepEqual(result, {
    ok: true,
    account: {
      email: "ada@example.com",
      password: "secret1",
      role: "user",
      login: "ada@example.com",
    },
  });
});

test("a website account cannot use the staff email domain", () => {
  const result = prepareAccount({
    role: "user",
    username: "",
    email: "ada@internal.invalid",
    password: "secret1",
  });

  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.match(result.message, /real email/i);
  }
});

test("a short password is rejected", () => {
  const result = prepareAccount({
    role: "admin",
    username: "ada",
    email: "",
    password: "short",
  });

  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.match(result.message, /6/);
  }
});

test("an invalid username is rejected", () => {
  const result = prepareAccount({
    role: "admin",
    username: "Ada Smith",
    email: "",
    password: "secret1",
  });

  assert.equal(result.ok, false);
});

test("an invalid email is rejected", () => {
  const result = prepareAccount({
    role: "user",
    username: "",
    email: "not-an-email",
    password: "secret1",
  });

  assert.equal(result.ok, false);
});

test("a duplicate admin username says the username is taken", () => {
  assert.equal(
    accountCreateError("admin", {
      code: "email_exists",
      message: "A user with this email address has already been registered",
    }),
    "This username is already taken.",
  );
});

test("a duplicate website email says the email is taken", () => {
  assert.equal(
    accountCreateError("user", {
      message: "A user with this email address has already been registered",
    }),
    "This email is already taken.",
  );
});

test("any other create failure stays generic", () => {
  assert.equal(
    accountCreateError("user", { message: "Database error creating user" }),
    "Could not create this account.",
  );
});

test("an unknown role is rejected", () => {
  const result = prepareAccount({
    role: "staff",
    username: "ada",
    email: "ada@example.com",
    password: "secret1",
  });

  assert.equal(result.ok, false);
});
