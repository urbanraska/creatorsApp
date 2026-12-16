"use client";

import AppShell from "@/components/app/AppShell";
import PageHeader from "@/components/app/PageHeader";
import { Panel } from "@/components/ui";
import { CURRENT_CALL } from "@/lib/call-clock";
import { useGuard } from "@/lib/guard";

/** Call lobby — placeholder until its Figma screen is shared. */
export default function Lobby() {
  const allowed = useGuard("dashboard");
  if (!allowed) return null;
  return (
    <AppShell>
      <PageHeader back={{ href: "/bookings", label: "Bookings" }} title="Call lobby" subtitle={`${CURRENT_CALL.name} · ${CURRENT_CALL.kind} · ${CURRENT_CALL.minutes} min`} />
      <Panel title="Check your camera and mic" description={`${CURRENT_CALL.first} will join shortly.`}><div /></Panel>
    </AppShell>
  );
}
