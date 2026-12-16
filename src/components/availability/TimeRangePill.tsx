import { formatRange, type Slot } from "@/lib/availability";
import { cn } from "../ui";

/** One time range ("10:00 AM – 1:00 PM"). Click to edit it inline. */
export default function TimeRangePill({ slot, label, active, onClick }: { slot: Slot; label: string; active?: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-label={`Edit ${label}`} aria-pressed={active} onClick={onClick} className={cn("h-[33px] rounded-[9px] border bg-white px-3 text-[13px] font-medium whitespace-nowrap text-ink", active ? "border-btn-dark" : "border-line")}>
      {formatRange(slot)}
    </button>
  );
}
