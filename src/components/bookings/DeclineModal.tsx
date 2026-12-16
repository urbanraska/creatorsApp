"use client";

import { useState } from "react";
import { formatINR, type CallRequest } from "@/lib/bookings";
import { Button, Checkbox, ChoiceChips, Glyph, Modal } from "../ui";

const REASONS = ["I’m not available then", "Not something I offer", "Fully booked this week", "Other"] as const;
const MAX = 300;

/** C36 — decline a fan request: reason, optional note, offer the booking link, refund notice. */
export default function DeclineModal({ request: r, onCancel, onConfirm }: { request: CallRequest; onCancel: () => void; onConfirm: () => void }) {
  const first = r.name.split(" ")[0];
  const [reason, setReason] = useState<(typeof REASONS)[number]>(REASONS[0]);
  const [note, setNote] = useState("");
  const [sendLink, setSendLink] = useState(true);

  return (
    <Modal size="lg" backdrop="dim" onClose={onCancel} label={`Decline ${first}’s request`}>
      <div className="p-7 sm:p-[28px]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-[22px] leading-7 font-semibold text-btn-dark">Decline {first}’s request?</h2>
            <p className="mt-1 text-[15px] leading-5 text-ink-2">{r.date} · {r.range.split(" – ")[0]} {r.range.slice(-2)} · {r.kind} · {r.minutes} min · {formatINR(r.price)}</p>
          </div>
          <button type="button" aria-label="Close" onClick={onCancel} className="mt-1 text-btn-dark"><Glyph name="close" size={20} /></button>
        </div>

        <p className="mt-6 mb-2.5 text-[15px] leading-5 font-semibold text-btn-dark">Reason</p>
        <ChoiceChips label="Reason" items={REASONS} value={reason} onChange={setReason} />

        <p className="mt-6 text-[15px] leading-5 font-semibold text-btn-dark">Message for {first} <span className="font-normal text-ink-2">(optional)</span></p>
        <p className="mt-1 mb-2.5 text-[14px] leading-5 text-ink-2">{first} will see this. A short note on why helps.</p>
        <div className="rounded-xl border-2 border-btn-dark px-3.5 pt-3 pb-2">
          <textarea
            aria-label={`Message for ${first}`}
            value={note}
            maxLength={MAX}
            onChange={(e) => setNote(e.target.value)}
            placeholder={`e.g. “So sorry ${first}, I’m travelling that day — would love to chat another time!”`}
            className="block h-14 w-full resize-none bg-transparent text-[15px] leading-[22px] text-btn-dark outline-none placeholder:text-ink-3"
          />
          <p className="text-right text-[13px] leading-4 text-ink-3">{note.length} / {MAX}</p>
        </div>

        <div className="mt-5 flex items-start gap-3">
          <div className="mt-0.5"><Checkbox checked={sendLink} onChange={setSendLink} label="Send my booking link" /></div>
          <div>
            <p className="text-[16px] leading-5 font-medium text-btn-dark">Send my booking link so {first} can pick another time</p>
            <p className="mt-0.5 text-[14px] leading-5 text-ink-2">They’ll see your open times for the next 30 days.</p>
          </div>
        </div>

        <p className="mt-5 flex items-center gap-2.5 rounded-xl bg-sidebar px-3.5 py-3.5 text-[13.5px] leading-5 text-btn-dark">
          <Glyph name="wallet" size={16} className="shrink-0 text-ink-2" />
          {first} gets {r.her} {formatINR(r.price)} back automatically. The slot opens up for others.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <Button tone="outline" size="md" block={false} onClick={onCancel}>Cancel</Button>
          <Button tone="live" size="md" block={false} onClick={onConfirm}>Decline request</Button>
        </div>
      </div>
    </Modal>
  );
}
