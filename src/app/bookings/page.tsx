"use client";

import { useRouter } from "next/navigation";
import AppShell from "@/components/app/AppShell";
import PageHeader from "@/components/app/PageHeader";
import BookingsDashboard from "@/components/bookings/BookingsDashboard";
import BookingsHero from "@/components/bookings/BookingsHero";
import GetStarted from "@/components/bookings/GetStarted";
import { useBookingsEnabled } from "@/lib/bookings";
import { useGuard } from "@/lib/guard";

/** Bookings: C0 first-time intro until availability is saved, then the live dashboard (C48 / C50). */
export default function Bookings() {
  const allowed = useGuard("dashboard");
  const enabled = useBookingsEnabled();
  const router = useRouter();
  const toAvailability = () => router.push("/bookings/availability");
  if (!allowed) return null;
  return (
    <AppShell>
      {enabled ? (
        <BookingsDashboard />
      ) : (
        <>
          <PageHeader title="Bookings" subtitle="Get booked for 1:1 calls by fans and brands." />
          <BookingsHero onSetup={toAvailability} />
          <GetStarted onSetHours={toAvailability} />
        </>
      )}
    </AppShell>
  );
}
