import { formatINR, type CallRequest } from "@/lib/bookings";
import { Avatar, Button, cn, Glyph, Pill } from "../ui";

/** A call request waiting on the creator: who, what, when, price + Decline / Accept. `selected` = its side panel is open. */
export default function RequestCard({ request: r, selected, onOpen, onAccept, onDecline }: { request: CallRequest; selected?: boolean; onOpen: () => void; onAccept: () => void; onDecline: () => void }) {
  return (
    <article className={cn("rounded-[18px] bg-white p-5 sm:p-[22px]", selected ? "border-2 border-btn-dark p-[19px] sm:p-[21px]" : "border border-line")}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 gap-3">
          <Avatar letter={r.name} size={24} className="mt-0.5" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="text-[17px] leading-6 font-semibold text-btn-dark">{r.name}</h3>
              <span className="flex items-center gap-1.5 text-[12px] text-ink-2"><Glyph name={r.kind === "Video" ? "video" : "phone"} size={13} />{r.kind} · {r.minutes} min</span>
            </div>
            <p className="mt-0.5 text-[14px] leading-5 text-ink-2">{r.handle} · {r.note}</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <p className="text-[18px] leading-6 font-semibold text-btn-dark">{formatINR(r.price)}</p>
          <Pill tone="amber" icon={<Glyph name="clock" size={13} />}>{r.respondIn}</Pill>
        </div>
      </div>
      <p className="mt-3 flex items-center gap-2 text-[14px] text-ink"><Glyph name="calendar" size={14} className="text-ink-2" />{r.date} · {r.range}</p>
      {r.clash && (
        <p className="mt-2.5 flex items-center gap-2 pl-0.5 text-[13px] text-ink"><Glyph name="clock" size={13} className="shrink-0 text-ink-2" />{r.clash} other request for this time · the first one you accept gets the slot</p>
      )}
      <p className="mt-2.5 text-[14px] leading-5 text-ink">“{r.quote}”</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" onClick={onOpen} className="flex items-center gap-1.5 text-[14px] font-medium text-btn-dark">View details <Glyph name="chevronRight" size={13} /></button>
        <div className="flex gap-2">
          <Button tone="outline" size="sm" block={false} onClick={onDecline}>Decline</Button>
          <Button size="sm" block={false} leading={<Glyph name="check" size={15} />} onClick={onAccept}>Accept</Button>
        </div>
      </div>
    </article>
  );
}
