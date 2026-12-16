import type { ReactNode } from "react";
import { cn } from "./cn";

const widths = { sm: "max-w-[960px]", md: "max-w-[1100px]", full: "max-w-[1440px]" } as const;

/** Centered page container with responsive side padding (16px → 24px). */
export function Container({ size = "md", className, children }: { size?: keyof typeof widths; className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full px-4 sm:px-6", widths[size], className)}>{children}</div>;
}
