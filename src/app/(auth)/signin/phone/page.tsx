"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import AuthModal, { StartHeader } from "@/components/auth/AuthModal";
import { useAuthFlow } from "@/components/auth/AuthContext";
import { Button, FormField, ModalDivider } from "@/components/ui";
import { phoneDigits, phoneSchema, type PhoneForm } from "@/lib/schemas";

export default function SignInPhone() {
  const router = useRouter();
  const { phone, setPhone } = useAuthFlow();
  const { control, handleSubmit } = useForm<PhoneForm>({
    resolver: zodResolver(phoneSchema),
    mode: "onTouched",
    values: { phone },
  });
  const value = useWatch({ control, name: "phone" });

  const onSubmit = ({ phone }: PhoneForm) => {
    setPhone(phoneDigits(phone));
    router.push("/signin/otp");
  };

  return (
    <AuthModal variant="start">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center gap-6 px-6 pt-8 pb-6 sm:px-12 sm:pt-12 sm:pb-8">
        <StartHeader label="Mobile number" toggleLabel="Use Email" toggleIcon="icon-envelope" onToggle={() => router.push("/signin")} />
        <FormField control={control} name="phone" placeholder="+91 00000 00000" type="tel" inputMode="tel" autoComplete="tel" maxLength={18} autoFocus />
        <Button type="submit" disabled={!value?.trim()}>Send Code</Button>
      </form>
      <ModalDivider />
    </AuthModal>
  );
}
