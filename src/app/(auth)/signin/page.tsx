"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import AuthModal, { StartHeader } from "@/components/auth/AuthModal";
import { useAuthFlow } from "@/components/auth/AuthContext";
import { Button, FormField, ModalDivider, SocialButton } from "@/components/ui";
import { accountExists, createAccount } from "@/lib/auth";
import { useFinishAuth } from "@/lib/flow";
import { emailSchema, type EmailForm } from "@/lib/schemas";

export default function SignInEmail() {
  const router = useRouter();
  const { email, setEmail } = useAuthFlow();
  const finish = useFinishAuth();
  const { control, handleSubmit } = useForm<EmailForm>({
    resolver: zodResolver(emailSchema),
    mode: "onTouched",
    values: { email },
  });
  const value = useWatch({ control, name: "email" });

  const onSubmit = ({ email }: EmailForm) => {
    setEmail(email);
    // Dev note from Figma: check whether the account exists → existing: password/login; new: create password
    router.push(accountExists(email) ? "/signin/password" : "/signup/password");
  };

  const social = () => {
    const id = "social-user@example.com";
    if (!accountExists(id)) createAccount(id);
    finish(id);
  };

  return (
    <AuthModal variant="start">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center gap-6 px-6 pt-8 pb-6 sm:px-12 sm:pt-12 sm:pb-8">
        <StartHeader label="Email" toggleLabel="Use Mobile Number" toggleIcon="icon-device-mobile" onToggle={() => router.push("/signin/phone")} />
        <FormField control={control} name="email" placeholder="you@email.com" type="email" autoComplete="email" inputMode="email" maxLength={254} autoFocus />
        <Button type="submit" disabled={!value?.trim()}>Continue with Email</Button>
      </form>
      <ModalDivider />
      <div className="flex flex-col gap-3 px-6 pt-6 pb-8 sm:px-12 sm:pt-8 sm:pb-12">
        <SocialButton icon="google" onClick={social}>Sign in with Google</SocialButton>
        <SocialButton icon="apple" onClick={social}>Sign in with Apple</SocialButton>
      </div>
    </AuthModal>
  );
}
