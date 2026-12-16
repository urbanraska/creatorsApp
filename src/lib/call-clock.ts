"use client";

import { useSyncExternalStore } from "react";

/** The one call the mock account has happening today (Kabir, 4:00 PM). */
export const CURRENT_CALL = { id: "kabir", name: "Kabir Singh", first: "Kabir", kind: "Video" as const, minutes: 30, when: "Today · 4:00 PM" };

export type CallPhase = "none" | "soon" | "live";

const START_KEY = "creators:call-start";
const MODE_KEY = "creators:call-mode";
const NOTIF_KEY = "creators:call-notif";
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

/** `?call=soon|live|none` forces a state for demos / design review (remembered for the session). */
function forcedMode(): string | null {
  try {
    const q = new URLSearchParams(window.location.search).get("call");
    if (q) sessionStorage.setItem(MODE_KEY, q);
    return sessionStorage.getItem(MODE_KEY);
  } catch {
    return null;
  }
}

/** Otherwise the call starts 8 minutes after first visit, so "soon" turns into "live" in real time. */
function startsAt(): number {
  try {
    const raw = localStorage.getItem(START_KEY);
    if (raw) return Number(raw);
    const t = Date.now() + 8 * 60_000;
    localStorage.setItem(START_KEY, String(t));
    return t;
  } catch {
    return Date.now() + 8 * 60_000;
  }
}

type NotifState = { dismissed?: string[]; remindAt?: number; cancelled?: boolean };
const readNotif = (): NotifState => {
  try { return JSON.parse(sessionStorage.getItem(NOTIF_KEY) ?? "{}") as NotifState; } catch { return {}; }
};
const writeNotif = (s: NotifState) => {
  try { sessionStorage.setItem(NOTIF_KEY, JSON.stringify(s)); } catch { /* ignore */ }
  emit();
};

/** "phase:minutes:toastVisible" — a primitive string so useSyncExternalStore can compare snapshots. */
function snapshot(): string {
  const mode = forcedMode();
  const now = Date.now();
  let phase: CallPhase = "none";
  let n = 135; /* "in 2h 15m" while the call is still far off (the mock frames' value) */
  if (mode === "soon") { phase = "soon"; n = 8; }
  else if (mode === "live") { phase = "live"; n = 2; }
  else if (mode !== "none") {
    const d = (startsAt() - now) / 60_000;
    if (d > 0 && d <= 10) { phase = "soon"; n = Math.ceil(d); }
    else if (d <= 0 && d > -CURRENT_CALL.minutes) { phase = "live"; n = Math.floor(-d); }
    else if (d > 10) n = Math.ceil(d);
  }
  const s = readNotif();
  if (s.cancelled) return "none:0:0";
  const show = phase === "soon" ? !s.dismissed?.includes("soon") && now >= (s.remindAt ?? 0) : phase === "live" ? !s.dismissed?.includes("live") : false;
  return `${phase}:${n}:${show ? 1 : 0}`;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const id = setInterval(cb, 15_000);
  return () => { listeners.delete(cb); clearInterval(id); };
}

/** Where today's call stands: not near, starting within 10 min, or live — plus whether its toast should show. */
export function useCallClock() {
  const snap = useSyncExternalStore(subscribe, snapshot, () => "none:0:0");
  const [phase, n, show] = snap.split(":");
  return { phase: phase as CallPhase, minutes: Number(n), showToast: show === "1" };
}

export const dismissCallToast = (phase: CallPhase) => { const s = readNotif(); writeNotif({ ...s, dismissed: [...(s.dismissed ?? []), phase] }); };
export const remindCallLater = () => writeNotif({ ...readNotif(), remindAt: Date.now() + 5 * 60_000 });

/** "8 min" / "2h 15m" */
export const formatWait = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ""}`);
/** Cancelling all upcoming calls also silences today's call notifications. */
export const cancelCurrentCall = () => writeNotif({ ...readNotif(), cancelled: true });
