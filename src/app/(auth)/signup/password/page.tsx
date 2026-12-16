"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import AuthModal, { Heading, StepBody } from "@/components/auth/AuthModal";
import { useAuthFlow } from "@/components/auth/AuthContext";
import { Button, FormField } from "@/components/ui";
import { accountExists, createAccount } from "@/lib/auth";
import { useFinishAuth } from "@/lib/flow";
import { newPasswordSchema, type NewPasswordForm } from "@/lib/schemas";

export default function CreatePassword() {
  const router = useRouter();
  const { email, ready } = useAuthFlow();
  const finish = useFinishAuth();
  const { control, handleSubmit } = useForm<NewPasswordForm>({
    resolver: zodResolver(newPasswordSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: { password: "" },
  });
  const password = useWatch({ control, name: "password" });

  useEffect(() => {
    if (!ready) return;
    if (!email) router.replace("/signin");
    else if (accountExists(email)) router.replace("/signin/password");
  }, [ready, email, router]);

  const onSubmit = ({ password }: NewPasswordForm) => {
    createAccount(email, password);
    finish(email.toLowerCase());
  };

  return (
    <AuthModal variant="heavy">
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <StepBody onBack={() => router.push("/signin")} email={email} onEdit={() => router.push("/signin")}>
          <Heading title="Create a password" sub="You're creating a new Creators.app account." />
          <div className="flex w-full flex-col gap-3">
            <FormField
              control={control}
              name="password"
              type="password"
              passwordToggle
              placeholder="Create a password"
              autoComplete="new-password"
              maxLength={128}
              autoFocus
              helper="Use 8+ characters with a mix of letters, numbers & symbols."
            />
          </div>
          <Button type="submit" disabled={!password}>Create Account</Button>
        </StepBody>
      </form>
    </AuthModal>
  );
}
