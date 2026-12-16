import { Panel, Text } from "../ui";

export default function BarterCard() {
  return (
    <Panel title="Barter collaborations" description="Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.">
      <p className="mt-4 flex items-start gap-2.5 text-[13.5px] leading-5 font-semibold text-btn-dark">
        <span className="mt-[7px] size-2 shrink-0 rounded-full bg-btn-dark" aria-hidden />
        Available to you — under 10,000 Instagram followers
      </p>
      <Text variant="small" tone="secondary" className="mt-3 text-[12px] leading-4">AI never takes a barter call, even if your AI agent is on. You&apos;ll handle those yourself.</Text>
    </Panel>
  );
}
