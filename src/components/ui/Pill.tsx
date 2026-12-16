import type { ReactNode } from "react";
import { cn } from "./cn";

const tones = {
  amber: "bg-amber-soft text-warn",
  green: "bg-ok-soft text-success",
  red: "bg-live-soft text-live",
} as const;

/** Small status pill ("Respond in 22h", "Starts in 8 min", "Live"). */
export function Pill({ tone, icon, children }: { tone: keyof typeof tones; icon?: ReactNode; children: ReactNode }) {
  return (
    <span className={cn("inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium whitespace-nowrap", tones[tone])}>
      {icon}
      {children}
    </span>
  );
}
