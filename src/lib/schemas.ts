import { z } from "zod";

/** Strip everything but digits; accept "+91 98765 43210", "98765-43210", "919876543210" … */
export const phoneDigits = (v: string) => {
  const d = v.replace(/\D/g, "");
  return d.length === 12 && d.startsWith("91") ? d.slice(2) : d;
};

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

export const emailSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "That email address is too long.")
    .regex(EMAIL_RE, "Please enter a valid email address."),
});

export const phoneSchema = z.object({
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your mobile number.")
    .refine((v) => /^[6-9]\d{9}$/.test(phoneDigits(v)), "Please enter a valid 10-digit mobile number."),
});

export const loginPasswordSchema = z.object({
  password: z.string().min(1, "Please enter your password."),
});

export const PASSWORD_RULE = "Password must be 8+ characters and include a letter, a number, and a symbol.";
export const newPasswordSchema = z.object({
  password: z
    .string()
    .min(1, "Please create a password.")
    .max(128, "Password is too long (128 characters max).")
    .refine(
      (v) => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) && /[^A-Za-z0-9\s]/.test(v) && !/\s/.test(v),
      PASSWORD_RULE,
    ),
});

export const otpSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "Enter the 6-digit code."),
});

const NAME_RE = /^\p{L}[\p{L} '’.-]*$/u;
const RESERVED = ["admin", "root", "support", "help", "api", "www", "settings", "login", "signup"];

const nameField = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `Please enter your ${label}.`)
    .max(50, `${label[0].toUpperCase()}${label.slice(1)} is too long (50 characters max).`)
    .regex(NAME_RE, "Use letters only (spaces, hyphens and apostrophes are fine).");

export const profileSchema = z.object({
  firstName: nameField("first name"),
  lastName: nameField("last name"),
  username: z
    .string()
    .trim()
    .min(1, "Please choose a username.")
    .min(3, "Usernames must be at least 3 characters.")
    .max(30, "Usernames can be 30 characters at most.")
    .regex(/^[a-zA-Z0-9._]+$/, "Use only letters, numbers, dots and underscores.")
    .refine((v) => !/^\.|\.$|\.\./.test(v), "Usernames can't start or end with a dot or have two dots in a row.")
    .refine((v) => !RESERVED.includes(v.toLowerCase()), "This username isn't available."),
});

export type EmailForm = z.infer<typeof emailSchema>;
export type PhoneForm = z.infer<typeof phoneSchema>;
export type LoginPasswordForm = z.infer<typeof loginPasswordSchema>;
export type NewPasswordForm = z.infer<typeof newPasswordSchema>;
export type OtpForm = z.infer<typeof otpSchema>;
export type ProfileForm = z.infer<typeof profileSchema>;

/** Avatar upload rules (PNG/JPG, max 5 MB) */
export const IMAGE_MAX_BYTES = 5 * 1024 * 1024;
export function validateImage(file: File): string | null {
  if (!/^image\/(png|jpe?g)$/.test(file.type)) return "This file type is not supported. Please use a PNG or JPG under 5MB.";
  if (file.size > IMAGE_MAX_BYTES) return "This file is too large. Please use a PNG or JPG under 5MB.";
  if (file.size === 0) return "This file is empty. Please choose another image.";
  return null;
}

const isoDate = z.string().min(1, "Pick a date.").regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a valid date.");
export const unavailableSchema = z
  .object({ from: isoDate, to: z.string().optional(), label: z.string().trim().max(40, "Keep it under 40 characters.").optional() })
  .refine((v) => !v.to || v.to >= v.from, { path: ["to"], message: "The end date can’t be before the start date." });
export type UnavailableForm = z.infer<typeof unavailableSchema>;
