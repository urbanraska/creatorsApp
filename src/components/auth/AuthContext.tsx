"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Ctx = {
  email: string;
  phone: string;
  ready: boolean;
  setEmail: (v: string) => void;
  setPhone: (v: string) => void;
};

const AuthCtx = createContext<Ctx | null>(null);
const KEY = "creators:auth-flow";

/** Keeps the email / phone typed in the first step across the step routes (survives a refresh). */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [email, setEmailState] = useState("");
  const [phone, setPhoneState] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) || "{}");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEmailState(saved.email ?? "");
      setPhoneState(saved.phone ?? "");
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const persist = (next: { email: string; phone: string }) => {
    try { sessionStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };
  const setEmail = (v: string) => { setEmailState(v); persist({ email: v, phone }); };
  const setPhone = (v: string) => { setPhoneState(v); persist({ email, phone: v }); };

  return <AuthCtx.Provider value={{ email, phone, ready, setEmail, setPhone }}>{children}</AuthCtx.Provider>;
}

export function useAuthFlow() {
  const c = useContext(AuthCtx);
  if (!c) throw new Error("useAuthFlow must be used inside AuthProvider");
  return c;
}
