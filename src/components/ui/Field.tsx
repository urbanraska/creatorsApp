"use client";

import { useState, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
import { Controller, type Control, type FieldValues, type Path } from "react-hook-form";
import { cn } from "./cn";
import { Icon } from "./Icon";
import { Text } from "./Text";

export function FieldLabel({ htmlFor, children }: { htmlFor?: string; children: ReactNode }) {
  return (
    <Text as="label" htmlFor={htmlFor} variant="label" tone="secondary" nowrap>
      {children}
    </Text>
  );
}

/** Label + control stack (6px gap) used by the profile form. */
export function Field({ label, htmlFor, className, children }: { label: string; htmlFor?: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5 bg-white", className)}>
      <FieldLabel htmlFor={htmlFor}>{label}</FieldLabel>
      {children}
    </div>
  );
}

export function ErrorLine({ children, icon = 14 }: { children: ReactNode; icon?: 14 | 16 }) {
  return (
    <div role="alert" className="flex w-full items-center gap-1.5">
      <Icon name={icon === 16 ? "icon-warning-16" : "icon-warning"} size={icon} />
      <Text variant="caption" tone="danger" font="inter">{children}</Text>
    </div>
  );
}

export function HelperText({ children }: { children: ReactNode }) {
  return <Text variant="caption" tone="tertiary" font="inter">{children}</Text>;
}

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  value: string;
  onChange: (v: string) => void;
  error?: boolean;
  passwordToggle?: boolean;
  ref?: Ref<HTMLInputElement>;
};

/** 56px input with the Figma border / error states. Font family is inherited from the surrounding modal. */
export function TextField({ value, onChange, error, passwordToggle, type, ...rest }: TextFieldProps) {
  const [shown, setShown] = useState(false);
  const isPassword = passwordToggle && type === "password";
  return (
    <div
      className={cn(
        "relative flex h-14 w-full items-center rounded-lg bg-white px-4",
        error ? "border-[1.5px] border-danger" : "border border-line focus-within:border-ink",
      )}
    >
      <input
        {...rest}
        value={value}
        type={isPassword && shown ? "text" : type}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error || undefined}
        className={cn("h-full min-w-0 flex-1 bg-transparent p-0 text-base leading-6 outline-none placeholder:text-ink-3", error ? "text-field-error-text" : "text-ink")}
      />
      {isPassword && (
        <button type="button" aria-label={shown ? "Hide password" : "Show password"} onClick={() => setShown((s) => !s)} className={cn("ml-2 flex size-5", shown && "opacity-50")}>
          <Icon name="icon-eye" size={20} />
        </button>
      )}
    </div>
  );
}

/** TextField wired to react-hook-form; renders the error line (or optional helper) under the field. */
export function FormField<T extends FieldValues>({
  control,
  name,
  helper,
  ...props
}: { control: Control<T>; name: Path<T>; helper?: ReactNode } & Omit<TextFieldProps, "value" | "onChange" | "error" | "name">) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <>
          <TextField {...props} ref={field.ref} name={field.name} value={field.value ?? ""} onChange={field.onChange} onBlur={field.onBlur} error={!!fieldState.error} />
          {fieldState.error ? <ErrorLine>{fieldState.error.message}</ErrorLine> : helper ? <HelperText>{helper}</HelperText> : null}
        </>
      )}
    />
  );
}
