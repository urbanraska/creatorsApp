import type { ReactNode } from "react";
import { cn } from "./cn";

export function Card({ size = "md", className, children }: { size?: "md" | "lg"; className?: string; children: ReactNode }) {
  return <div className={cn("border border-line bg-white", size === "md" ? "rounded-xl px-5 py-4" : "rounded-2xl p-6", className)}>{children}</div>;
}
