import { formatINR, type UpcomingCall } from "@/lib/bookings";
import { Avatar, Glyph, SidePanel } from "../ui";

/** Details side panel for an upcoming call. */
export default function UpcomingPanel({ call, onClose }: { call: UpcomingCall; onClose: () => void }) {
  const when = `${call.today ? "Today" : call.weekday[0] + call.weekday.slice(1).toLowerCase()}, Oct ${call.day} · ${call.range} IST`;
  const rows = [
    { icon: call.kind === "Video" ? "video" : "phone", label: "Call", value: `${call.kind} call · ${call.minutes} min` },
    { icon: "calendar", label: "When", value: when },
    { icon: "wallet", label: "Payment", value: `${formatINR(call.price)} paid` },
  ] as const;
  return (
    <SidePanel label={`${call.name} call`} onClose={onClose}>
      <div className="flex items-center gap-4 pr-10">
        <Avatar letter={call.name} size={52} />
        <div>
          <h2 className="text-[22px] leading-7 font-semibold text-btn-dark">{call.name}</h2>
          <p className="text-[15px] leading-5 text-ink-2">Confirmed call</p>
        </div>
      </div>
      <hr className="mt-5 border-line" />
      <div className="mt-5 flex flex-col gap-4">
        {rows.map((r) => (
          <div key={r.label} className="flex gap-3.5">
            <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[10px] bg-sidebar text-btn-dark"><Glyph name={r.icon} size={17} /></span>
            <div>
              <p className="text-[14px] leading-5 text-ink-2">{r.label}</p>
              <p className="text-[17px] leading-6 font-semibold text-btn-dark">{r.value}</p>
            </div>
          </div>
        ))}
      </div>
    </SidePanel>
  );
}
