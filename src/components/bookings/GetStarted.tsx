import type { ReactNode } from "react";
import { Button, Chip, Glyph, Text } from "../ui";

function Step({ n, title, optional, description, action }: { n: number; title: string; optional?: boolean; description: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3 p-6 sm:p-[26px]">
      <span className="flex size-[27px] items-center justify-center rounded-lg bg-chip text-xs font-medium text-ink">{n}</span>
      <div className="flex flex-wrap items-center gap-3">
        <Text as="h3" variant="title" tone="dark" className="text-[15px] leading-5 font-semibold">{title}</Text>
        {optional && <Chip size="md">Optional</Chip>}
      </div>
      <Text variant="small" tone="secondary" className="text-[12px] leading-[19px]">{description}</Text>
      {action && <div className="mt-2.5">{action}</div>}
    </div>
  );
}

/** "Get started" checklist card (2 steps). */
export default function GetStarted({ done = 0, onSetHours }: { done?: number; onSetHours?: () => void }) {
  return (
    <section className="overflow-hidden rounded-[23px] border border-line bg-white">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-6 py-3.5 sm:px-[27px]">
        <Text variant="eyebrow" tone="secondary" className="font-semibold tracking-[0.15em]">Get started · 2 steps + 2 s optional</Text>
        <div className="flex items-center gap-2.5">
          <div className="flex gap-[3px]" aria-hidden>
            {[0, 1].map((i) => <span key={i} className={`h-[3px] w-[25px] rounded-full ${i < done ? "bg-btn-dark" : "bg-line"}`} />)}
          </div>
          <Text variant="caption" tone="secondary" className="text-[11.5px]">{done} of 2 done</Text>
        </div>
      </div>
      <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0">
        <Step
          n={1}
          title="Set your hours & prices"
          description="Pick when people can book you and what each call costs — all on one page."
          action={<Button size="xs" block={false} onClick={onSetHours} leading={<Glyph name="calendar" size={12} />}>Set hours & prices</Button>}
        />
        <Step n={2} optional title="Let AI take brand calls" description="Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary." />
      </div>
    </section>
  );
}
