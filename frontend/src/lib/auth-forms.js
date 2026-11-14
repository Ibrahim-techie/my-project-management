import { z } from "zod";
import { normalizeUserName, userNameProblem } from "./username-rules.js";

/*
 * Sign-in and sign-up: the Zod schemas (mirroring the API's validators in
 * src/validators/index.js; username rules come from username-rules.js) and
 * the mapping from API errors to form errors.
 */

// Registration trims the password, then needs at least 6 characters
const PASSWORD_MIN_LENGTH = 6;

const email = z
  .string()
  .trim()
  .min(1, "Enter your email address")
  .pipe(z.email("Enter a valid email address, like name@example.com"));

export const loginSchema = z.object({
  // Email or username, as the API accepts either. Usernames are stored lowercase.
  identifier: z
    .string()
    .trim()
    .min(1, "Enter your email or username")
    .refine((v) => !v.includes("@") || z.email().safeParse(v).success, "Enter a valid email address")
    .transform((v) => (v.includes("@") ? v : v.toLowerCase())),
  // Only presence: sign-in adds no password rules of its own
  password: z.string().min(1, "Enter your password"),
});

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(1, "Enter your full name"),
    userName: z
      .string()
      .superRefine((v, ctx) => {
        const name = normalizeUserName(v);
        const message = name ? userNameProblem(name)?.message : "Choose a username";
        if (message) ctx.addIssue({ code: "custom", message });
      })
      .transform(normalizeUserName),
    email,
    // one check, so an empty password gets one message, not two
    password: z.string().superRefine((v, ctx) => {
      if (!v) ctx.addIssue({ code: "custom", message: "Create a password" });
      else if (v.trim().length < PASSWORD_MIN_LENGTH) ctx.addIssue({ code: "custom", message: `Use at least ${PASSWORD_MIN_LENGTH} characters` });
    }),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
    // check even while other fields still have problems
    when: (payload) => typeof payload.value?.password === "string" && typeof payload.value?.confirmPassword === "string",
  });

export const NETWORK_ERROR = "Can't reach CAMP. Check your connection and try again.";
export const SERVER_ERROR = "Something went wrong on our side. Please try again in a moment.";

/**
 * Field errors the API reported: 422 validation errors ([{ field: message }])
 * and 409 duplicates (reason username_taken / email_taken), as { field: message }.
 */
export function apiFieldErrors(error) {
  const { status, data } = error?.response ?? {};
  const fields = {};
  if (status === 422) {
    for (const entry of data?.errors ?? []) {
      for (const [field, message] of Object.entries(entry ?? {})) {
        if (typeof message === "string") fields[field] ??= message;
      }
    }
  }
  if (status === 409) {
    const reason = data?.errors?.[0]?.reason;
    if (reason === "username_taken") fields.userName = "That username is taken. Pick another one.";
    if (reason === "email_taken") fields.email = "An account with this email already exists. Sign in instead.";
  }
  return fields;
}

/** A form-level message for a failed request; server internals never show */
export function apiErrorMessage(error, fallback = SERVER_ERROR) {
  const res = error?.response;
  if (!res) return NETWORK_ERROR;
  if (res.status >= 500) return fallback;
  return typeof res.data?.message === "string" && res.data.message !== "Validation Error" ? res.data.message : fallback;
}

/**
 * Why sign-in failed. Wrong password and unknown account get the same message,
 * so the form never says which accounts exist. Two cases keep their own
 * message, as the sign-in flow is built around them: an unverified email (the
 * form offers a new link) and an account that only signs in with Google or GitHub.
 */
export function loginFailure(error) {
  const res = error?.response;
  if (!res) return { message: NETWORK_ERROR };
  if (res.status >= 500) return { message: SERVER_ERROR };
  if (res.status === 403) return { type: "unverified", message: "Verify your email before signing in. We can send a new link." };
  const message = res.data?.message;
  if (res.status === 400 && typeof message === "string" && message.startsWith("This account signs in with")) return { message };
  return { message: "Incorrect email, username or password." };
}
