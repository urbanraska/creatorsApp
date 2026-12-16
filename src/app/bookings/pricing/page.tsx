"use client";

import AppShell from "@/components/app/AppShell";
import PageHeader from "@/components/app/PageHeader";
import BookingsTabs from "@/components/bookings/BookingsTabs";
import { Panel } from "@/components/ui";
import { useGuard } from "@/lib/guard";

/** Pricing tab — placeholder until its Figma screen is shared. */
export default function PricingPage() {
  const allowed = useGuard("dashboard");
  if (!allowed) return null;
  return (
    <AppShell>
      <PageHeader back={{ href: "/bookings", label: "Bookings" }} title="Availability & pricing" subtitle="Set when people can book you, and what your calls cost." />
      <BookingsTabs />
      <Panel title="Pricing" description="Call prices will be set here."><div /></Panel>
    </AppShell>
  );
}
