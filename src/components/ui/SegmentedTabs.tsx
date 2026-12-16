import { cn } from "./cn";

/** Pill-in-a-track switcher (Brands | Fans). */
export function SegmentedTabs<T extends string>({ items, value, onChange, label }: { items: readonly T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="flex w-fit gap-1 rounded-xl border border-line bg-action-2 p-[3px]">
      {items.map((t) => (
        <button
          key={t}
          type="button"
          role="tab"
          aria-selected={t === value}
          onClick={() => onChange(t)}
          className={cn("h-[37px] rounded-[9px] px-5 text-[15px] font-medium", t === value ? "bg-btn-dark text-white" : "text-ink-2")}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
