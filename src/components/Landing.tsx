"use client";

import { Container } from "./ui";
import { WireButton, WireHeader, WirePlaceholder } from "./wire";

export default function Landing({ onSignIn }: { onSignIn: () => void }) {
  return (
    <div className="flex min-h-screen flex-col bg-white font-inter [&_p]:leading-[normal]">
      <WireHeader>
        <div className="hidden items-center gap-8 bg-white text-sm whitespace-nowrap text-wire-muted lg:flex">
          <p>Nav 1</p>
          <p>Nav 2</p>
          <p>Nav 3</p>
          <p>Nav 4</p>
        </div>
        <div className="flex items-center gap-4 sm:gap-6 lg:w-[466.667px] lg:justify-between lg:gap-0">
          <button onClick={onSignIn} className="text-right lg:w-[298px] text-sm leading-[normal] text-wire-ink">Sign In</button>
          <WireButton onClick={onSignIn}>Join as a Creator</WireButton>
        </div>
      </WireHeader>

      <div className="bg-wire-canvas py-12 sm:py-24 lg:h-[1331px] lg:overflow-hidden">
        <Container size="md" className="flex flex-col items-center gap-5">
        <p className="text-xs tracking-[1.2px] whitespace-nowrap text-wire-text">PLACEHOLDER EYEBROW TEXT</p>
        <h1 className="max-w-[760px] text-center text-3xl sm:text-5xl leading-[normal] font-bold text-wire-heading">Lo-Fi Dummy Headline Goes Here</h1>
        <p className="max-w-[560px] text-center text-base sm:text-lg text-wire-muted">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.
        </p>
        <div className="flex flex-wrap justify-center gap-3 bg-white">
          <WireButton variant="mid" onClick={onSignIn}>Get Started</WireButton>
          <WireButton variant="outline">Learn More</WireButton>
        </div>
        <WirePlaceholder label="IMAGE PLACEHOLDER" className="h-56 w-full max-w-[1000px] sm:h-[460px]" />
        </Container>
      </div>
    </div>
  );
}
