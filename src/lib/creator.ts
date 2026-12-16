"use client";

import { useSyncExternalStore } from "react";
import { currentUser } from "./auth";
import { loadProfileDraft } from "./profile-draft";

export type Creator = { name: string; username: string; email: string; initials: string; siteInitials: string };

const FALLBACK: Creator = { name: "Karina Dang", username: "aanya", email: "karinadang.design@gmail.com", initials: "KD", siteInitials: "AK" };

const initialsOf = (s: string) => s.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");

/** Signed-in creator details for the app shell (falls back to the design's sample data). */
function read(): Creator {
  const draft = loadProfileDraft();
  const id = currentUser() ?? "";
  const name = draft ? `${draft.firstName} ${draft.lastName}`.trim() : FALLBACK.name;
  return {
    name,
    username: draft?.username || FALLBACK.username,
    email: id.includes("@") ? id : FALLBACK.email,
    initials: initialsOf(name) || FALLBACK.initials,
    siteInitials: initialsOf(name) || FALLBACK.siteInitials,
  };
}

let cached: Creator | null = null;
const key = (c: Creator) => JSON.stringify(c);
const subscribe = () => () => {};
const getSnapshot = () => {
  const next = read();
  if (!cached || key(cached) !== key(next)) cached = next;
  return cached;
};

export function useCreator(): Creator {
  return useSyncExternalStore(subscribe, getSnapshot, () => FALLBACK);
}
