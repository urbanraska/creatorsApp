"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import AuthModal, { Heading, StepBody } from "@/components/auth/AuthModal";
import { useAuthFlow } from "@/components/auth/AuthContext";
import { Button, TextButton } from "@/components/ui";

export default function ResetSent() {
  const router = useRouter();
  const { email, ready } = useAuthFlow();
  useEffect(() => { if (ready && !email) router.replace("/signin"); }, [ready, email, router]);

  return (
    <AuthModal variant="heavy">
      <StepBody onBack={() => router.push("/signin/reset")} email={email} onEdit={() => router.push("/signin")}>
        <Heading title="Check your inbox" sub={`We've sent a password reset link to ${email}.`} />
        <Button onClick={() => router.push("/signin/password")}>Back to Log In</Button>
        <TextButton size="note" tone="tertiary" font="inter" onClick={() => router.push("/signin/reset")}>
          Didn&apos;t get it? Resend link
        </TextButton>
      </StepBody>
    </AuthModal>
  );
}
