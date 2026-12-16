import Image from "next/image";
import { Icon, Text, TextButton } from "../ui";

export default function StartHeader({ label, toggleLabel, toggleIcon, onToggle }: { label: string; toggleLabel: string; toggleIcon: string; onToggle: () => void }) {
  return (
    <>
      <Image src="/assets/brand-mark.png" width={72} height={72} alt="" className="size-[72px] rounded-full" />
      <div className="flex w-full flex-col gap-1">
        <Text as="h2" variant="headline" center>Welcome to Creators.app</Text>
        <Text tone="secondary" center>Please sign in or sign up below.</Text>
      </div>
      <div className="flex w-full items-center justify-between">
        <Text variant="bodyStrong" nowrap>{label}</Text>
        <TextButton tone="secondary" onClick={onToggle}>
          <span className="flex items-center gap-1.5">
            <Icon name={toggleIcon} size={16} />
            <span>{toggleLabel}</span>
          </span>
        </TextButton>
      </div>
    </>
  );
}
