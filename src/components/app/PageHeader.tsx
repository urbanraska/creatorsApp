import type { ReactNode } from "react";
import { Glyph, Text } from "../ui";
import { GuardedLink } from "./NavGuard";

export default function PageHeader({ title, subtitle, back, actions }: { title: string; subtitle?: string; back?: { href: string; label: string }; actions?: ReactNode }) {
  return (
    <header className="flex flex-col gap-5">
      {back && (
        <GuardedLink href={back.href} className="flex w-fit items-center gap-2 text-[14px] font-medium text-ink-2">
          <Glyph name="arrowLeft" size={14} /> {back.label}
        </GuardedLink>
      )}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <Text as="h1" variant="display" tone="dark">{title}</Text>
          {subtitle && <Text variant="small" tone="secondary" className="text-[14px]">{subtitle}</Text>}
        </div>
        {actions}
      </div>
    </header>
  );
}
