"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { bookedCallsIn, formatDay, formatUnavailable, datesBetween, TODAY, type Unavailable } from "@/lib/availability";
import { unavailableSchema, type UnavailableForm } from "@/lib/schemas";
import { Button, Field, FormField, Glyph, Modal, Panel } from "../ui";
import DateRangeCalendar from "./DateRangeCalendar";

function AddModal({ existing, onAdd, onClose }: { existing: Unavailable[]; onAdd: (u: Unavailable) => void; onClose: () => void }) {
  const { control, handleSubmit, setValue, formState: { isValid } } = useForm<UnavailableForm>({ resolver: zodResolver(unavailableSchema), mode: "onChange", defaultValues: { from: "", to: "", label: "" } });
  const from = useWatch({ control, name: "from" });
  const to = useWatch({ control, name: "to" }) ?? "";
  const end = to || from;
  const days = from ? datesBetween(from, end).length : 0;
  const calls = from ? bookedCallsIn(from, end) : [];

  return (
    <Modal size="lg" backdrop="dim" onClose={onClose} label="Add unavailable days">
      <form
        noValidate
        onSubmit={handleSubmit((v) => { onAdd({ id: crypto.randomUUID(), from: v.from, to: v.to || v.from, label: v.label?.trim() || "Unavailable" }); onClose(); })}
        className="relative flex flex-col gap-4 p-5 sm:p-7"
      >
        <button type="button" aria-label="Close" onClick={onClose} className="absolute top-5 right-5 text-ink-2 sm:top-7 sm:right-7"><Glyph name="close" size={18} /></button>
        <div className="flex flex-col gap-1 pr-8">
          <h2 className="text-[20px] leading-7 font-semibold text-btn-dark">Add unavailable days</h2>
          <p className="text-[14px] leading-5 text-ink-2">Pick the days you’re not available. No one can book you on these days.</p>
        </div>

        <DateRangeCalendar from={from} to={to} blocked={existing} today={TODAY} onChange={(f, t) => { setValue("from", f, { shouldValidate: true }); setValue("to", t, { shouldValidate: true }); }} />

        {from && (
          <p className="flex items-center gap-2.5 rounded-[10px] bg-sidebar px-3.5 py-2.5 text-[14px] leading-5 font-semibold text-btn-dark">
            <Glyph name="calendar" size={15} className="shrink-0 text-ink-2" />
            {end === from ? formatDay(from) : `${formatDay(from)} – ${formatDay(end)}`} · {days} {days === 1 ? "day" : "days"} unavailable
          </p>
        )}

        <Field label="Note for yourself (optional)" htmlFor="ud-label">
          <FormField control={control} name="label" id="ud-label" placeholder="e.g. Goa shoot" maxLength={40} />
        </Field>

        {calls.length > 0 && (
          <div role="alert" className="rounded-[10px] bg-warn-bg p-4 text-warn">
            <p className="flex items-center gap-2 text-[14px] leading-5 font-semibold"><Glyph name="warning" size={15} className="shrink-0" /> {calls.length} booked {calls.length === 1 ? "call falls" : "calls fall"} on these days</p>
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {calls.map((c) => (
                <li key={c.id} className="text-[13px] leading-[18px]"><b className="mr-2 text-[14px] font-semibold text-btn-dark">{c.name}</b>{formatDay(c.date)} · {c.time} · {c.kind}</li>
              ))}
            </ul>
            <p className="mt-2.5 text-[13.5px] leading-5">These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick another time.</p>
          </div>
        )}

        <div className="flex justify-end gap-2.5">
          <div className="w-[84px]"><Button tone="outline" size="lg" weight="semibold" onClick={onClose}>Cancel</Button></div>
          <Button type="submit" size="lg" weight="semibold" block={false} disabled={!isValid || !from}>Add unavailable days</Button>
        </div>
      </form>
    </Modal>
  );
}

export default function UnavailableDays({ items, onChange }: { items: Unavailable[]; onChange: (u: Unavailable[]) => void }) {
  const [adding, setAdding] = useState(false);
  return (
    <Panel title="Unavailable days" description="No one can book you on these days. If your AI agent is on, it still takes brand calls.">
      <div className="mt-[22px] flex flex-col gap-3">
        {items.map((u) => {
          const { month, range } = formatUnavailable(u);
          return (
            <div key={u.id} className="flex items-center gap-4 rounded-[10px] bg-sidebar px-4 py-2.5">
              <div className="w-[52px] shrink-0">
                <p className="text-[9.5px] leading-3 tracking-wide text-muted uppercase">{month}</p>
                <p className="text-[15px] leading-5 font-semibold whitespace-nowrap text-btn-dark">{range}</p>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] leading-[18px] font-semibold text-btn-dark">{u.label}</p>
                <p className="text-[11.5px] leading-4 text-ink-2">Unavailable all day</p>
              </div>
              <button type="button" aria-label={`Remove ${u.label}`} onClick={() => onChange(items.filter((x) => x.id !== u.id))} className="text-ink-2"><Glyph name="close" size={14} /></button>
            </div>
          );
        })}
        <Button tone="outline" size="sm" weight="semibold" onClick={() => setAdding(true)}>Add unavailable days</Button>
      </div>
      {adding && <AddModal existing={items} onAdd={(u) => onChange([...items, u].sort((a, b) => a.from.localeCompare(b.from)))} onClose={() => setAdding(false)} />}
    </Panel>
  );
}
