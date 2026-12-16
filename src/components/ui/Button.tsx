import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";
import { Icon } from "./Icon";
import { textClass, type TextTone } from "./Text";

type ButtonProps = {
  children: ReactNode;
  tone?: "dark" | "brand" | "outline" | "light" | "live" | "outlineLive";
  weight?: "semibold" | "medium";
  size?: "lg" | "md" | "sm" | "xs";
  block?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
  loading?: boolean;
} & Pick<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "disabled" | "type">;

const sizes = {
  md: "h-12 rounded-lg px-6 py-2 text-base leading-6",
  sm: "h-[34px] rounded-lg px-6 py-2 text-sm leading-5",
  lg: "h-[43px] rounded-[10px] px-5 text-[14.5px] leading-5",
  xs: "h-[30px] rounded-lg px-3.5 text-xs leading-4",
} as const;

const tones = {
  brand: "bg-brand text-white",
  dark: "bg-btn-dark text-white",
  outline: "border border-line bg-action-2 text-ink",
  light: "bg-white text-btn-dark",
  live: "bg-live text-white",
  outlineLive: "border border-live bg-white text-live",
} as const;

/** Primary action button — every filled / outlined button in the app comes from here. */
export function Button({ children, tone = "dark", weight = "semibold", size = "md", block = true, leading, trailing, loading, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      {...rest}
      disabled={rest.disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "flex items-center justify-center gap-2 whitespace-nowrap",
        !loading && "disabled:bg-btn-disabled disabled:text-btn-disabled-text",
        sizes[size],
        loading ? "bg-btn-dark/85 text-white" : tones[tone],
        block && "w-full",
        weight === "semibold" ? "font-semibold" : "font-medium",
      )}
    >
      {leading}
      {children}
      {trailing}
    </button>
  );
}

/** Outlined provider button (Sign in with Google / Apple). */
export function SocialButton({ icon, children, onClick }: { icon: "google" | "apple"; children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-line bg-action-2 px-6 py-2 text-base leading-6 font-semibold whitespace-nowrap text-ink"
    >
      <Icon name={icon} size={20} />
      <span>{children}</span>
    </button>
  );
}

const linkSizes = {
  base: "bodyStrong",
  label: "label",
  note: "note",
  tiny: "captionTight",
} as const;

/** Inline text-only button (Edit, Forgot password?, Resend code, Replace Photo …). */
export function TextButton({
  children,
  size = "base",
  tone = "dark",
  underline,
  font,
  ...rest
}: {
  children: ReactNode;
  size?: keyof typeof linkSizes;
  tone?: TextTone;
  underline?: boolean;
  font?: "inter";
} & Pick<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "type">) {
  return (
    <button type="button" {...rest} className={cn(textClass(linkSizes[size], tone), "whitespace-nowrap", underline && "underline", font === "inter" && "font-inter")}>
      {children}
    </button>
  );
}
