"use client";

import { useState } from "react";
import { SLOT_STEP, timeOptions, type Slot } from "@/lib/availability";
import { Glyph } from "../ui";
import TimeSelect from "./TimeSelect";

/** Inline "start – end ✓ ✕" editor that opens under a day's time ranges (add or edit). */
export default function InlineTimeEditor({ initial, others, label, onConfirm, onCancel, onRemove }: { initial: Slot; others: Slot[]; label: string; onConfirm: (s: Slot) => void; onCancel: () => void; onRemove?: () => void }) {
  const [start, setStart] = useState(initial.start);
  const [end, setEnd] = useState(initial.end);
  const clash = (s: number, e: number) => others.some((o) => s < o.end && e > o.start);

  const startOptions = timeOptions(360, 1410).map((t) => ({ value: t, disabled: others.some((o) => t >= o.start && t <= o.end) }));
  const endOptions = timeOptions(start + SLOT_STEP, 1440).map((t) => ({ value: t, disabled: clash(start, t) }));
  const valid = end > start && !clash(start, end) && !startOptions.find((o) => o.value === start)?.disabled;

  const pickStart = (t: number) => {
    setStart(t);
    if (end <= t || clash(t, end)) setEnd([t + 60, t + SLOT_STEP].find((e) => e <= 1440 && !clash(t, e)) ?? t + SLOT_STEP);
  };

  return (
    <div role="group" aria-label={label} className="flex w-fit max-w-full flex-wrap items-center gap-1.5 rounded-[10px] bg-sidebar p-[5px]">
      <TimeSelect label="Start time" value={start} options={startOptions} onChange={pickStart} />
      <span className="text-[13px] text-ink-3" aria-hidden>–</span>
      <TimeSelect label="End time" value={end} options={endOptions} onChange={setEnd} />
      <button type="button" aria-label="Save time range" disabled={!valid} onClick={() => onConfirm({ start, end })} className="flex size-7 items-center justify-center rounded-md bg-btn-dark text-white disabled:bg-btn-disabled disabled:text-btn-disabled-text">
        <Glyph name="check" size={14} />
      </button>
      <button type="button" aria-label="Cancel" onClick={onCancel} className="flex size-7 items-center justify-center rounded-md bg-line text-ink-2">
        <Glyph name="close" size={13} />
      </button>
      {onRemove && (
        <button type="button" onClick={onRemove} className="px-2 text-[12.5px] font-medium text-danger-text">Remove</button>
      )}
    </div>
  );
}
