"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import AuthModal, { Heading, StepBody } from "@/components/auth/AuthModal";
import { useAuthFlow } from "@/components/auth/AuthContext";
import { Button, FormField, TextButton } from "@/components/ui";
import { accountExists, checkPassword } from "@/lib/auth";
import { useFinishAuth } from "@/lib/flow";
import { loginPasswordSchema, type LoginPasswordForm } from "@/lib/schemas";

export default function LoginPassword() {
  const router = useRouter();
  const { email, ready } = useAuthFlow();
  const finish = useFinishAuth();
  const { control, handleSubmit, setError } = useForm<LoginPasswordForm>({
    resolver: zodResolver(loginPasswordSchema),
    mode: "onSubmit",
    defaultValues: { password: "" },
  });
  const password = useWatch({ control, name: "password" });

  useEffect(() => {
    if (!ready) return;
    if (!email) router.replace("/signin");
    else if (!accountExists(email)) router.replace("/signup/password");
  }, [ready, email, router]);

  const onSubmit = ({ password }: LoginPasswordForm) => {
    if (!checkPassword(email, password)) return setError("password", { message: "Incorrect password. Try again or reset it." });
    finish(email.toLowerCase());
  };

  return (
    <AuthModal variant="heavy">
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <StepBody onBack={() => router.push("/signin")} email={email} onEdit={() => router.push("/signin")}>
          <Heading title="Enter your password" sub="Welcome back! Enter your password to continue." />
          <div className="flex w-full flex-col gap-2">
            <FormField control={control} name="password" type="password" passwordToggle placeholder="Enter your password" autoComplete="current-password" maxLength={128} autoFocus />
            <div className="flex w-full justify-end">
              <TextButton onClick={() => router.push("/signin/reset")}>Forgot password?</TextButton>
            </div>
          </div>
          <Button type="submit" disabled={!password}>Log In</Button>
        </StepBody>
      </form>
    </AuthModal>
  );
}
