"use client";

/** Profile details carried from the profile step to the website builder (session only). */
export type ProfileDraft = { firstName: string; lastName: string; username: string; photo: string | null };
const KEY = "creators:profile-draft";

export function saveProfileDraft(d: ProfileDraft) {
  try { sessionStorage.setItem(KEY, JSON.stringify(d)); } catch { /* ignore */ }
}
export function loadProfileDraft(): ProfileDraft | null {
  try { return JSON.parse(sessionStorage.getItem(KEY) ?? "null"); } catch { return null; }
}
