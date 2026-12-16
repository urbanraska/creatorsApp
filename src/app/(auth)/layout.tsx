"use client";

import Landing from "@/components/Landing";
import { AuthProvider } from "@/components/auth/AuthContext";

/** The landing page stays rendered behind every auth step, as in the Figma frames. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <Landing onSignIn={() => {}} />
      {children}
    </AuthProvider>
  );
}
