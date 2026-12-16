import type { ReactNode } from "react";
import { cn } from "./cn";
import { Text } from "./Text";

/** Bordered section card with a title and optional description (Weekly hours, Booking rules …). */
export function Panel({ title, description, className, children }: { title: string; description?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={cn("rounded-[18px] border border-line bg-white p-5 sm:p-[22px]", className)}>
      <Text as="h2" variant="title" tone="dark" className="text-[16px] leading-6 font-semibold">{title}</Text>
      {description && <Text variant="small" tone="secondary" className="mt-2 text-[12px] leading-4">{description}</Text>}
      {children}
    </section>
  );
}

/** Soft info box with a leading icon. */
export function Callout({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-[10px] bg-sidebar px-[18px] py-[14px] text-[13px] leading-[18px] text-ink">
      <span className="mt-0.5 shrink-0 text-ink-2">{icon}</span>
      <p>{children}</p>
    </div>
  );
}
