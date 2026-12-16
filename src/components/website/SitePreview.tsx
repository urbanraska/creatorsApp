"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import hero from "@/Images/Hero_Creator_Upload.png";
import { cn } from "../ui";

/**
 * The preview is laid out at the Figma desktop size (DESIGN_W px wide) and scaled down to fit the frame,
 * so every spacing / font size below is the real design value.
 */
const DESIGN_W = 1560;

function Scaled({ children, fontFamily }: { children: ReactNode; fontFamily: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.36);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const measure = () => { setScale(o.clientWidth / DESIGN_W); setHeight(i.offsetHeight); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={outer} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden [scrollbar-gutter:stable]">
      <div style={{ height: height * scale }}>
        <div ref={inner} style={{ width: DESIGN_W, transform: `scale(${scale})`, transformOrigin: "top left", fontFamily }} className="leading-[normal] text-ink [&_p]:leading-[normal]">
          {children}
        </div>
      </div>
    </div>
  );
}

const icon = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

function ImageGlyph({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.6" {...icon}>
      <rect x="3" y="3.5" width="18" height="17" rx="3" />
      <circle cx="8.5" cy="9" r="1.6" />
      <path d="M3.5 17.5 9 12.5l4 3.5 3-2.5 4.5 4" />
    </svg>
  );
}
const PinGlyph = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="1.7" {...icon}>
    <path d="M9 4h6l-1 5 3 3v1.5H7V12l3-3-1-5ZM12 13.5V21" />
  </svg>
);
const VerifiedGlyph = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="1.8" {...icon}>
    <path d="M12 2.8l2.4 1.6 2.9.1 1.1 2.7 2.2 1.9-.8 2.8.8 2.8-2.2 1.9-1.1 2.7-2.9.1L12 21.2l-2.4-1.6-2.9-.1-1.1-2.7-2.2-1.9.8-2.8-.8-2.8 2.2-1.9 1.1-2.7 2.9-.1L12 2.8Z" />
    <path d="m8.6 12.2 2.4 2.4 4.4-4.8" />
  </svg>
);
const ChevronDown = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" strokeWidth="2" {...icon}><path d="m6 9 6 6 6-6" /></svg>
);
const SendGlyph = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" strokeWidth="1.6" {...icon}><path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z" /></svg>
);

function Tile({ className, children }: { className?: string; children?: ReactNode }) {
  return <div className={cn("flex items-center justify-center bg-tile text-ink", className)}>{children ?? <ImageGlyph />}</div>;
}

function Grid5() {
  return (
    <div className="grid aspect-[593/366] grid-cols-[344fr_122fr_121fr] grid-rows-2 gap-[3px] overflow-hidden rounded-[22px] bg-white">
      <Tile className="row-span-2" />
      <Tile />
      <Tile />
      <Tile />
      <Tile className="relative bg-tile-dark text-white">
        <span className="text-[26px] font-semibold">+3</span>
      </Tile>
    </div>
  );
}

function Grid3() {
  return (
    <div className="grid aspect-[714/595] grid-cols-[445fr_267fr] grid-rows-2 gap-[3px] overflow-hidden rounded-[22px] bg-white">
      <Tile className="row-span-2" />
      <Tile />
      <Tile />
    </div>
  );
}

const Divider = () => <hr className="border-t border-line-subtle" />;
const HIGHLIGHTS = ["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"];

const SUBS = [
  { n: "Community", p: "₹199", d: "Community posts & Lives" },
  { n: "Inner Circle", p: "₹599", d: "Everything + 1:1 access" },
];

