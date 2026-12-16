import type { ReactNode } from "react";

/** "NEEDS YOUR RESPONSE  2" — uppercase label with a count chip and an optional right-hand note. */
export default function SectionLabel({ children, count, note }: { children: string; count: number; note?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <p className="flex items-center gap-2.5 text-[12px] font-semibold tracking-wide text-ink-2 uppercase">
        {children}
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-sidebar px-1.5 text-[12px] text-btn-dark">{count}</span>
      </p>
      {note && <p className="text-[12px] text-ink-3 normal-case">{note}</p>}
    </div>
  );
}
