"use client";

import AppShell from "@/components/app/AppShell";
import { Text } from "@/components/ui";
import { useCreator } from "@/lib/creator";
import { useGuard } from "@/lib/guard";

const greeting = () => { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"; };
const Bar = ({ w, strong }: { w: number; strong?: boolean }) => <div className={`h-[9px] rounded-full ${strong ? "bg-tile/80" : "bg-line"}`} style={{ width: w, maxWidth: "100%" }} />;

/** Home — wireframe placeholder (skeleton cards), the backdrop of the "any page" call notifications. */
export default function Home() {
  const allowed = useGuard("dashboard");
  const creator = useCreator();
  if (!allowed) return null;
  const name = (creator.username.match(/^[a-z]+/i)?.[0] ?? creator.name.split(" ")[0]).replace(/^./, (c) => c.toUpperCase());
  return (
    <AppShell>
      <header className="flex flex-col gap-4">
        <Text as="h1" variant="display" tone="dark">{greeting()}, {name}</Text>
        <Text variant="small" tone="secondary" className="text-[16px]">Here’s what’s happening with your page today.</Text>
      </header>
      <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex h-[110px] flex-col gap-3 rounded-[18px] border border-line p-5">
            <Bar w={90} strong />
            <div className="h-[21px] w-[60px] rounded-md bg-line" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="flex min-h-[379px] flex-col gap-[14px] rounded-[18px] border border-line p-5">
            <Bar w={321} strong />
            {[220, 321, 220, 321, 220].map((w, j) => <Bar key={j} w={w} />)}
          </div>
        ))}
      </div>
    </AppShell>
  );
}
