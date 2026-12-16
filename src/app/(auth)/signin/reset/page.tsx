"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import AuthModal, { Heading, StepBody } from "@/components/auth/AuthModal";
import { useAuthFlow } from "@/components/auth/AuthContext";
import { Button } from "@/components/ui";

export default function ResetRequest() {
  const router = useRouter();
  const { email, ready } = useAuthFlow();
  useEffect(() => { if (ready && !email) router.replace("/signin"); }, [ready, email, router]);

  return (
    <AuthModal variant="heavy">
      <StepBody onBack={() => router.push("/signin/password")} email={email} onEdit={() => router.push("/signin")}>
        <Heading title="Reset your password" sub="We'll send a reset link to the email above." />
        <Button onClick={() => router.push("/signin/reset-sent")}>Send Reset Link</Button>
      </StepBody>
    </AuthModal>
  );
}
