"use client";

import { useState } from "react";
import { formatRange, type Day } from "@/lib/availability";
import { Button, Checkbox, cn, Popover } from "../ui";

const WEEKDAYS = new Set(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);
const same = (a: Day, b: Day) => b.enabled && JSON.stringify(a.slots) === JSON.stringify(b.slots);
const join = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

function Body({ source, days, onCopy, close }: { source: Day; days: Day[]; onCopy: (names: string[]) => void; close: () => void }) {
  const others = days.filter((d) => d.name !== source.name);
  const matching = others.filter((d) => same(source, d));
  const [picked, setPicked] = useState<Set<string>>(() => {
    const differing = others.filter((d) => d.enabled && !same(source, d));
    const weekdays = differing.filter((d) => WEEKDAYS.has(d.name));
    return new Set((weekdays.length ? weekdays : differing).map((d) => d.name));
  });
  const toggle = (name: string) => setPicked((p) => { const n = new Set(p); if (n.has(name)) n.delete(name); else n.add(name); return n; });
  const n = picked.size;
  const cta = n === 0 ? "Copy" : n === 1 ? `Copy to ${[...picked][0]}` : `Copy to ${n} days`;

  return (
    <div className="flex flex-col">
      <p className="text-[15px] leading-5 font-semibold text-btn-dark">Copy {source.name}’s hours to</p>
      <p className="mt-1.5 text-[13px] leading-[18px] text-ink-2">{source.slots.map(formatRange).join(", ")}</p>
      {matching.length > 0 && (
        <p className="mt-3 rounded-lg bg-sidebar px-3 py-2.5 text-[13px] leading-[18px] text-ink">
          {join(matching.map((d) => d.name.slice(0, 3)))} already {matching.length === 1 ? "has" : "have"} these hours — nothing to copy there.
        </p>
      )}
      <ul className="mt-2.5 flex flex-col">
        {others.map((d) => {
          const isSame = same(source, d);
          return (
            <li key={d.name} className="flex h-9 items-center gap-3">
              <Checkbox label={d.name} disabled={isSame} checked={isSame || picked.has(d.name)} onChange={() => toggle(d.name)} />
              <span onClick={() => !isSame && toggle(d.name)} className={cn("flex-1 text-[14px]", isSame ? "text-btn-disabled-text" : "cursor-pointer text-ink")}>{d.name}</span>
              {isSame ? <span className="text-[12px] text-btn-disabled-text">Same hours</span> : !d.enabled ? <span className="text-[12px] text-muted">Turns it on</span> : null}
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-[12px] leading-4 text-muted">Replaces the hours on the days you pick.</p>
      <div className="mt-3.5 flex justify-end gap-2">
        <div className="w-[84px]"><Button tone="outline" size="lg" weight="semibold" onClick={close}>Cancel</Button></div>
        <Button size="lg" weight="semibold" block={false} disabled={n === 0} onClick={() => { onCopy([...picked]); close(); }}>{cta}</Button>
      </div>
    </div>
  );
}

export default function CopyHoursPopover({ source, days, disabled, onCopy }: { source: Day; days: Day[]; disabled?: boolean; onCopy: (names: string[]) => void }) {
  if (disabled) return <span className="text-[13px] text-ink-3">Copy</span>;
  return (
    <Popover
      align="right"
      panelClassName="mt-4 w-[279px] max-w-[calc(100vw-32px)] p-4"
      trigger={({ toggle, open }) => (
        <button type="button" aria-label={`Copy ${source.name}'s hours`} aria-expanded={open} onClick={toggle} className={cn("text-[13px]", open ? "font-semibold text-btn-dark" : "text-ink-3")}>Copy</button>
      )}
    >
      {({ close }) => <Body source={source} days={days} onCopy={onCopy} close={close} />}
    </Popover>
  );
}