export default function SitePreview({ username, name, photo, accent, fontFamily }: { username: string; name: string; photo: string | null; accent: string; fontFamily: string }) {
  const accentBg: CSSProperties = { background: accent };
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card-sm">
      {/* browser chrome */}
      <div className="flex shrink-0 items-center gap-3 bg-surface-base px-3 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          {[0, 1, 2].map((i) => <span key={i} className="size-[7px] rounded-full bg-wire-border" />)}
        </div>
        <div className="max-w-[60%] truncate rounded-full bg-white px-3 py-1 text-[10px] text-ink-2">creators.app/{username}</div>
      </div>

      <Scaled fontFamily={fontFamily}>
        {/* site nav */}
        <div className="flex h-[80px] items-center justify-between border-b border-line-subtle px-[44px]">
          <div className="flex gap-10 text-[20px] font-medium">
            <span className="border-b-2 border-ink pb-1">Home</span>
            <span className="text-ink-2">Exclusive</span>
          </div>
          <div className="flex items-center gap-8 text-[20px] font-medium">
            <span>Log In</span>
            <span className="rounded-[10px] px-[26px] py-[14px] text-white" style={accentBg}>Join</span>
            <span className="text-ink-2"><SendGlyph /></span>
          </div>
        </div>

        <div className="mx-auto grid w-[1381px] grid-cols-[414px_593px_324px] items-start gap-[25px] pt-[55px] pb-[60px]">
          {/* profile */}
          <div className="flex flex-col gap-6">
            <div className="rounded-[28px] bg-surface-base pb-6">
              <div className="relative">
                <Image src={hero} alt="" width={hero.width / 4} height={hero.height / 4} priority className="h-auto w-full rounded-[28px]" />
                <div className="absolute bottom-0 left-1/2 size-[116px] -translate-x-1/2 translate-y-1/2 overflow-hidden rounded-full border-4 bg-avatar" style={{ borderColor: accent }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {photo ? <img src={photo} alt="" className="size-full object-cover" /> : <div className="size-full bg-[radial-gradient(circle_at_50%_40%,#ecc7b6,#b98a78)]" />}
                </div>
              </div>
              <div className="flex flex-col items-center px-6 pt-[70px]">
                <p className="flex items-center gap-2 text-[26px] leading-none font-semibold">
                  {name}
                  <span className="text-ink-2"><VerifiedGlyph /></span>
                </p>
                <p className="mt-[18px] px-1 text-center text-[16px] leading-5 text-ink-2">
                  Yoga teacher &amp; wellness coach · slow living advocate. Sharing what&apos;s helping me build a life that feels good, one mindful step at a time{" "}
                  <span className="font-semibold" style={{ color: accent }}>see more</span>
                </p>
                <div className="mt-6 grid w-full grid-cols-2 gap-3 text-[18px] font-semibold">
                  <span className="flex h-[52px] items-center justify-center rounded-[10px] text-white" style={accentBg}>Send Enquiry</span>
                  <span className="flex h-[52px] items-center justify-center gap-2 rounded-[10px] border border-line bg-white">Connect <ChevronDown /></span>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[20px] bg-surface-base pt-4 pb-4 pl-[14px]">
              <p className="text-[20px] font-semibold">Highlights</p>
              <div className="mt-5 flex gap-[9px]">
                {HIGHLIGHTS.map((h) => (
                  <div key={h} className="flex w-16 shrink-0 flex-col items-center gap-2">
                    <span className="size-16 rounded-2xl bg-action-2 bg-[length:12px_12px] bg-[conic-gradient(var(--color-action-2)_25%,var(--color-checker)_0_50%,var(--color-action-2)_0_75%,var(--color-checker)_0)]" />
                    <span className="text-[12px] font-medium text-ink-2">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* feed */}
          <div className="flex min-w-0 flex-col gap-[14px] pt-[15px]">
            <div className="flex gap-3 text-[15px] font-medium">
              <span className="rounded-full border border-ink bg-ink px-[22px] py-[10px] text-white">All</span>
              <span className="rounded-full border border-line bg-white px-[22px] py-[10px] text-ink-2">Members Only</span>
              <span className="rounded-full border border-line bg-white px-[22px] py-[10px] text-ink-2">Public</span>
            </div>
            <p className="mt-2 text-[17px] font-medium">Recent</p>
            <p className="flex items-center gap-1.5 text-[14px] text-ink-2"><PinGlyph /><span className="font-medium">Pinned</span><span className="text-ink-3">1h ago</span></p>
            <Grid5 />
            <p className="text-[17px]">Sunday market haul + what&apos;s in my studio bag this week</p>
            <Divider />
            <p className="text-[14px] text-ink-3">2h ago</p>
            <p className="text-[17px] leading-[22px]!">
              Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students&apos; bodies, rest is a practice not a reward, and the…{" "}
              <span className="text-[14px] font-medium">see more</span>
            </p>
            <Divider />
            <p className="text-[14px] text-ink-3">6h ago</p>
            <Grid3 />
            <p className="text-[17px]">Studio shoot</p>
            <Divider />
            <p className="text-[14px] text-ink-3">16h ago</p>
          </div>

          {/* event + subscriptions */}
          <div className="flex flex-col gap-3 pt-[28px]">
            <div className="relative flex h-[302px] flex-col justify-end overflow-hidden rounded-[28px] p-[22px] text-white" style={{ background: `linear-gradient(150deg, ${accent} 0%, color-mix(in srgb, ${accent} 30%, #18171d) 70%, #18171d 100%)` }}>
              <span className="absolute -top-[70px] -right-[60px] size-[240px] rounded-full bg-white/10" aria-hidden />
              <span className="absolute top-[22px] left-[22px] flex items-center gap-2 rounded-[8px] bg-white/20 px-3 py-[6px] text-[13px] font-medium tracking-wide">
                <span className="size-[7px] rounded-full bg-[#ff5a4d]" />UPCOMING EVENT
              </span>
              <p className="text-[22px] leading-7! font-semibold">Live Q&amp;A: Building a Slow Morning Routine</p>
              <p className="mt-3 text-[14px] text-white/70">Sun, Aug 24 · 7:00 PM</p>
              <span className="mt-3 flex h-[35px] w-fit items-center rounded-lg bg-white px-[17px] text-[14.5px] font-semibold text-ink">Set Reminder</span>
            </div>
            <div className="flex items-center justify-center gap-1" aria-hidden>
              <span className="h-[6px] w-4 rounded-full bg-ink" /><span className="size-[6px] rounded-full bg-line" /><span className="size-[6px] rounded-full bg-line" />
            </div>

            <div className="mt-3 flex items-center justify-between">
              <p className="text-[20px] font-semibold">Subscriptions</p>
              <p className="text-[15px] font-semibold">View all ›</p>
            </div>
            {SUBS.map((s) => (
              <div key={s.n} className="flex flex-col rounded-2xl border border-line bg-surface-base p-[22px]">
                <p className="text-[17px] font-semibold">{s.n}</p>
                <p className="mt-1 text-[26px] leading-9 font-bold">{s.p}<span className="ml-1 text-[14px] font-normal text-ink-3">/mo</span></p>
                <p className="mt-1 text-[14px] text-ink-2">{s.d}</p>
                <span className="mt-4 flex h-[54px] items-center justify-center rounded-lg text-[17px] font-semibold text-white" style={accentBg}>Subscribe</span>
              </div>
            ))}
          </div>
        </div>
      </Scaled>
    </div>
  );
}
