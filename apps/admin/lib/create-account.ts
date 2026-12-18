import { usernameToEmail } from "./auth";

const MIN_PASSWORD_LENGTH = 6;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STAFF_EMAIL_DOMAIN = "internal.invalid";

export type PreparedAccount = {
  email: string;
  password: string;
  role: "admin" | "user";
  login: string;
};

export function accountCreateError(
  role: PreparedAccount["role"],
  error: { message: string; code?: string },
): string {
  const code = error.code ?? "";
  const message = error.message.toLowerCase();
  const duplicate =
    code === "email_exists" ||
    code === "user_already_exists" ||
    message.includes("already");

  if (duplicate) {
    return role === "admin" ? "This username is already taken." : "This email is already taken.";
  }

  return "Could not create this account.";
}

export function prepareAccount(input: {
  role: string;
  username: string;
  email: string;
  password: string;
}): { ok: true; account: PreparedAccount } | { ok: false; message: string } {
  if (input.password.length < MIN_PASSWORD_LENGTH) {
    return { ok: false, message: "Password must be at least 6 characters." };
  }

  if (input.role === "admin") {
    const email = usernameToEmail(input.username);
    if (!email) {
      return {
        ok: false,
        message: "Enter a username using letters, numbers, dots, underscores, or hyphens.",
      };
    }
    return {
      ok: true,
      account: {
        email,
        password: input.password,
        role: "admin",
        login: email.slice(0, -(STAFF_EMAIL_DOMAIN.length + 1)),
      },
    };
  }

  if (input.role === "user") {
    const email = input.email.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(email)) {
      return { ok: false, message: "Enter a valid email address." };
    }
    if (email.endsWith(`@${STAFF_EMAIL_DOMAIN}`)) {
      return { ok: false, message: "Website accounts use a real email address." };
    }
    return {
      ok: true,
      account: {
        email,
        password: input.password,
        role: "user",
        login: email,
      },
    };
  }

  return { ok: false, message: "Choose Admin or User." };
}
