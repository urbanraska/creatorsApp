"use client";

import { useState, type ReactNode } from "react";
import CallNotifications from "../notifications/CallNotifications";
import { Glyph, useScrollLock } from "../ui";
import Sidebar, { Logo } from "./Sidebar";

/** Dashboard frame: fixed sidebar on desktop (≥1024px), top bar + slide-in drawer below. */
export default function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  useScrollLock(open);

  return (
    <div className="min-h-screen bg-white font-inter lg:flex">
      <aside className="sticky top-0 hidden h-screen shrink-0 lg:block">
        <Sidebar />
      </aside>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-sidebar px-4 lg:hidden">
        <Logo />
        <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="flex size-9 items-center justify-center rounded-lg text-ink">
          <Glyph name="menu" size={20} />
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-btn-dark/30" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 max-w-[calc(100vw-48px)] shadow-card-md">
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="absolute top-3.5 right-3 z-10 flex size-8 items-center justify-center rounded-lg text-ink">
              <Glyph name="close" size={18} />
            </button>
            <Sidebar onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}

      <CallNotifications />

      <main className="min-w-0 flex-1 px-4 pt-6 pb-24 sm:px-9 sm:pt-9 sm:pb-28">
        <div className="flex flex-col gap-[18px]">{children}</div>
      </main>
    </div>
  );
}
