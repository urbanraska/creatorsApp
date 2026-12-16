import { cn } from "./cn";
import { Glyph } from "./Glyph";

export function Checkbox({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex size-5 shrink-0 items-center justify-center rounded-md border",
        disabled ? "border-line bg-sidebar text-btn-disabled-text" : checked ? "border-btn-dark bg-btn-dark text-white" : "border-line bg-white",
      )}
    >
      {checked && <Glyph name="check" size={13} />}
    </button>
  );
}
