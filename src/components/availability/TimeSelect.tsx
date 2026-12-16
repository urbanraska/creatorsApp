"use client";

import { useEffect, useRef, useState } from "react";
import { formatTime } from "@/lib/availability";
import { cn, Glyph } from "../ui";

export type TimeOption = { value: number; disabled?: boolean };

/** Time dropdown: scrollable list, current value ticked, times already in use greyed out. */
export default function TimeSelect({ value, options, onChange, label }: { value: number; options: TimeOption[]; onChange: (v: number) => void; label: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    const el = list.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (list.current && el) list.current.scrollTop = el.offsetTop - list.current.clientHeight / 2 + el.clientHeight / 2;
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn("flex h-[33px] min-w-[92px] items-center justify-between gap-2 rounded-[9px] border bg-white px-2.5 text-[13.5px] font-medium whitespace-nowrap text-ink", open ? "border-btn-dark ring-1 ring-btn-dark" : "border-line")}
      >
        {formatTime(value)}
        <Glyph name="chevronDown" size={13} className="text-ink-2" />
      </button>
      {open && (
        <div className="absolute top-full left-0 z-30 mt-1.5 w-[188px] rounded-xl border border-line bg-white shadow-card-md">
          <ul ref={list} role="listbox" aria-label={label} className="relative max-h-[204px] overflow-y-auto p-1">
            {options.map((o) => (
              <li
                key={o.value}
                role="option"
                aria-selected={o.value === value}
                aria-disabled={o.disabled || undefined}
                onClick={() => { if (o.disabled) return; onChange(o.value); setOpen(false); }}
                className={cn("flex h-[33px] items-center justify-between rounded-lg px-3 text-[14px]", o.disabled ? "cursor-default text-btn-disabled-text" : "cursor-pointer text-ink hover:bg-sidebar", o.value === value && "bg-sidebar")}
              >
                {formatTime(o.value)}
                {o.disabled ? <span className="text-[11px]">In use</span> : o.value === value ? <Glyph name="check" size={13} /> : null}
              </li>
            ))}
          </ul>
          <p className="border-t border-line-subtle px-3 py-2 text-[12px] leading-4 text-muted">Times already in your hours are greyed out.</p>
        </div>
      )}
    </div>
  );
}
