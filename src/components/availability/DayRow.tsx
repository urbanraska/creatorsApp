"use client";

import { useState } from "react";
import { MAX_SLOTS, nextSlot, type Day, type Slot } from "@/lib/availability";
import { Checkbox, Glyph, Text } from "../ui";
import CopyHoursPopover from "./CopyHoursPopover";
import InlineTimeEditor from "./InlineTimeEditor";
import TimeRangePill from "./TimeRangePill";

type Edit = { index: number | null; slot: Slot }; // index null = adding a new range

export default function DayRow({ day, days, onToggle, onSlots, onCopyTo }: { day: Day; days: Day[]; onToggle: (v: boolean) => void; onSlots: (s: Slot[]) => void; onCopyTo: (names: string[]) => void }) {
  const [edit, setEdit] = useState<Edit | null>(null);
  const editing = day.enabled ? edit : null;
  const room = day.slots.length < MAX_SLOTS ? nextSlot(day) : null;

  const commit = (slot: Slot) => {
    if (!editing) return;
    const next = editing.index === null ? [...day.slots, slot] : day.slots.map((s, i) => (i === editing.index ? slot : s));
    onSlots(next.sort((a, b) => a.start - b.start));
    setEdit(null);
  };

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line py-3 last:border-b-0 last:pb-0">
      <div className="flex min-w-0 flex-1 items-center gap-4 sm:w-[136px] sm:flex-none sm:shrink-0">
        <Checkbox checked={day.enabled} onChange={(v) => { setEdit(null); onToggle(v); }} label={`${day.name} available`} />
        <Text variant="smallStrong" tone={day.enabled ? "ink" : "tertiary"} className="text-[14px] font-semibold">{day.name}</Text>
      </div>

      <div className="order-3 flex w-full min-w-0 flex-col gap-[9px] sm:order-none sm:w-auto sm:flex-1">
        {day.enabled ? (
          <>
            <div className="flex flex-wrap items-center gap-[9px]">
              {day.slots.map((s, i) => (
                <TimeRangePill key={`${s.start}-${s.end}`} slot={s} label={`${day.name} time range ${i + 1}`} active={editing?.index === i} onClick={() => setEdit({ index: i, slot: s })} />
              ))}
              {room && !editing && (
                <button type="button" aria-label={`Add time range on ${day.name}`} onClick={() => setEdit({ index: null, slot: room })} className="flex size-[29px] items-center justify-center rounded-lg border border-line bg-white text-ink">
                  <Glyph name="plus" size={13} />
                </button>
              )}
            </div>
            {editing && (
              <InlineTimeEditor
                key={`${editing.index}-${editing.slot.start}`}
                label={`${day.name} hours`}
                initial={editing.slot}
                others={day.slots.filter((_, i) => i !== editing.index)}
                onConfirm={commit}
                onCancel={() => setEdit(null)}
                onRemove={editing.index !== null && day.slots.length > 1 ? () => { onSlots(day.slots.filter((_, i) => i !== editing.index)); setEdit(null); } : undefined}
              />
            )}
          </>
        ) : (
          <Text variant="small" tone="tertiary" className="text-[14px]">Unavailable</Text>
        )}
      </div>

      <div className="order-2 sm:order-none">
      <CopyHoursPopover source={day} days={days} disabled={!day.enabled || day.slots.length === 0} onCopy={onCopyTo} />
      </div>
    </div>
  );
}
