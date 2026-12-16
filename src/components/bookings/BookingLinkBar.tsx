"use client";

import { useState } from "react";
import { Glyph } from "../ui";

/** Floating "Your booking page" pill with Copy / Open actions. */
export default function BookingLinkBar({ username }: { username: string }) {
  const url = `creator.link/${username}`;
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(`https://${url}`); } catch { /* ignore */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="fixed right-4 bottom-4 left-4 z-20 flex items-center gap-3 rounded-full border border-line-subtle bg-white py-2 pr-2 pl-4 shadow-[0_8px_30px_rgba(0,0,0,0.12)] sm:left-auto sm:right-[30px] sm:bottom-[25px]">
      <Glyph name="globe" size={16} className="shrink-0 text-ink-2" />
      <div className="min-w-0 flex-1 leading-tight sm:flex-none">
        <p className="text-[11.5px] text-ink-2">Your booking page</p>
        <p className="truncate text-[14px] font-semibold text-btn-dark">{url}</p>
      </div>
      <button type="button" onClick={copy} className="h-[34px] shrink-0 rounded-full border border-line bg-white px-4 text-[13px] font-semibold text-btn-dark">{copied ? "Copied" : "Copy"}</button>
      <a href={`https://${url}`} target="_blank" rel="noreferrer" className="flex h-[34px] shrink-0 items-center gap-1.5 rounded-full bg-btn-dark px-4 text-[13px] font-semibold text-white">
        <Glyph name="arrowUpRight" size={12} /> Open
      </a>
    </div>
  );
}
