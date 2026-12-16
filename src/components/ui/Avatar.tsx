import { cn } from "./cn";

/** Round initial avatar (call attendees, requesters). */
export function Avatar({ letter, size = 24, tone = "light", className }: { letter: string; size?: number; tone?: "light" | "dark"; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("flex shrink-0 items-center justify-center rounded-full font-medium", tone === "light" ? "bg-sidebar text-ink" : "bg-white/10 text-white", className)}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.42) }}
    >
      {letter.slice(0, 1).toUpperCase()}
    </span>
  );
}
