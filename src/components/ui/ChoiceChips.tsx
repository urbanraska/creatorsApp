import { cn } from "./cn";

/** Single-select pills (decline reasons). */
export function ChoiceChips<T extends string>({ items, value, onChange, label }: { items: readonly T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2.5">
      {items.map((t) => (
        <button
          key={t}
          type="button"
          role="radio"
          aria-checked={t === value}
          onClick={() => onChange(t)}
          className={cn("h-10 rounded-full border px-4 text-[15px] font-medium", t === value ? "border-btn-dark bg-btn-dark text-white" : "border-line bg-white text-btn-dark")}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
