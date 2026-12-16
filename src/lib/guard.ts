"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { currentUser, needsProfile } from "./auth";

export const ONBOARDING_KEY = "creators:onboarding";

/**
 * Route guard that mirrors the Figma flow.
 *  - "profile":   signed in, profile NOT completed yet            (else → /bookings)
 *  - "website":   signed in, just finished the profile step        (else → /profile or /bookings)
 *  - "dashboard": signed in, profile completed                     (else → /profile)
 * Not signed in → /signin.
 */
export function useGuard(rule: "profile" | "website" | "dashboard") {
  const router = useRouter();
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const id = currentUser();
    if (!id) return router.replace("/signin");
    const pending = needsProfile(id);
    let inWebsiteStep = false;
    try { inWebsiteStep = sessionStorage.getItem(ONBOARDING_KEY) === "website"; } catch { /* ignore */ }

    if (rule === "profile" && !pending) return router.replace("/bookings");
    if (rule === "website" && !inWebsiteStep) return router.replace(pending ? "/profile" : "/bookings");
    if (rule === "dashboard" && pending) return router.replace("/profile");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOk(true);
  }, [router, rule]);

  return ok;
}
