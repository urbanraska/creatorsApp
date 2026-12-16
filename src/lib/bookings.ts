"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

export type CallKind = "Video" | "Voice";
export type CallRequest = { id: string; name: string; handle: string; note: string; kind: CallKind; minutes: number; price: number; date: string; range: string; respondIn: string; weekday: string; day: number; her: "her" | "his"; since: string; quote: string; message: string; clash?: number };
export type UpcomingCall = { id: string; name: string; kind: CallKind; minutes: number; price: number; range: string; weekday: string; day: number; today?: boolean };

export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const STATS = [
  { label: "Total live streams", value: "1,000", delta: "+12" },
  { label: "Total video calls", value: "1,000", delta: "+12" },
  { label: "Total audio calls", value: "1,000", delta: "+12" },
  { label: "Total bookings", value: "1,000", delta: "+12" },
] as const;

const SEED_REQUESTS: CallRequest[] = [
  { id: "r1", name: "Priya Sharma", handle: "@priya.wellness", note: "First-time booking", kind: "Video", minutes: 30, price: 1500, date: "Thu, Oct 8", range: "4:00 – 4:30 PM", respondIn: "Respond in 22h", weekday: "THU", day: 8, her: "her", since: "Aug 2026", quote: "Excited to chat about my wellness routine — first time booking!", message: "Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.", clash: 1 },
  { id: "r2", name: "Rohan Mehta", handle: "@rohan.lifts", note: "Booked 2 calls before", kind: "Voice", minutes: 15, price: 800, date: "Fri, Oct 9", range: "11:00 – 11:15 AM", respondIn: "Respond in 40h", weekday: "FRI", day: 9, her: "his", since: "Jun 2026", quote: "Quick fitness Q&A, following up on your last reel.", message: "Quick fitness Q&A, following up on your last reel." },
];

const SEED_UPCOMING: UpcomingCall[] = [
  { id: "kabir", name: "Kabir Singh", kind: "Video", minutes: 30, price: 1500, range: "4:00 – 4:30 PM", weekday: "TODAY", day: 5, today: true },
  { id: "u2", name: "Ananya Rao", kind: "Voice", minutes: 15, price: 800, range: "6:00 – 6:15 PM", weekday: "WED", day: 7 },
  { id: "u3", name: "Meera Iyer", kind: "Video", minutes: 30, price: 1500, range: "12:00 – 12:30 PM", weekday: "SAT", day: 10 },
];

/** Requests waiting on the creator + accepted upcoming calls (accepting moves a request into Upcoming). */
export function useBookings() {
  const [requests, setRequests] = useState(SEED_REQUESTS);
  const [upcoming, setUpcoming] = useState(SEED_UPCOMING);

  const accept = useCallback((id: string) => {
    const r = requests.find((x) => x.id === id);
    if (!r) return;
    setRequests((rs) => rs.filter((x) => x.id !== id));
    setUpcoming((us) => [...us, { id: r.id, name: r.name, kind: r.kind, minutes: r.minutes, price: r.price, range: r.range, weekday: r.weekday, day: r.day }].sort((a, b) => a.day - b.day));
  }, [requests]);
  const [lastDeclined, setLastDeclined] = useState<{ request: CallRequest; index: number } | null>(null);
  const decline = useCallback((id: string) => {
    const index = requests.findIndex((x) => x.id === id);
    if (index < 0) return;
    setLastDeclined({ request: requests[index], index });
    setRequests((rs) => rs.filter((x) => x.id !== id));
  }, [requests]);
  /** "Undo" on the decline toast puts the request back where it was. */
  const undoDecline = useCallback(() => {
    if (!lastDeclined) return;
    setRequests((rs) => { const next = [...rs]; next.splice(lastDeclined.index, 0, lastDeclined.request); return next; });
    setLastDeclined(null);
  }, [lastDeclined]);
  const cancelAll = useCallback(() => setUpcoming([]), []);

  return { requests, upcoming, accept, decline, undoDecline, cancelAll };
}

/** Bookings turn "live" once availability has been saved (or a ?call= demo override is used). */
const enabledNow = () => {
  try {
    return localStorage.getItem("creators:availability") !== null || sessionStorage.getItem("creators:call-mode") !== null || new URLSearchParams(window.location.search).has("call");
  } catch {
    return false;
  }
};
export const useBookingsEnabled = () => useSyncExternalStore(() => () => {}, enabledNow, () => false);
