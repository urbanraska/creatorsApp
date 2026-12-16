"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { Button, Modal, TextButton } from "../ui";

export type Guard = { dirty: boolean; save: () => Promise<void>; discard: () => void };
type Kind = "tab" | "leave";
type Pending = { href: string; kind: Kind; label?: string };
type Ctx = { register: (g: Guard | null) => void; blocks: () => boolean; go: (href: string, kind?: Kind, label?: string) => void };

const NavGuardContext = createContext<Ctx>({ register: () => {}, blocks: () => false, go: () => {} });
export const useNavGuard = () => useContext(NavGuardContext);

/** A page with unsaved edits registers a guard; every GuardedLink then asks before navigating away. */
export function useUnsavedGuard(g: Guard) {
  const { register } = useNavGuard();
  const { dirty, save, discard } = g;
  useEffect(() => {
    register({ dirty, save, discard });
    return () => register(null);
  }, [register, dirty, save, discard]);
}

export function NavGuardProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const guardRef = useRef<Guard | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  const [saving, setSaving] = useState(false);

  const register = useCallback((g: Guard | null) => { guardRef.current = g; }, []);
  const blocks = useCallback(() => !!guardRef.current?.dirty, []);
  const go = useCallback(
    (href: string, kind: Kind = "leave", label?: string) => {
      if (guardRef.current?.dirty) setPending({ href, kind, label });
      else router.push(href);
    },
    [router],
  );
  const ctx = useMemo(() => ({ register, blocks, go }), [register, blocks, go]);

  useEffect(() => {
    const onUnload = (e: BeforeUnloadEvent) => {
      if (guardRef.current?.dirty) { e.preventDefault(); e.returnValue = ""; }
    };
    window.addEventListener("beforeunload", onUnload);
    return () => window.removeEventListener("beforeunload", onUnload);
  }, []);

  const proceed = (href: string) => { setPending(null); router.push(href); };
  const onDiscard = () => { if (!pending) return; guardRef.current?.discard(); proceed(pending.href); };
  const onSave = async () => {
    if (!pending) return;
    setSaving(true);
    try { await guardRef.current?.save(); } finally { setSaving(false); }
    proceed(pending.href);
  };

  const tab = pending?.kind === "tab";
  return (
    <NavGuardContext.Provider value={ctx}>
      {children}
      {pending && (
        <Modal size="sm" backdrop="dim" label="Save changes to availability?" onClose={saving ? undefined : () => setPending(null)}>
          <div className="flex flex-col gap-5 p-6">
            <div className="flex flex-col gap-2.5">
              <h2 className="text-[18px] leading-6 font-semibold text-btn-dark">Save changes to availability?</h2>
              <p className="text-[15px] leading-[22px] text-ink-2">
                {tab
                  ? `You changed your weekly hours. Save them before you switch to ${pending.label ?? "the next tab"}, or they’ll be lost.`
                  : "You changed your weekly hours. If you leave now, these changes won’t be saved."}
              </p>
            </div>
            <div className="flex gap-2.5">
              <Button tone="outline" size="lg" weight="semibold" onClick={onDiscard} disabled={saving}>Discard</Button>
              <Button size="lg" weight="semibold" onClick={onSave} loading={saving}>{tab ? "Save availability" : "Save and leave"}</Button>
            </div>
            <div className="flex justify-center">
              <TextButton size="label" tone="dark" onClick={() => !saving && setPending(null)}>{tab ? "Stay on Availability" : "Keep editing"}</TextButton>
            </div>
          </div>
        </Modal>
      )}
    </NavGuardContext.Provider>
  );
}

/** next/link that routes through the unsaved-changes guard. */
export function GuardedLink({ href, kind = "leave", label, onClick, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string; kind?: Kind; label?: string }) {
  const { blocks, go } = useNavGuard();
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (blocks()) { e.preventDefault(); go(href, kind, label); }
      }}
    />
  );
}
