import { AHEAD_OPTIONS, BREAK_OPTIONS, NOTICE_OPTIONS, RECOMMENDED_RULES, type Rules } from "@/lib/availability";
import { Panel, SelectField, Text, TextButton } from "../ui";

function RuleRow({ label, value, options, unit, onChange }: { label: string; value: number; options: number[]; unit: (n: number) => string; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Text as="label" variant="small" className="text-[13.5px] font-medium">{label}</Text>
      <SelectField aria-label={label} value={value} onChange={(e) => onChange(Number(e.target.value))} className="shrink-0">
        {options.map((o) => <option key={o} value={o}>{unit(o)}</option>)}
      </SelectField>
    </div>
  );
}

export default function BookingRules({ rules, onChange }: { rules: Rules; onChange: (r: Rules) => void }) {
  return (
    <Panel title="Booking rules" description="Recommended settings — most creators keep these." className="[&>p]:mt-5">
      <div className="mt-5 flex flex-col gap-[15px]">
        <RuleRow label="Break between calls" value={rules.breakMin} options={BREAK_OPTIONS} unit={(n) => (n === 0 ? "No break" : `${n} min`)} onChange={(breakMin) => onChange({ ...rules, breakMin })} />
        <RuleRow label="Notice before a booking" value={rules.noticeHours} options={NOTICE_OPTIONS} unit={(n) => `${n} ${n === 1 ? "hour" : "hours"}`} onChange={(noticeHours) => onChange({ ...rules, noticeHours })} />
        <RuleRow label="Book up to" value={rules.aheadDays} options={AHEAD_OPTIONS} unit={(n) => `${n} days ahead`} onChange={(aheadDays) => onChange({ ...rules, aheadDays })} />
      </div>
      <div className="mt-[18px]">
        <TextButton size="label" tone="dark" onClick={() => onChange(RECOMMENDED_RULES)}>Reset to recommended</TextButton>
      </div>
    </Panel>
  );
}
