import { cn } from "./cn";

export function Tabs<T extends string>({ items, value, onChange }: { items: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="tablist" className="flex gap-2">
      {items.map((t) => (
        <button
          key={t}
          role="tab"
          aria-selected={t === value}
          onClick={() => onChange(t)}
          className={cn("rounded-lg px-4 py-2 text-sm capitalize", t === value ? "bg-btn-dark text-white" : "border border-line bg-white text-ink-2")}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
