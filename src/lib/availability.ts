"use client";

import { useCallback, useState } from "react";

export type Slot = { start: number; end: number }; // minutes from midnight
export type Day = { name: string; enabled: boolean; slots: Slot[] };
export type Unavailable = { id: string; from: string; to: string; label: string }; // ISO dates
export type Rules = { breakMin: number; noticeHours: number; aheadDays: number };
export type Availability = { days: Day[]; timezone: string; unavailable: Unavailable[]; rules: Rules };

const h = (hour: number, min = 0): number => hour * 60 + min;

export const RECOMMENDED_RULES: Rules = { breakMin: 15, noticeHours: 24, aheadDays: 30 };
export const BREAK_OPTIONS = [0, 5, 10, 15, 30, 45, 60];
export const NOTICE_OPTIONS = [1, 2, 6, 12, 24, 48, 72];
export const AHEAD_OPTIONS = [7, 14, 30, 60, 90];
export const TIMEZONES = ["Asia/Kolkata (IST)", "Asia/Dubai (GST)", "Europe/London (GMT)", "America/New_York (EST)", "America/Los_Angeles (PST)", "Australia/Sydney (AEDT)"];
export const MAX_SLOTS = 3;
export const SLOT_STEP = 30;

export const DEFAULT_AVAILABILITY: Availability = {
  timezone: TIMEZONES[0],
  days: [
    { name: "Monday", enabled: true, slots: [{ start: h(10), end: h(13) }, { start: h(15), end: h(18) }] },
    { name: "Tuesday", enabled: true, slots: [{ start: h(10), end: h(13) }, { start: h(14), end: h(18) }] },
    { name: "Wednesday", enabled: true, slots: [{ start: h(10), end: h(18) }] },
    { name: "Thursday", enabled: true, slots: [{ start: h(11), end: h(13) }, { start: h(14), end: h(18) }] },
    { name: "Friday", enabled: true, slots: [{ start: h(10), end: h(16) }] },
    { name: "Saturday", enabled: true, slots: [{ start: h(11), end: h(14) }] },
    { name: "Sunday", enabled: false, slots: [] },
  ],
  unavailable: [{ id: "seed", from: "2026-10-15", to: "2026-10-18", label: "Travelling" }],
  rules: RECOMMENDED_RULES,
};

/** 600 → "10:00 AM" */
export function formatTime(min: number) {
  const hr = Math.floor(min / 60);
  const m = min % 60;
  const suffix = hr >= 12 && hr < 24 ? "PM" : "AM";
  const h12 = hr % 12 === 0 ? 12 : hr % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "10:00 AM – 1:00 PM"; the first meridiem is dropped when both ends share it ("3:00 – 6:00 PM"). */
export function formatRange({ start, end }: Slot) {
  const a = formatTime(start);
  const b = formatTime(end);
  return a.slice(-2) === b.slice(-2) ? `${a.slice(0, -3)} – ${b}` : `${a} – ${b}`;
}

/** Start times 6:00 AM–11:30 PM, end times 6:30 AM–midnight (every 30 min). */
export const timeOptions = (from: number, to: number) => Array.from({ length: Math.floor((to - from) / SLOT_STEP) + 1 }, (_, i) => from + i * SLOT_STEP);

/** Next free slot after the day's last range (default 2 h, or 9 AM–11 AM on an empty day). */
export function nextSlot(day: Day): Slot | null {
  const lastEnd = day.slots.reduce((m, x) => Math.max(m, x.end), 0);
  let start = lastEnd ? lastEnd + 60 : h(9);
  if (start > 1410) start = lastEnd + SLOT_STEP;
  if (start > 1410) return null;
  const end = Math.min(start + 120, h(24));
  return end - start >= SLOT_STEP ? { start, end } : null;
}

export function slotsOverlap(slots: Slot[]) {
  const sorted = [...slots].sort((a, b) => a.start - b.start);
  return sorted.some((s, i) => i > 0 && s.start < sorted[i - 1].end);
}

export function formatUnavailable({ from, to }: Unavailable) {
  const a = new Date(`${from}T00:00:00`);
  const b = new Date(`${to}T00:00:00`);
  const month = a.toLocaleString("en", { month: "short" }).toUpperCase();
  const range = from === to ? `${a.getDate()}` : a.getMonth() === b.getMonth() ? `${a.getDate()}–${b.getDate()}` : `${a.getDate()} ${month} – ${b.getDate()} ${b.toLocaleString("en", { month: "short" }).toUpperCase()}`;
  return { month, range };
}

// ---- dates (ISO yyyy-mm-dd) ----
/** Mock "today" matching the Figma frames (swap for toIso(new Date()) when going live). */
export const TODAY = "2026-10-12";
export const toIso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const fromIso = (s: string) => new Date(`${s}T00:00:00`);
export function datesBetween(from: string, to: string) {
  const out: string[] = [];
  for (const d = fromIso(from); toIso(d) <= to; d.setDate(d.getDate() + 1)) out.push(toIso(d));
  return out;
}
export const blockedDates = (items: Unavailable[]) => new Set(items.flatMap((u) => datesBetween(u.from, u.to)));
/** "Tue, Oct 20" */
export const formatDay = (iso: string) => fromIso(iso).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

export type BookedCall = { id: string; name: string; date: string; time: string; kind: "Voice" | "Video" };
export const BOOKED_CALLS: BookedCall[] = [
  { id: "b1", name: "Ananya Rao", date: "2026-10-21", time: "6:00 PM", kind: "Voice" },
  { id: "b2", name: "Mamaearth", date: "2026-10-22", time: "2:00 PM", kind: "Video" },
  { id: "b3", name: "Nykaa", date: "2026-11-04", time: "11:00 AM", kind: "Video" },
];
export const bookedCallsIn = (from: string, to: string) => BOOKED_CALLS.filter((c) => c.date >= from && c.date <= to).sort((a, b) => a.date.localeCompare(b.date));

const KEY = "creators:availability";
const load = (): Availability => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Availability) : DEFAULT_AVAILABILITY;
  } catch {
    return DEFAULT_AVAILABILITY;
  }
};

/** Editable availability with a saved snapshot, so the Save button knows when something changed. */
export function useAvailability() {
  const [saved, setSaved] = useState<Availability>(() => (typeof window === "undefined" ? DEFAULT_AVAILABILITY : load()));
  const [draft, setDraft] = useState<Availability>(saved);
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  const update = useCallback((fn: (a: Availability) => Availability) => setDraft(fn), []);
  const discard = useCallback(() => setDraft(saved), [saved]);
  const save = useCallback(async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 700)); // stands in for the API call
    try { localStorage.setItem(KEY, JSON.stringify(draft)); } catch { /* ignore */ }
    setSaved(draft);
    setSaving(false);
  }, [draft]);

  return { draft, update, save, discard, dirty, saving };
}
