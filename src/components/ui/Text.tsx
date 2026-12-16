import type { ElementType, ReactNode } from "react";
import { cn } from "./cn";

/** Type scale from the Figma file — every piece of copy goes through <Text>. */
const variants = {
  display: "text-[28px] leading-[normal] font-bold",
  headline: "text-xl leading-7 font-semibold",
  title: "text-[18px] leading-7 font-medium",
  body: "text-base leading-6",
  bodyStrong: "text-base leading-6 font-semibold",
  small: "text-sm",
  smallStrong: "text-sm font-semibold",
  label: "text-[13px] leading-[normal] font-medium",
  note: "text-[13px] leading-[normal]",
  caption: "text-xs leading-[normal]",
  captionTight: "text-xs leading-4",
  eyebrow: "text-[10.5px] leading-4 font-medium tracking-[0.2em] uppercase",
} as const;

const tones = {
  ink: "text-ink",
  secondary: "text-ink-2",
  tertiary: "text-ink-3",
  muted: "text-muted",
  danger: "text-danger",
  dangerText: "text-danger-text",
  dark: "text-btn-dark",
  inverse: "text-white",
} as const;

export type TextVariant = keyof typeof variants;
export type TextTone = keyof typeof tones;
export const textClass = (variant: TextVariant, tone: TextTone = "ink") => cn(variants[variant], tones[tone]);

type Props = {
  as?: ElementType;
  variant?: TextVariant;
  tone?: TextTone;
  /** Force a family where the Figma frame differs from the surrounding container. */
  font?: "geist" | "inter";
  nowrap?: boolean;
  center?: boolean;
  className?: string;
  children: ReactNode;
  htmlFor?: string;
};

export function Text({ as: Tag = "p", variant = "body", tone = "ink", font, nowrap, center, className, children, ...rest }: Props) {
  return (
    <Tag
      className={cn(textClass(variant, tone), font === "inter" && "font-inter", font === "geist" && "font-geist", nowrap && "whitespace-nowrap", center && "text-center", className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
