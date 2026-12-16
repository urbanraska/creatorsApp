"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/app/AppShell";
import { useUnsavedGuard } from "@/components/app/NavGuard";
import PageHeader from "@/components/app/PageHeader";
import BarterCard from "@/components/availability/BarterCard";
import BookingRules from "@/components/availability/BookingRules";
import UnavailableDays from "@/components/availability/UnavailableDays";
import WeeklyHours from "@/components/availability/WeeklyHours";
import BookingLinkBar from "@/components/bookings/BookingLinkBar";
import { Button, Glyph, SelectField, Toast } from "@/components/ui";
import { TIMEZONES, useAvailability } from "@/lib/availability";
import { useCreator } from "@/lib/creator";
import { useGuard } from "@/lib/guard";

/** C25–C42 — Bookings · Availability & pricing · Availability tab */
export default function AvailabilityPage() {
  const allowed = useGuard("dashboard");
  const { draft, update, save, discard, dirty, saving } = useAvailability();
  const creator = useCreator();
  const [toast, setToast] = useState(false);
  useUnsavedGuard({ dirty, save, discard });

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  if (!allowed) return null;
  const onSave = async () => { await save(); setToast(true); };

  return (
    <AppShell>
      <PageHeader
        back={{ href: "/bookings", label: "Bookings" }}
        title="Availability"
        subtitle="Set when people can book you, and what your calls cost."
        actions={
          <div className="flex flex-wrap items-center gap-[13px]">
            <SelectField variant="outline" aria-label="Time zone" icon={<Glyph name="globe" size={15} />} value={draft.timezone} onChange={(e) => update((a) => ({ ...a, timezone: e.target.value }))} className="w-[195px] [&_select]:text-[13.5px]">
              {TIMEZONES.map((t) => <option key={t}>{t}</option>)}
            </SelectField>
            <div className="w-[146px]">
              <Button size="sm" disabled={!dirty} loading={saving} onClick={onSave} block>{saving ? "Saving…" : "Save availability"}</Button>
            </div>
          </div>
        }
      />

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-[25px]">
        <WeeklyHours days={draft.days} onChange={(days) => update((a) => ({ ...a, days }))} />
        <div className="flex flex-col gap-4">
          <UnavailableDays items={draft.unavailable} onChange={(unavailable) => update((a) => ({ ...a, unavailable }))} />
          <BookingRules rules={draft.rules} onChange={(rules) => update((a) => ({ ...a, rules }))} />
          <BarterCard />
        </div>
      </div>

      {toast ? <Toast>Availability saved · Your booked calls stay as they are</Toast> : <BookingLinkBar username={creator.username} />}
    </AppShell>
  );
}
