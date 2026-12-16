"use client";

import "@fontsource-variable/figtree";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/urbanist";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Customizer from "@/components/website/Customizer";
import SitePreview from "@/components/website/SitePreview";
import { COLORS, FONTS, type ColorId, type FontId } from "@/components/website/themes";
import { Button, Container, Text } from "@/components/ui";
import { ONBOARDING_KEY, useGuard } from "@/lib/guard";
import { loadProfileDraft } from "@/lib/profile-draft";

/** 3g — Your Website (Preview + Customize) */
export default function Website() {
  const allowed = useGuard("website");
  const router = useRouter();
  const [color, setColor] = useState<ColorId>("purple");
  const [font, setFont] = useState<FontId>("geist");
  const [draft] = useState(() => (typeof window === "undefined" ? null : loadProfileDraft()));
  if (!allowed) return null;

  const accent = COLORS.find((c) => c.id === color)!.value;
  const family = FONTS.find((f) => f.id === font)!.family;
  const name = draft ? `${draft.firstName} ${draft.lastName}`.trim() : "Maya Chen";

  const toDashboard = (save: boolean) => {
    if (save) { try { localStorage.setItem("creators:site-theme", JSON.stringify({ color, font })); } catch { /* ignore */ } }
    try { sessionStorage.removeItem(ONBOARDING_KEY); } catch { /* ignore */ }
    router.push("/bookings");
  };

  return (
    <main className="min-h-screen bg-action-2 font-inter">
      <Container size="md" className="flex flex-col gap-8 py-8 sm:py-10">
        <div className="flex flex-col items-center gap-1 text-center">
          <Text as="h1" variant="headline" font="inter" className="font-bold">Here&apos;s your website</Text>
          <Text variant="caption" tone="secondary" font="inter">Preview and customize the look — you can always change this later.</Text>
        </div>

        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_364px]">
          <div className="h-[420px] sm:h-[542px]">
            <SitePreview username={draft?.username || "aanya"} name={name} photo={draft?.photo ?? null} accent={accent} fontFamily={family} />
          </div>
          <Customizer color={color} font={font} onColor={setColor} onFont={setFont} />
        </div>

        <div className="flex flex-wrap gap-3">
          <Button tone="brand" weight="medium" block={false} onClick={() => toDashboard(true)}>Complete Building the Website</Button>
          <Button tone="outline" weight="medium" block={false} onClick={() => toDashboard(false)}>Skip to Dashboard</Button>
        </div>
      </Container>
    </main>
  );
}
