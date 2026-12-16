import type { ReactNode } from "react";
import { formatINR, type CallRequest } from "@/lib/bookings";
import { Avatar, Button, Glyph, Pill, SidePanel, type GlyphName } from "../ui";

function Row({ icon, label, children, note }: { icon: GlyphName; label: string; children: ReactNode; note?: string }) {
  return (
    <div className="flex gap-3.5">
      <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[10px] bg-sidebar text-btn-dark"><Glyph name={icon} size={17} /></span>
      <div>
        <p className="text-[14px] leading-5 text-ink-2">{label}</p>
        <p className="text-[17px] leading-6 font-semibold text-btn-dark">{children}</p>
        {note && <p className="mt-0.5 text-[14px] leading-5 text-ink-2">{note}</p>}
      </div>
    </div>
  );
}

/** C23 — fan request side panel: who, call, when, payment, their message, Decline / Accept. */
export default function RequestPanel({ request: r, onClose, onAccept, onDecline }: { request: CallRequest; onClose: () => void; onAccept: () => void; onDecline: () => void }) {
  const first = r.name.split(" ")[0];
  return (
    <SidePanel
      label={`${r.name} request`}
      onClose={onClose}
      footer={
        <>
          <Button tone="outlineLive" size="md" block={false} onClick={onDecline}>Decline</Button>
          <Button size="md" block={false} onClick={onAccept}>Accept</Button>
        </>
      }
    >
      <div className="flex items-start gap-4 pr-10">
        <Avatar letter={r.name} size={52} />
        <div>
          <h2 className="text-[22px] leading-7 font-semibold text-btn-dark">{r.name}</h2>
          <p className="text-[15px] leading-5 text-ink-2">{r.handle} · Fan since {r.since}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="rounded-full bg-sidebar px-2.5 py-1 text-[13px] leading-4 text-btn-dark">{r.note}</span>
            <Pill tone="amber" icon={<Glyph name="clock" size={13} />}>{r.respondIn}</Pill>
          </div>
        </div>
      </div>
      <hr className="mt-5 border-line" />
      <div className="mt-5 flex flex-col gap-4">
        <Row icon={r.kind === "Video" ? "video" : "phone"} label="Call">{r.kind} call · {r.minutes} min</Row>
        <Row icon="calendar" label="When" note={r.clash ? `${r.clash} other request for this time — the first one you accept gets the slot` : undefined}>{r.date} · {r.range} IST</Row>
        <Row icon="wallet" label="Payment" note={`Held safely until you accept. Refunded to ${first} automatically if you decline.`}>{formatINR(r.price)} paid</Row>
      </div>
      <div className="mt-5 rounded-2xl bg-sidebar p-4">
        <p className="text-[14px] leading-5 font-semibold text-ink-2">Message from {first}</p>
        <p className="mt-2 text-[16px] leading-6 text-btn-dark">“{r.message}”</p>
      </div>
    </SidePanel>
  );
}
