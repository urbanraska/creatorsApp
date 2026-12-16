"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { Icon, Modal, Text, TextButton } from "../ui";

/** Modal for the login steps — Esc / backdrop click returns to the landing page. */
export default function AuthModal({ variant, children }: { variant: "start" | "heavy"; children: ReactNode }) {
  const router = useRouter();
  return (
    <Modal size="md" backdrop={variant === "start" ? "soft" : "heavy"} onClose={() => router.push("/")}>
      {children}
    </Modal>
  );
}

export function Heading({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex w-full flex-col gap-1">
      <Text as="h2" variant="title">{title}</Text>
      <Text variant="body" tone="secondary">{sub}</Text>
    </div>
  );
}

/** Body of the single-column steps: back arrow, optional email chip with Edit, content. */
export function StepBody({ onBack, email, onEdit, children }: { onBack: () => void; email?: string; onEdit?: () => void; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-6 p-6 sm:p-12">
      <button type="button" aria-label="Back" onClick={onBack} className="flex items-center">
        <Icon name="icon-arrow-left" size={16} />
      </button>
      {email !== undefined && (
        <div className="flex h-14 w-full items-center justify-between rounded-lg bg-surface-base px-4 whitespace-nowrap">
          <Text className="min-w-0 truncate">{email}</Text>
          <div className="ml-3 shrink-0"><TextButton onClick={onEdit}>Edit</TextButton></div>
        </div>
      )}
      {children}
    </div>
  );
}

/** Brand mark + welcome copy + label row with mode toggle (email ⇄ mobile start screens). */
export { default as StartHeader } from "./StartHeader";
