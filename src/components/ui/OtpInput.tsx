"use client";

import { useRef } from "react";
import { cn } from "./cn";

/** Six single-digit boxes with paste, arrow-key and backspace handling. `value` is the joined string. */
export function OtpInput({ value, error, onChange, onEnter, length = 6 }: { value: string; error: boolean; onChange: (v: string) => void; onEnter: () => void; length?: number }) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? "");
  const update = (i: number, ch: string) => {
    const next = [...digits];
    next[i] = ch;
    onChange(next.join(""));
  };
  return (
    <div className="flex w-full justify-between gap-2">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          value={d}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${i + 1}`}
          aria-invalid={error || undefined}
          maxLength={1}
          autoFocus={i === 0}
          className={cn(
            "aspect-square max-w-14 min-w-0 flex-1 rounded-lg bg-white p-0 text-center font-inter text-xl font-medium outline-none",
            error ? "border-[1.5px] border-danger text-danger" : "border border-line text-ink focus:border-ink",
          )}
          onChange={(e) => {
            const ch = e.target.value.replace(/\D/g, "").slice(-1);
            update(i, ch);
            if (ch && i < length - 1) refs.current[i + 1]?.focus();
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !d && i > 0) refs.current[i - 1]?.focus();
            if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
            if (e.key === "ArrowRight" && i < length - 1) refs.current[i + 1]?.focus();
            if (e.key === "Enter") onEnter();
          }}
          onPaste={(e) => {
            const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
            if (!pasted) return;
            e.preventDefault();
            onChange(pasted);
            refs.current[Math.min(pasted.length, length - 1)]?.focus();
          }}
        />
      ))}
    </div>
  );
}
