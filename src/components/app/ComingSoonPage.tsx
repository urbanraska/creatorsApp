"use client";

import { useGuard } from "@/lib/guard";
import { Panel } from "../ui";
import AppShell from "./AppShell";
import PageHeader from "./PageHeader";

/** Placeholder for a screen whose Figma frame hasn't been shared yet (keeps the link working). */
export default function ComingSoonPage({ title, subtitle, note }: { title: string; subtitle: string; note: string }) {
  const allowed = useGuard("dashboard");
  if (!allowed) return null;
  return (
    <AppShell>
      <PageHeader back={{ href: "/bookings", label: "Bookings" }} title={title} subtitle={subtitle} />
      <Panel title={title} description={note}><div /></Panel>
    </AppShell>
  );
}
