"use client";

import { useRouter } from "next/navigation";
import { needsProfile, signIn } from "./auth";

/** After a successful login: new users go through profile + website builder, existing ones straight to the dashboard. */
export function useFinishAuth() {
  const router = useRouter();
  return (id: string) => {
    signIn(id);
    router.push(needsProfile(id) ? "/profile" : "/bookings");
  };
}
