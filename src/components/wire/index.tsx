import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "../ui/cn";
import { Container } from "../ui/Container";

/** Lo-fi wireframe building blocks shared by Landing, Website and Bookings placeholders. */
export function WireHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="bg-wire-bar py-4">
      <Container size="full" className="flex items-center justify-between gap-4">
        <div className="h-6 w-[110px] shrink-0 bg-wire-logo" />
        {children}
      </Container>
    </header>
  );
}

export function WirePlaceholder({ label, className }: { label: string; className?: string }) {
  return <div className={cn("flex items-center justify-center bg-wire-fill text-sm text-wire-text", className)}>{label}</div>;
}

const variants = {
  dark: "rounded bg-wire-dark px-4 py-2 text-white",
  mid: "rounded bg-wire-mid px-6 py-3 text-white",
  outline: "rounded border border-wire-border px-6 py-3 text-wire-mid",
} as const;

export function WireButton({ variant = "dark", href, onClick, children }: { variant?: keyof typeof variants; href?: string; onClick?: () => void; children: ReactNode }) {
  const cls = cn("text-sm leading-[normal] whitespace-nowrap", variants[variant]);
  return href ? (
    <Link href={href} onClick={onClick} className={cls}>{children}</Link>
  ) : (
    <button onClick={onClick} className={cls}>{children}</button>
  );
}
