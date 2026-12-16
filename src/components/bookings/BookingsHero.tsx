import { Button, Glyph, Text } from "../ui";

function RequestCard() {
  return (
    <div className="absolute top-[56px] right-[106px] w-[239px] rotate-[5deg] rounded-[14px] bg-white p-3.5 shadow-card-md">
      <div className="flex items-center gap-2.5">
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-chip text-[8px] font-medium text-ink">P</span>
        <div className="min-w-0 flex-1">
          <p className="text-[12.5px] leading-4 font-semibold text-btn-dark">Priya Sharma</p>
          <p className="text-[10px] leading-4 whitespace-nowrap text-ink-2">Video · 30 min · Thu 4:00 PM</p>
        </div>
        <p className="text-[12.5px] font-semibold text-btn-dark">₹1,500</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] font-semibold">
        <span className="flex h-[31px] items-center justify-center rounded-md border border-line bg-white text-btn-dark">Decline</span>
        <span className="flex h-[31px] items-center justify-center rounded-md bg-btn-dark text-white">Accept</span>
      </div>
    </div>
  );
}

/** Decorative request card + rings shown on wide screens. */
function HeroVisual() {
  return (
    <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[520px] xl:block" aria-hidden>
      {[382, 286, 160].map((d) => (
        <span key={d} className="absolute rounded-full border border-white/10" style={{ width: d, height: d, right: 169 - d / 2, top: 182 - d / 2 }} />
      ))}
      <RequestCard />
      <span className="absolute top-[238px] right-[94px] flex h-[23px] items-center gap-1.5 rounded-full bg-white px-3 text-[10px] font-semibold text-btn-dark">
        <Glyph name="handshake" size={11} /> Nike wants a collab call
      </span>
    </div>
  );
}

/** Dark intro banner of the Bookings first-time screen. */
export default function BookingsHero({ onSetup }: { onSetup?: () => void }) {
  return (
    <section className="relative overflow-hidden rounded-[28px] bg-hero px-6 py-9 sm:px-10 sm:py-[50px] xl:px-[51px]">
      <HeroVisual />
      <div className="relative flex max-w-[520px] flex-col items-start">
        <Text variant="eyebrow" className="text-white/55">Bookings · 1:1 calls</Text>
        <h2 className="mt-5 text-[26px] leading-[32px] font-bold tracking-[-0.01em] text-white sm:text-[36px] sm:leading-[42px]">
          Get paid for your time,<br className="hidden sm:block" /> and let brands come to you
        </h2>
        <p className="mt-4 max-w-[470px] text-sm leading-[23px] text-white/75 sm:text-[14.5px]">
          Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.
        </p>
        <div className="mt-4">
          <Button tone="light" size="lg" block={false} onClick={onSetup} trailing={<Glyph name="arrowUpRight" size={14} />}>Set up bookings</Button>
        </div>
        <p className="mt-[18px] text-[11.5px] leading-[17px] text-white/50">Takes about 3 minutes. Nothing goes live until you share your link.</p>
      </div>
    </section>
  );
}
