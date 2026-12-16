import type { ReactNode } from "react";
import { cn } from "./cn";

/** Pill: static badge, or a button when onClick is given (username suggestions). */
export function Chip({ children, onClick, size = "sm" }: { children: ReactNode; onClick?: () => void; size?: "sm" | "md" }) {
  const cls = cn("rounded-full bg-chip text-xs leading-[normal] whitespace-nowrap text-field-error-text", size === "sm" ? "px-2.5 py-1" : "px-3 py-1");
  return onClick ? (
    <button type="button" onClick={onClick} className={cls}>{children}</button>
  ) : (
    <span className={cls}>{children}</span>
  );
}
