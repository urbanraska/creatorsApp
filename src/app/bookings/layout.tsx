import type { ReactNode } from "react";
import { NavGuardProvider } from "@/components/app/NavGuard";

/** Wraps every Bookings page so the unsaved-changes guard sits above both the page and the shell. */
export default function BookingsLayout({ children }: { children: ReactNode }) {
  return <NavGuardProvider>{children}</NavGuardProvider>;
}
