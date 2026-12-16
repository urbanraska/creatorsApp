import { CURRENT_CALL, formatWait, type CallPhase } from "@/lib/call-clock";
import { Avatar, Button } from "../ui";

/** Dark side card: "Next call · in 2h 15m" (join opens 10 min before), then "Join call", then "Live now". */
export default function NextCallCard({ phase, minutes, onJoin }: { phase: CallPhase; minutes: number; onJoin: () => void }) {
  const live = phase === "live";
  const c = CURRENT_CALL;
  return (
    <section aria-label={live ? "Live call" : "Next call"} className="rounded-[18px] bg-btn-dark p-5 text-white">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-white/10 px-3 py-1 text-[12.5px] leading-4 text-white/85">{live ? "Live now" : "Next call"}</span>
        <span className="text-[13px] text-white/85">{live ? (minutes < 1 ? "Started just now" : `Started ${minutes} min ago`) : `in ${formatWait(minutes)}`}</span>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Avatar letter={c.name} size={40} tone="dark" />
        <div>
          <p className="text-[17px] leading-6 font-semibold">{c.name}</p>
          <p className="text-[13px] leading-[18px] text-white/75">{c.when} · {c.kind} · {c.minutes} min</p>
        </div>
      </div>
      <div className="mt-4">
        {phase === "none" ? (
          <div className="flex h-[34px] w-full items-center justify-center rounded-lg bg-white/10 text-[14px] font-medium text-white/70">Opens at 3:50 PM</div>
        ) : (
          <Button tone={live ? "live" : "light"} size="sm" onClick={onJoin}>{live ? "Join now" : "Join call"}</Button>
        )}
      </div>
      <p className="mt-4 text-[12.5px] leading-[18px] text-white/65">
        {live ? `${c.first} is waiting for you.` : phase === "soon" ? `Check your camera and mic in the lobby before ${c.first} joins.` : "You can join 10 minutes before the call."}
      </p>
    </section>
  );
}
