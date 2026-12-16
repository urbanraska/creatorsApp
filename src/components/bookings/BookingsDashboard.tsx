"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { formatINR, STATS, useBookings } from "@/lib/bookings";
import { cancelCurrentCall, CURRENT_CALL, useCallClock } from "@/lib/call-clock";
import PageHeader from "../app/PageHeader";
import { Button, Glyph, SegmentedTabs, Toast } from "../ui";
import AiAgentCard from "./AiAgentCard";
import CancelAllModal from "./CancelAllModal";
import DeclineModal from "./DeclineModal";
import NextCallCard from "./NextCallCard";
import RequestCard from "./RequestCard";
import RequestPanel from "./RequestPanel";
import UpcomingPanel from "./UpcomingPanel";
import SectionLabel from "./SectionLabel";
import StatCard from "./StatCard";
import UpcomingList from "./UpcomingList";

const WHO = ["Brands", "Fans"] as const;

/** Bookings once calls exist: stats, requests (details panel, decline flow), upcoming calls, next/live call card. */
export default function BookingsDashboard() {
  const router = useRouter();
  const { requests, upcoming, accept, decline, undoDecline, cancelAll } = useBookings();
  const { phase, minutes } = useCallClock();
  const [who, setWho] = useState<(typeof WHO)[number]>("Fans");
  const [openId, setOpenId] = useState<string | null>(null);
  const [decliningId, setDecliningId] = useState<string | null>(null);
  const [detailsId, setDetailsId] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [toast, setToast] = useState<{ text: string; undo?: boolean } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(t);
  }, [toast]);

  const join = () => router.push("/bookings/lobby");
  const open = requests.find((r) => r.id === openId);
  const details = upcoming.find((u) => u.id === detailsId);
  const declining = requests.find((r) => r.id === decliningId);
  const hasNext = upcoming.some((u) => u.id === CURRENT_CALL.id);

  const onAccept = (id: string) => { accept(id); setOpenId(null); };
  const confirmDecline = () => {
    if (!declining) return;
    const text = `Request declined · ${declining.name.split(" ")[0]} is refunded ${formatINR(declining.price)}`;
    decline(declining.id);
    setDecliningId(null);
    setOpenId(null);
    setToast({ text, undo: true });
  };
  const confirmCancelAll = () => {
    cancelAll();
    cancelCurrentCall();
    setCancelling(false);
    setToast({ text: "All upcoming calls cancelled · Everyone is refunded" });
  };

  return (
    <>
      <PageHeader
        title="Bookings"
        subtitle="Manage 1:1 call requests from fans and brands, and your upcoming calls."
        actions={
          <div className="flex flex-wrap gap-3">
            <Button tone="outline" size="lg" block={false} leading={<Glyph name="calendar" size={16} />} onClick={() => router.push("/bookings/availability")}>Manage availability &amp; Pricing</Button>
            <Button size="lg" block={false} leading={<Glyph name="handshake" size={16} />} onClick={() => router.push("/bookings/brand-call")}>Schedule a brand call</Button>
          </div>
        }
      />

      <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
        {STATS.map((s) => <StatCard key={s.label} {...s} />)}
      </div>
      <hr className="my-3 border-line-subtle" />

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-[25px]">
        <div className="flex min-w-0 flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SegmentedTabs label="Requests from" items={WHO} value={who} onChange={setWho} />
            <button type="button" onClick={() => router.push("/bookings/past")} className="flex items-center gap-1.5 text-[14px] font-medium text-btn-dark">Past calls <Glyph name="chevronRight" size={13} /></button>
          </div>

          {who === "Brands" ? (
            <p className="rounded-[18px] border border-line bg-white px-5 py-10 text-center text-[14px] text-ink-2">No brand call requests yet. Brands that book you will show up here.</p>
          ) : (
            <>
              <div className="flex flex-col gap-3.5">
                <SectionLabel count={requests.length} note="Unanswered requests expire after 48h, or 2h before the call">Needs your response</SectionLabel>
                {requests.length === 0 && <p className="rounded-[18px] border border-line bg-white px-5 py-6 text-center text-[14px] text-ink-2">You’re all caught up. New requests will show up here.</p>}
                {requests.map((r) => (
                  <RequestCard key={r.id} request={r} selected={r.id === openId} onOpen={() => setOpenId(r.id)} onAccept={() => onAccept(r.id)} onDecline={() => setDecliningId(r.id)} />
                ))}
              </div>
              <div className="mt-2 flex flex-col gap-3.5">
                <SectionLabel count={upcoming.length}>Upcoming</SectionLabel>
                <UpcomingList calls={upcoming} phase={phase} minutes={minutes} onJoin={join} onCancelAll={() => setCancelling(true)} onDetails={setDetailsId} />
              </div>
            </>
          )}
        </div>

        <aside className="order-first flex flex-col gap-4 xl:order-none">
          {hasNext && <NextCallCard phase={phase} minutes={minutes} onJoin={join} />}
          <AiAgentCard />
        </aside>
      </div>

      {open && <RequestPanel request={open} onClose={() => setOpenId(null)} onAccept={() => onAccept(open.id)} onDecline={() => setDecliningId(open.id)} />}
      {details && <UpcomingPanel call={details} onClose={() => setDetailsId(null)} />}
      {declining && <DeclineModal request={declining} onCancel={() => setDecliningId(null)} onConfirm={confirmDecline} />}
      {cancelling && <CancelAllModal count={upcoming.length} onCancel={() => setCancelling(false)} onConfirm={confirmCancelAll} />}
      {toast && <Toast action={toast.undo ? { label: "Undo", onClick: () => { undoDecline(); setToast(null); } } : undefined}>{toast.text}</Toast>}
    </>
  );
}
