"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import AuthModal, { Heading, StepBody } from "@/components/auth/AuthModal";
import { useAuthFlow } from "@/components/auth/AuthContext";
import { Button, ErrorLine, OtpInput, Text, TextButton } from "@/components/ui";
import { OTP_CODE, accountExists, createAccount, formatPhone, normalizePhone } from "@/lib/auth";
import { useFinishAuth } from "@/lib/flow";
import { otpSchema, type OtpForm } from "@/lib/schemas";

export default function Otp() {
  const router = useRouter();
  const { phone, ready } = useAuthFlow();
  const finish = useFinishAuth();
  const [seconds, setSeconds] = useState(30);
  const { control, handleSubmit, setError, reset } = useForm<OtpForm>({
    resolver: zodResolver(otpSchema),
    defaultValues: { code: "" },
  });
  const code = useWatch({ control, name: "code" });

  useEffect(() => {
    if (ready && !phone) router.replace("/signin/phone");
  }, [ready, phone, router]);

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  const onSubmit = ({ code }: OtpForm) => {
    if (code !== OTP_CODE) return setError("code", { message: "That code didn't match. Try again." });
    const id = normalizePhone(phone);
    if (!accountExists(id)) createAccount(id);
    finish(id);
  };

  return (
    <AuthModal variant="heavy">
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <StepBody onBack={() => router.push("/signin/phone")}>
          <Heading title="Enter verification code" sub={`We sent a 6-digit code to ${formatPhone(phone)}.`} />
          <Controller
            control={control}
            name="code"
            render={({ field, fieldState }) => (
              <>
                <OtpInput value={field.value} error={!!fieldState.error} onChange={field.onChange} onEnter={() => void handleSubmit(onSubmit)()} />
                {fieldState.error && <ErrorLine>{fieldState.error.message}</ErrorLine>}
              </>
            )}
          />
          <div className="flex w-full justify-center gap-1">
            <Text variant="captionTight" tone="secondary" nowrap>Didn&apos;t get a code?</Text>
            {seconds > 0 ? (
              <Text variant="captionTight" nowrap>Resend in 00:{String(seconds).padStart(2, "0")}</Text>
            ) : (
              <TextButton size="tiny" tone="ink" onClick={() => { setSeconds(30); reset({ code: "" }); }}>Resend code</TextButton>
            )}
          </div>
          <Button type="submit" disabled={(code ?? "").length < 6}>Verify</Button>
        </StepBody>
      </form>
    </AuthModal>
  );
}
