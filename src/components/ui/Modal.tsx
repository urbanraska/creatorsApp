"use client";

import { useEffect, type ReactNode } from "react";
import { cn } from "./cn";
import { useScrollLock } from "./useScrollLock";

/**
 * Generic dialog: blurred backdrop + white card. Used by every login step and the profile step.
 *  backdrop "soft"  → first screens in Figma (white/80, 2px blur); "heavy" → later steps (white/50, 9.3px blur); "dim" → app dialogs (dark 45% scrim, no blur)
 *  size     "md"    → 560px / radius 24 / Geist; "lg" → 560px / radius 20 / Inter; "sm" → 440px / radius 16 / Inter
 *  onClose  → Esc and backdrop click (omit to make the dialog non-dismissable)
 */
export function Modal({
  backdrop = "heavy",
  size = "md",
  topOnTall,
  onClose,
  label,
  children,
}: {
  backdrop?: "soft" | "heavy" | "dim";
  size?: "lg" | "md" | "sm" | "xs";
  topOnTall?: boolean;
  onClose?: () => void;
  label?: string;
  children: ReactNode;
}) {
  useScrollLock();

  useEffect(() => {
    if (!onClose) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center overflow-auto overscroll-contain",
        backdrop === "soft" && "bg-white/80 backdrop-blur-[2px]",
        backdrop === "heavy" && "bg-white/50 backdrop-blur-[9.3px]",
        backdrop === "dim" && "bg-btn-dark/45",
        topOnTall && "tall:items-start tall:pt-[222px]",
      )}
      onMouseDown={(e) => onClose && e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={cn(
          "h-fit max-h-[calc(100dvh-32px)] max-w-[calc(100vw-32px)] overflow-auto overscroll-contain border border-line bg-white",
          topOnTall && "tall:max-h-[calc(100dvh-222px-16px)]",
          size === "lg" && "w-[560px] rounded-[20px] font-inter shadow-card-md [&_p]:leading-[normal]",
          size === "md" && "w-[560px] rounded-3xl font-geist shadow-card-md",
          size === "sm" && "w-[440px] rounded-2xl font-inter shadow-card-sm [&_p]:leading-[normal]",
          size === "xs" && "w-[313px] rounded-2xl font-inter shadow-card-sm [&_p]:leading-[normal]",
        )}
      >
        {children}
      </div>
    </div>
  );
}

/** Modal divider (the hairline between sections of the sign-in card). */
export function ModalDivider() {
  return <div className="h-px bg-line-subtle" />;
}
