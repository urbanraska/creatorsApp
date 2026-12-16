"use client";

import { usePathname } from "next/navigation";
import { GuardedLink } from "../app/NavGuard";
import { cn, Glyph, type GlyphName } from "../ui";

const TABS: { label: string; href: string; icon: GlyphName }[] = [
  { label: "Availability", href: "/bookings/availability", icon: "calendar" },
  { label: "Pricing", href: "/bookings/pricing", icon: "dollar" },
];

/** Availability | Pricing segmented tabs. Switching goes through the unsaved-changes guard. */
export default function BookingsTabs() {
  const pathname = usePathname();
  return (
    <nav aria-label="Availability and pricing" className="mt-2 w-fit">
      <ul role="tablist" className="flex gap-1 rounded-xl border border-line bg-action-2 p-[5px]">
        {TABS.map((t) => {
          const active = pathname === t.href;
          return (
            <li key={t.href} role="presentation">
              <GuardedLink
                href={t.href}
                kind="tab"
                label={t.label}
                role="tab"
                aria-selected={active}
                className={cn("flex h-[35px] items-center gap-2 rounded-[9px] px-4 text-[15px]", active ? "bg-btn-dark font-semibold text-white" : "font-medium text-ink-2")}
              >
                <Glyph name={t.icon} size={16} /> {t.label}
              </GuardedLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
