"use client";

import { useRouter } from "next/navigation";
import { useBookingsEnabled } from "@/lib/bookings";
import { CURRENT_CALL, dismissCallToast, remindCallLater, useCallClock } from "@/lib/call-clock";
import { useNavGuard } from "../app/NavGuard";
import CallToast from "./CallToast";

const LOBBY = "/bookings/lobby";

/** Mounted in the app shell, so it shows on any page: "starts in N min" and "call started" notifications. */
export default function CallNotifications() {
  const { phase, minutes, showToast } = useCallClock();
  const enabled = useBookingsEnabled();
  const router = useRouter();
  const { blocks, go } = useNavGuard();
  if (!enabled || !showToast || phase === "none") return null;

  const open = () => {
    dismissCallToast(phase);
    if (blocks()) go(LOBBY);
    else router.push(LOBBY);
  };
  const meta = `${CURRENT_CALL.name} · ${CURRENT_CALL.kind} · ${CURRENT_CALL.minutes} min`;

  if (phase === "live") {
    return <CallToast live eyebrow="Live now" title={`${CURRENT_CALL.first} is waiting — your call has started`} meta={meta} onClose={() => dismissCallToast("live")} secondary={{ label: "Dismiss", onClick: () => dismissCallToast("live") }} primary={{ label: "Join now", onClick: open }} />;
  }
  return <CallToast eyebrow={`Starts in ${minutes} min`} title={`Your call with ${CURRENT_CALL.first} is coming up`} meta={meta} onClose={() => dismissCallToast("soon")} secondary={{ label: "Remind me in 5 min", onClick: remindCallLater }} primary={{ label: "Open lobby", onClick: open }} />;
}
