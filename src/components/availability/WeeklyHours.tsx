import type { Day, Slot } from "@/lib/availability";
import { Callout, Glyph, Panel } from "../ui";
import DayRow from "./DayRow";

export default function WeeklyHours({ days, onChange }: { days: Day[]; onChange: (days: Day[]) => void }) {
  const setDay = (i: number, patch: Partial<Day>) => onChange(days.map((d, j) => (j === i ? { ...d, ...patch } : d)));
  return (
    <Panel
      title="Weekly hours"
      description="Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent’s hours while it’s on."
      className="sm:p-[25px]"
    >
      <div className="mt-6 flex flex-col">
        {days.map((d, i) => (
          <DayRow
            key={d.name}
            day={d}
            days={days}
            onToggle={(enabled) => setDay(i, { enabled, slots: enabled && d.slots.length === 0 ? [{ start: 600, end: 1080 }] : d.slots })}
            onSlots={(slots: Slot[]) => setDay(i, { slots })}
            onCopyTo={(names) => onChange(days.map((x) => (names.includes(x.name) ? { ...x, enabled: true, slots: d.slots.map((s) => ({ ...s })) } : x)))}
          />
        ))}
      </div>
      <div className="mt-[22px]">
        <Callout icon={<Glyph name="shield" size={14} />}>
          Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.
        </Callout>
      </div>
    </Panel>
  );
}
