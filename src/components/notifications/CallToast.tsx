import type { ReactNode } from "react";
import { Avatar, Button, Glyph } from "../ui";

/** Top-right call notification card (C51 "starts in 10 min" / C51b "call started"). */
export default function CallToast({ live, eyebrow, title, meta, onClose, secondary, primary }: {
  live?: boolean;
  eyebrow: ReactNode;
  title: string;
  meta: string;
  onClose: () => void;
  secondary: { label: string; onClick: () => void };
  primary: { label: string; onClick: () => void };
}) {
  return (
    <div role="alert" className="fixed top-4 right-4 z-50 w-[359px] max-w-[calc(100vw-32px)] rounded-2xl border border-line bg-white p-4 font-inter shadow-card-md sm:top-6 sm:right-6">
      <div className="flex gap-3">
        <Avatar letter={meta} size={39} />
        <div className="min-w-0 flex-1 pr-6">
          <p className={live ? "flex items-center gap-1.5 text-[11.5px] leading-4 font-semibold tracking-wide text-live uppercase" : "text-[11.5px] leading-4 font-semibold tracking-wide text-ink-3 uppercase"}>
            {live && <span className="size-2 rounded-full bg-live" aria-hidden />}
            {eyebrow}
          </p>
          <p className="mt-0.5 text-[16px] leading-5 font-semibold text-btn-dark">{title}</p>
          <p className="mt-1 text-[13px] leading-[18px] text-ink-2">{meta}</p>
        </div>
        <button type="button" aria-label="Close notification" onClick={onClose} className="absolute top-4 right-4 text-ink-2"><Glyph name="close" size={16} /></button>
      </div>
      <div className="mt-3.5 flex gap-2">
        <Button tone="outline" size="sm" onClick={secondary.onClick}>{secondary.label}</Button>
        <Button tone={live ? "live" : "dark"} size="sm" leading={<Glyph name="video" size={15} />} onClick={primary.onClick}>{primary.label}</Button>
      </div>
    </div>
  );
}
