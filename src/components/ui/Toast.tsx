import type { ReactNode } from "react";
import { Glyph } from "./Glyph";

/** Bottom-centre confirmation pill ("Availability saved · …"). */
export function Toast({ children, action }: { children: ReactNode; action?: { label: string; onClick: () => void } }) {
  return (
    <div role="status" className="fixed bottom-8 left-1/2 z-40 flex max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-3 rounded-xl bg-success px-5 py-[11px] text-[14px] leading-5 font-medium text-white shadow-card-md">
      <Glyph name="check" size={16} className="shrink-0" />
      <span>{children}</span>
      {action && <button type="button" onClick={action.onClick} className="font-semibold underline underline-offset-2">{action.label}</button>}
    </div>
  );
}
