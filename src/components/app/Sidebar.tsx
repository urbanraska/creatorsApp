"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { signOut } from "@/lib/auth";
import { useCreator } from "@/lib/creator";
import { cn, CountBadge, Glyph, Text } from "../ui";
import { GuardedLink } from "./NavGuard";
import { NAV, type NavItem } from "./nav";

export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="size-6 rounded-[7px] bg-btn-dark" aria-hidden />
      <Text variant="bodyStrong" tone="dark" className="text-[17px]">Creators.app</Text>
    </div>
  );
}

function Avatar({ initials, size = 29 }: { initials: string; size?: number }) {
  return (
    <span className="flex shrink-0 items-center justify-center rounded-full bg-btn-dark text-[10px] font-medium text-white" style={{ width: size, height: size }}>
      {initials}
    </span>
  );
}

const itemClass = (active: boolean) =>
  cn("flex h-[43px] w-full items-center gap-3 rounded-[11px] border px-[11px] text-left text-[16px] text-ink", active ? "border-line bg-white" : "border-transparent");

function NavLink({ item, active, onNavigate }: { item: NavItem; active: boolean; onNavigate?: () => void }) {
  const content = (
    <>
      <Glyph name={item.icon} size={17} className="shrink-0 text-ink-2" />
      <span className="flex-1 truncate">{item.label}</span>
      {item.badge ? <CountBadge>{item.badge}</CountBadge> : null}
    </>
  );
  return item.href ? (
    <GuardedLink href={item.href} onClick={onNavigate} aria-current={active ? "page" : undefined} className={itemClass(active)}>{content}</GuardedLink>
  ) : (
    <button type="button" className={itemClass(false)}>{content}</button>
  );
}

function SectionLabel({ children, inset }: { children: string; inset?: boolean }) {
  return <Text variant="caption" tone="muted" className={cn("text-[11.5px] tracking-wide uppercase", inset && "px-[11px]")}>{children}</Text>;
}

function SiteChip({ username, initials }: { username: string; initials: string }) {
  return (
    <button type="button" className="flex h-[55px] w-full items-center gap-3 rounded-[11px] border border-line bg-white px-3 text-left">
      <Avatar initials={initials} size={32} />
      <span className="min-w-0 flex-1 truncate text-[14px] text-ink">creators.app/{username}</span>
      <Glyph name="chevronRight" size={14} className="shrink-0 text-ink-2" />
    </button>
  );
}

function UserCard() {
  const creator = useCreator();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      {open && (
        <div role="menu" className="absolute right-0 bottom-full left-0 mb-2 rounded-[10px] border border-line bg-white p-1 shadow-card-md">
          <button role="menuitem" type="button" onClick={() => { signOut(); router.push("/"); }} className="flex h-9 w-full items-center gap-2 rounded-lg px-2.5 text-left text-[13px] text-ink hover:bg-sidebar">
            <Glyph name="logout" size={14} className="text-ink-2" /> Sign out
          </button>
        </div>
      )}
      <button type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex h-[62px] w-full items-center gap-3 rounded-[11px] border border-line bg-white px-3.5 text-left">
        <Avatar initials={creator.initials} size={33} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14.5px] font-medium text-ink">{creator.name}</span>
          <span className="block truncate text-[11.5px] text-muted">{creator.email}</span>
        </span>
        <span className="flex shrink-0 flex-col text-ink-2" aria-hidden>
          <Glyph name="chevronUp" size={12} />
          <Glyph name="chevronDown" size={12} />
        </span>
      </button>
    </div>
  );
}

/** App navigation — used as the fixed desktop sidebar and inside the mobile drawer. */
export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const creator = useCreator();
  return (
    <nav aria-label="Main" className="flex h-full w-[266px] flex-col gap-6 overflow-y-auto border-r border-line bg-sidebar px-[21px] pt-6 pb-[15px] font-inter">
      <Logo />
      <div className="flex flex-col gap-3">
        <SectionLabel>Your website</SectionLabel>
        <SiteChip username={creator.username} initials={creator.siteInitials} />
      </div>
      {NAV.map((section) => (
        <div key={section.label} className="flex flex-col gap-0.5">
          <SectionLabel inset>{section.label}</SectionLabel>
          {section.items.map((item) => (
            <NavLink key={item.label} item={item} active={!!item.href && (pathname === item.href || pathname.startsWith(`${item.href}/`))} onNavigate={onNavigate} />
          ))}
        </div>
      ))}
      <div className="mt-auto">
        <UserCard />
      </div>
    </nav>
  );
}
