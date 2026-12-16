import { Glyph } from "../ui";

export default function StatCard({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <div className="rounded-[14px] border border-line bg-white p-[11px]">
      <div className="rounded-lg bg-stat px-3 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="flex size-[22px] shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent"><Glyph name="radio" size={14} /></span>
          <p className="text-[15px] text-ink-2">{label}</p>
        </div>
        <p className="mt-0.5 pl-8 text-[20px] leading-7 font-semibold text-btn-dark">{value}</p>
      </div>
      <p className="mt-3.5 flex items-center gap-2 px-2 pb-1.5 text-[14px] text-ink-2">
        <Glyph name="trendUp" size={16} className="text-success" />
        <span><b className="font-semibold text-success">{delta}</b> from last week</span>
      </p>
    </div>
  );
}
