"use client";

import { useMemo, useState } from "react";
import { blockedDates, fromIso, toIso, type Unavailable } from "@/lib/availability";
import { cn, Glyph } from "../ui";

const WEEK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const short = (iso: string) => fromIso(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

/** Month grid for picking one day or a range (click start, click end). Past and already-blocked days are disabled. */
export default function DateRangeCalendar({ from, to, blocked, today, onChange }: { from: string; to: string; blocked: Unavailable[]; today: string; onChange: (from: string, to: string) => void }) {
  const t = fromIso(today);
  const [view, setView] = useState({ y: t.getFullYear(), m: t.getMonth() });
  const blockedSet = useMemo(() => blockedDates(blocked), [blocked]);
  const end = to || from;

  const lead = (new Date(view.y, view.m, 1).getDay() + 6) % 7;
  const count = new Date(view.y, view.m + 1, 0).getDate();
  const cells = [...Array<null>(lead).fill(null), ...Array.from({ length: count }, (_, i) => toIso(new Date(view.y, view.m, i + 1)))];
  const monthStart = toIso(new Date(view.y, view.m, 1));
  const monthEnd = toIso(new Date(view.y, view.m, count));
  const atFirst = view.y === t.getFullYear() && view.m === t.getMonth();
  const move = (d: number) => setView((v) => { const n = new Date(v.y, v.m + d, 1); return { y: n.getFullYear(), m: n.getMonth() }; });

  const pick = (iso: string) => {
    if (!from || to) return onChange(iso, "");
    if (iso < from) return onChange(iso, "");
    const crosses = [...blockedSet].some((b) => b > from && b <= iso);
    onChange(crosses ? iso : from, crosses ? "" : iso);
  };

  const notes = blocked
    .filter((u) => u.from <= monthEnd && u.to >= monthStart)
    .map((u) => `${u.from === u.to ? short(u.from) : `${short(u.from)}–${fromIso(u.to).getDate()}`} is already unavailable (${u.label})`);

  return (
    <div className="rounded-[14px] border border-line p-4">
      <div className="flex items-center justify-between">
        <button type="button" aria-label="Previous month" disabled={atFirst} onClick={() => move(-1)} className="flex size-7 items-center justify-center text-ink-2 disabled:opacity-30"><Glyph name="chevronLeft" size={15} /></button>
        <p aria-live="polite" className="text-[14.5px] font-semibold text-btn-dark">{new Date(view.y, view.m, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
        <button type="button" aria-label="Next month" onClick={() => move(1)} className="flex size-7 items-center justify-center text-ink-2"><Glyph name="chevronRight" size={15} /></button>
      </div>
      <div className="mt-3 grid grid-cols-7 text-center text-[12.5px] text-ink-3">
        {WEEK.map((w) => <span key={w}>{w}</span>)}
      </div>
      <div className="mt-2.5 grid grid-cols-7 gap-y-[7px]">
        {cells.map((iso, i) => {
          if (!iso) return <span key={`e${i}`} />;
          const off = iso < today || blockedSet.has(iso);
          const edge = !!from && (iso === from || iso === end);
          const mid = !!from && iso > from && iso < end;
          return (
            <button
              key={iso}
              type="button"
              disabled={off}
              aria-pressed={edge || mid}
              aria-label={fromIso(iso).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
              onClick={() => pick(iso)}
              className={cn("h-[35px] text-[14px] font-medium", off && "cursor-default text-btn-disabled-text", edge && "bg-btn-dark text-white", edge && (from === end ? "rounded-[10px]" : iso === from ? "rounded-l-[10px]" : "rounded-r-[10px]"), mid && "bg-line text-ink", !off && !edge && !mid && "rounded-[10px] text-ink hover:bg-sidebar")}
            >
              {Number(iso.slice(8))}
            </button>
          );
        })}
      </div>
      {notes.length > 0 && <p className="mt-3 text-[12px] leading-4 text-ink-3">{notes.join("; ")}</p>}
    </div>
  );
}
