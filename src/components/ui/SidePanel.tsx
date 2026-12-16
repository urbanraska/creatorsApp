"use client";

import { useEffect, type ReactNode } from "react";
import { Glyph } from "./Glyph";
import { useScrollLock } from "./useScrollLock";

/** Right-hand drawer over a light scrim (request details). Esc / scrim click / ✕ close it. */
export function SidePanel({ label, onClose, children, footer }: { label: string; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  useScrollLock();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-btn-dark/20" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside role="dialog" aria-modal="true" aria-label={label} className="absolute inset-y-0 right-0 flex w-[501px] max-w-full flex-col rounded-l-[20px] bg-white font-inter shadow-card-md [&_p]:leading-[normal]">
        <button type="button" aria-label="Close" onClick={onClose} className="absolute top-7 right-7 text-btn-dark"><Glyph name="close" size={20} /></button>
        <div className="flex-1 overflow-auto overscroll-contain px-7 pt-7">{children}</div>
        {footer && <div className="mx-7 flex justify-end gap-3 border-t border-line py-4">{footer}</div>}
      </aside>
    </div>
  );
}
