import { Card, cn, Text } from "../ui";
import { COLORS, FONTS, type ColorId, type FontId } from "./themes";

function FeatureIcon({ kind }: { kind: "image" | "card" | "link" }) {
  const common = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.2, "aria-hidden": true } as const;
  if (kind === "image")
    return (<svg {...common}><rect x="1.5" y="2.5" width="13" height="11" rx="1.5" /><circle cx="5.5" cy="6" r="1.2" /><path d="M2 12.5 6 8.5l3 3 2-2 3 3" /></svg>);
  if (kind === "card")
    return (<svg {...common}><rect x="1.5" y="3" width="13" height="10" rx="1.5" /><path d="M1.5 6.5h13M4 10.5h3" /></svg>);
  return (<svg {...common}><path d="M6.5 9.5a2.8 2.8 0 0 0 4 0l2-2a2.8 2.8 0 0 0-4-4l-.8.8M9.5 6.5a2.8 2.8 0 0 0-4 0l-2 2a2.8 2.8 0 0 0 4 4l.8-.8" /></svg>);
}

const FEATURES = [
  { icon: "image", text: "Post exclusive content for your subscribers" },
  { icon: "card", text: "Sell memberships & one-off unlocks" },
  { icon: "link", text: "Replace every other bio link with this one" },
] as const;

export default function Customizer({ color, font, onColor, onFont }: { color: ColorId; font: FontId; onColor: (c: ColorId) => void; onFont: (f: FontId) => void }) {
  return (
    <div className="flex flex-col gap-2.5">
      <Card size="lg" className="flex flex-col gap-6 rounded-2xl p-6 pb-10 shadow-card-sm">
        <div className="flex flex-col gap-2">
          <Text as="h2" variant="title" font="inter" className="font-bold">Make it yours</Text>
          <Text variant="caption" tone="secondary" font="inter" className="mt-2">Pick a look for your site. You can change this anytime.</Text>
        </div>

        <fieldset className="flex flex-col gap-3">
          <Text as="legend" variant="label" tone="secondary" font="inter" className="mb-3">Color</Text>
          <div role="radiogroup" aria-label="Color" className="flex gap-4">
            {COLORS.map((c) => (
              <button key={c.id} type="button" role="radio" aria-checked={color === c.id} aria-label={c.label} onClick={() => onColor(c.id)} className="flex w-[52px] flex-col items-center gap-1.5">
                <span className={cn("flex size-[38px] items-center justify-center rounded-full", color === c.id && "border-2 border-ink")}>
                  <span className="size-[28px] rounded-full" style={{ background: c.value }} />
                </span>
                <Text variant="captionTight" tone="secondary" font="inter" className="text-[10px]">{c.label}</Text>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3">
          <Text as="legend" variant="label" tone="secondary" font="inter" className="mb-3">Font</Text>
          <div role="radiogroup" aria-label="Font" className="flex flex-col gap-2.5">
            {FONTS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={font === f.id}
                onClick={() => onFont(f.id)}
                className={cn("flex h-[34px] items-center gap-3 rounded-lg px-4 text-left text-sm text-ink", font === f.id ? "border border-ink bg-white" : "border border-transparent bg-surface-base")}
                style={{ fontFamily: f.family }}
              >
                <span className="text-base">Aa</span>
                <span>{f.label}</span>
              </button>
            ))}
          </div>
        </fieldset>
      </Card>

      <Card size="lg" className="flex flex-col gap-4 rounded-2xl p-6 shadow-card-sm">
        {FEATURES.map((f) => (
          <div key={f.text} className="flex items-center gap-3 text-ink-2">
            <FeatureIcon kind={f.icon} />
            <Text variant="small" tone="secondary" font="inter" className="font-light">{f.text}</Text>
          </div>
        ))}
      </Card>
    </div>
  );
}
