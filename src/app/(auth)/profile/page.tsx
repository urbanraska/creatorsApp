"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import PhotoCropModal from "@/components/PhotoCropModal";
import { Button, Chip, cn, Field, FormField, Modal, Text, TextButton } from "@/components/ui";
import { TAKEN_USERNAMES, currentUser, markProfileDone } from "@/lib/auth";
import { ONBOARDING_KEY, useGuard } from "@/lib/guard";
import { saveProfileDraft } from "@/lib/profile-draft";
import { profileSchema, validateImage, type ProfileForm } from "@/lib/schemas";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function Profile() {
  const allowed = useGuard("profile");
  const router = useRouter();
  const [photo, setPhoto] = useState<string | null>(null);
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const { control, handleSubmit, setError, setValue, formState } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    mode: "onTouched",
    defaultValues: { firstName: "", lastName: "", username: "" },
  });
  const [first, last, username] = useWatch({ control, name: ["firstName", "lastName", "username"] });
  const takenError = formState.errors.username?.type === "taken";
  const hasError = !!uploadError || takenError;

  const onFile = (file?: File) => {
    if (!file) return;
    const err = validateImage(file);
    if (err) return setUploadError(err);
    setUploadError("");
    setCropSrc(URL.createObjectURL(file)); // opens the "Crop your photo" dialog
  };
  const closeCrop = () => setCropSrc((src) => { if (src) URL.revokeObjectURL(src); return null; });
  const saveCrop = (url: string) => {
    setPhoto((old) => { if (old) URL.revokeObjectURL(old); return url; });
    closeCrop();
  };

  const onSubmit = async (data: ProfileForm) => {
    await wait(350); // pretend availability check
    if (TAKEN_USERNAMES.includes(data.username.toLowerCase())) {
      return setError("username", { type: "taken", message: "This username is already taken." });
    }
    const id = currentUser();
    if (id) markProfileDone(id);
    try { sessionStorage.setItem(ONBOARDING_KEY, "website"); } catch { /* ignore */ }
    saveProfileDraft({ firstName: data.firstName, lastName: data.lastName, username: data.username, photo });
    router.push("/website");
  };

  if (!allowed) return null;

  const base = (username || "aanya").toLowerCase();
  const suggestions = [`${base}.${(last || "kapoor").toLowerCase().replace(/[^a-z]/g, "")}`, `${base}_k`, `its${base}`];
  const empty = !first?.trim() || !last?.trim() || !username?.trim();

  if (cropSrc) return <PhotoCropModal src={cropSrc} onCancel={closeCrop} onSave={saveCrop} />;

  return (
    <Modal size="sm" backdrop="heavy" topOnTall label="Complete your profile">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center gap-6 px-5 py-8 sm:px-10 sm:py-12">
        <Text as="h2" variant="display" center>Complete your profile</Text>
        <Text variant="small" tone="secondary" center>This is how fans will see you.</Text>

        <div className={photo ? "flex flex-col items-center gap-1.5" : ""}>
          <button type="button" aria-label={photo ? "Replace photo" : "Upload photo"} onClick={() => fileRef.current?.click()} className="relative size-[90px] overflow-hidden">
            <span className={cn("flex items-center justify-center overflow-hidden rounded-full bg-avatar", photo ? "size-[84.706px]" : "size-[90px]", uploadError && "border-2 border-danger-ring")}>
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt="" className="size-full object-cover" />
              ) : (
                <Image src="/assets/icon-user.svg" width={45} height={45} alt="" unoptimized />
              )}
            </span>
            {!photo && <span className="absolute top-[68px] left-[68px] flex size-[22px] items-center justify-center rounded-[11px] bg-ink text-sm leading-none font-bold text-white">+</span>}
          </button>
          {photo && <TextButton size="label" tone="secondary" underline onClick={() => fileRef.current?.click()}>Replace Photo</TextButton>}
        </div>
        <input ref={fileRef} type="file" accept="image/png,image/jpeg" hidden onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = ""; }} />

        {uploadError && (
          <div role="alert" className="-mt-1 flex items-start gap-1.5 bg-white">
            <Image src="/assets/icon-warning-16.svg" width={16} height={16} alt="" unoptimized />
            <Text variant="caption" tone="dangerText" center className="max-w-[331px]">{uploadError}</Text>
          </div>
        )}

        <div className="flex w-full flex-col items-start gap-6 bg-white sm:flex-row sm:gap-3">
          <Field label="First Name" htmlFor="firstName" className="w-full flex-1">
            <FormField control={control} name="firstName" id="firstName" placeholder="First name" autoComplete="given-name" maxLength={50} />
          </Field>
          <Field label="Last Name" htmlFor="lastName" className="w-full flex-1">
            <FormField control={control} name="lastName" id="lastName" placeholder="Last name" autoComplete="family-name" maxLength={50} />
          </Field>
        </div>

        <Field label="Username" htmlFor="username" className="w-full">
          <FormField control={control} name="username" id="username" placeholder="Choose a username" autoComplete="username" autoCapitalize="none" spellCheck={false} maxLength={30} />
          {takenError && (
            <div className="flex flex-wrap items-start gap-2">
              <Text variant="caption" tone="muted">Try:</Text>
              {suggestions.map((s) => (
                <Chip key={s} onClick={() => setValue("username", s, { shouldValidate: true })}>{s}</Chip>
              ))}
            </div>
          )}
        </Field>

        <Text variant="caption" tone="tertiary" nowrap>creators.app/{username?.trim() || "username"}</Text>

        <Button type="submit" tone={hasError ? "dark" : "brand"} weight="medium" disabled={empty || formState.isSubmitting}>
          {formState.isSubmitting ? "Checking…" : "Continue"}
        </Button>
      </form>
    </Modal>
  );
}
