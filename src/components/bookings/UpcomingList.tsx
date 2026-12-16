import { formatINR, type UpcomingCall } from "@/lib/bookings";
import { CURRENT_CALL, formatWait, type CallPhase } from "@/lib/call-clock";
import { Avatar, Button, cn, Glyph, Pill, Popover } from "../ui";

/** "⋯" menu — universal "Cancel all upcoming calls" (C49). */
function RowMenu({ name, onCancelAll }: { name: string; onCancelAll: () => void }) {
  return (
    <Popover
      align="right"
      panelClassName="mt-1 p-1.5"
      trigger={({ open, toggle }) => (
        <button type="button" aria-label={`More options for ${name}`} aria-expanded={open} onClick={toggle} className="flex size-8 items-center justify-center text-ink-2"><Glyph name="dots" size={18} /></button>
      )}
    >
      {({ close }) => (
        <button type="button" onClick={() => { close(); onCancelAll(); }} className="h-10 rounded-lg bg-live px-4 text-[15px] font-medium whitespace-nowrap text-white">Cancel all upcoming calls</button>
      )}
    </Popover>
  );
}

function Row({ call, phase, minutes, onJoin, onCancelAll, onDetails }: { call: UpcomingCall; phase: CallPhase; minutes: number; onJoin: () => void; onCancelAll: () => void; onDetails: () => void }) {
  const current = call.id === CURRENT_CALL.id;
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-4 sm:px-[21px]">
      <div className={cn("flex h-[54px] w-[55px] shrink-0 flex-col items-center justify-center rounded-[10px]", call.today ? "bg-btn-dark text-white" : "bg-sidebar text-ink-2")}>
        <span className="text-[11px] leading-4 font-medium tracking-wide uppercase">{call.weekday}</span>
        <span className={cn("text-[20px] leading-6 font-semibold", !call.today && "text-btn-dark")}>{call.day}</span>
      </div>
      <div className="flex min-w-0 flex-1 basis-[200px] gap-3">
        <Avatar letter={call.name} size={24} className="mt-0.5" />
        <div className="min-w-0">
          <p className="truncate text-[16px] leading-6 font-semibold text-btn-dark">{call.name}</p>
          <p className="flex items-center gap-2 text-[14px] leading-5 text-ink-2">
            <Glyph name={call.kind === "Video" ? "video" : "phone"} size={14} className="shrink-0" />
            <span>{call.range} · {call.kind} · {call.minutes} min · {formatINR(call.price)}</span>
          </p>
        </div>
      </div>
      <div className="ml-auto flex items-center gap-3">
        {current && phase === "live" && (
          <>
            <Pill tone="red" icon={<span className="size-1.5 rounded-full bg-live" aria-hidden />}>Live</Pill>
            <Button tone="live" size="sm" block={false} leading={<Glyph name="video" size={15} />} onClick={onJoin}>Join now</Button>
          </>
        )}
        {current && phase === "soon" && (
          <>
            <Pill tone="green" icon={<Glyph name="clock" size={13} />}>Starts in {formatWait(minutes)}</Pill>
            <Button size="sm" block={false} leading={<Glyph name="video" size={15} />} onClick={onJoin}>Join</Button>
          </>
        )}
        {current && phase === "none" && (
          <span className="mr-2 flex items-center gap-2 text-[14px] text-btn-dark"><Glyph name="clock" size={14} className="text-ink-2" />Starts in {formatWait(minutes)}</span>
        )}
        {!current && <Button tone="outline" size="sm" block={false} onClick={onDetails}>Details</Button>}
        <RowMenu name={call.name} onCancelAll={onCancelAll} />
      </div>
    </li>
  );
}

export default function UpcomingList({ calls, phase, minutes, onJoin, onCancelAll, onDetails }: { calls: UpcomingCall[]; phase: CallPhase; minutes: number; onJoin: () => void; onCancelAll: () => void; onDetails: (id: string) => void }) {
  if (calls.length === 0) return <p className="rounded-[18px] border border-line bg-white px-5 py-6 text-center text-[14px] text-ink-2">No upcoming calls.</p>;
  return (
    <ul className="divide-y divide-line rounded-[18px] border border-line bg-white">
      {calls.map((c) => <Row key={c.id} call={c} phase={phase} minutes={minutes} onJoin={onJoin} onCancelAll={onCancelAll} onDetails={() => onDetails(c.id)} />)}
    </ul>
  );
}
