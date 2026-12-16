"use client";

import { useRouter } from "next/navigation";
import { Glyph } from "../ui";

export default function AiAgentCard() {
  const router = useRouter();
  return (
    <div className="flex items-center gap-2.5 rounded-[14px] border border-line bg-white px-3.5 py-3.5">
      <Glyph name="sparkle" size={18} className="shrink-0 text-btn-dark" />
      <p className="flex-1 text-[13.5px] leading-[18px] text-btn-dark">Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
      <button type="button" onClick={() => router.push("/bookings/agent")} className="flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-btn-dark">View all <Glyph name="chevronRight" size={13} /></button>
    </div>
  );
}
