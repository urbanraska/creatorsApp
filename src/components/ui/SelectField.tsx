import type { ReactNode, SelectHTMLAttributes } from "react";
import { cn } from "./cn";
import { Glyph } from "./Glyph";

/** Styled native <select>. "outline" = bordered (timezone), "soft" = tinted pill (booking rules). */
export function SelectField({
  variant = "soft",
  icon,
  className,
  children,
  ...rest
}: { variant?: "outline" | "soft"; icon?: ReactNode } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div
      className={cn(
        "relative flex items-center rounded-[10px] text-ink",
        variant === "outline" ? "h-[39px] border border-line bg-white" : "h-[30px] rounded-[8px] bg-sidebar",
        className,
      )}
    >
      {icon && <span className="pointer-events-none absolute left-3 text-ink-2">{icon}</span>}
      <select
        {...rest}
        className={cn(
          "h-full w-full appearance-none bg-transparent pr-8 text-[13.5px] font-medium outline-none",
          icon ? "pl-9" : "pl-3",
        )}
      >
        {children}
      </select>
      <Glyph name="chevronDown" size={14} className="pointer-events-none absolute right-2.5 text-ink-2" />
    </div>
  );
}
