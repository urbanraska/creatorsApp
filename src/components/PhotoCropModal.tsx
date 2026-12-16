"use client";

import { useEffect, useRef, useState } from "react";
import { Button, Modal, Text, TextButton } from "./ui";

const BOX = 268; // crop viewport (px)
const RING = 200; // visible circle diameter (px)
const OUT = 300; // exported size (px)

function SmallImageIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      <rect x="1" y="1.5" width="10" height="9" rx="1" />
      <circle cx="4" cy="4.5" r="0.9" />
      <path d="M1.5 9.5 4.5 6.5 7 9l1.5-1.5 2 2" />
    </svg>
  );
}

/** "Crop your photo" dialog (Figma 3f — Crop Photo). Drag to reposition, slider to zoom; exports a 300×300 PNG. */
export default function PhotoCropModal({ src, onCancel, onSave }: { src: string; onCancel: () => void; onSave: (croppedUrl: string) => void }) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const drag = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);

  useEffect(() => {
    const i = new window.Image();
    i.onload = () => setImg(i);
    i.src = src;
  }, [src]);

  const base = img ? Math.max(BOX / img.naturalWidth, BOX / img.naturalHeight) : 1;
  const scale = base * zoom;
  const w = img ? img.naturalWidth * scale : 0;
  const h = img ? img.naturalHeight * scale : 0;
  // keep the circle fully covered by the image
  const clamp = (p: { x: number; y: number }, z = scale) => {
    if (!img) return p;
    const mx = Math.max(0, (img.naturalWidth * z - RING) / 2);
    const my = Math.max(0, (img.naturalHeight * z - RING) / 2);
    return { x: Math.min(mx, Math.max(-mx, p.x)), y: Math.min(my, Math.max(-my, p.y)) };
  };
  const p = clamp(pos);

  const onZoom = (z: number) => {
    setZoom(z);
    setPos((cur) => clamp(cur, base * z));
  };

  const save = () => {
    if (!img) return;
    const r = RING / 2 / scale;
    const cx = img.naturalWidth / 2 - p.x / scale;
    const cy = img.naturalHeight / 2 - p.y / scale;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = OUT;
    canvas.getContext("2d")?.drawImage(img, cx - r, cy - r, 2 * r, 2 * r, 0, 0, OUT, OUT);
    canvas.toBlob((blob) => blob && onSave(URL.createObjectURL(blob)), "image/png");
  };

  return (
    <Modal size="xs" backdrop="heavy" topOnTall onClose={onCancel} label="Crop your photo">
      <div className="flex flex-col items-center gap-3.5 px-6 pt-6 pb-[22px]">
        <Text as="h2" variant="bodyStrong" font="inter" center>Crop your photo</Text>
        <Text variant="caption" tone="muted" center className="text-[11px]">For best results, use a PNG or JPG image at least 300 × 300px.</Text>

        <div
          className="relative cursor-grab touch-none overflow-hidden rounded-lg bg-avatar active:cursor-grabbing"
          style={{ width: BOX, height: BOX, maxWidth: "100%" }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { px: e.clientX, py: e.clientY, ox: p.x, oy: p.y };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (d) setPos(clamp({ x: d.ox + e.clientX - d.px, y: d.oy + e.clientY - d.py }));
          }}
          onPointerUp={() => (drag.current = null)}
        >
          {img && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt=""
              draggable={false}
              className="pointer-events-none absolute max-w-none select-none"
              style={{ width: w, height: h, left: BOX / 2 - w / 2 + p.x, top: BOX / 2 - h / 2 + p.y }}
            />
          )}
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white" style={{ width: RING, height: RING }} />
        </div>

        <div className="flex w-full items-center gap-2.5 text-ink-2">
          <SmallImageIcon size={10} />
          <input
            type="range"
            aria-label="Zoom"
            min={1}
            max={3}
            step={0.01}
            value={zoom}
            onChange={(e) => onZoom(Number(e.target.value))}
            className="range-photo min-w-0 flex-1"
          />
          <SmallImageIcon size={13} />
        </div>

        <div className="grid w-full grid-cols-[1fr_146px] items-center gap-0">
          <TextButton size="note" tone="secondary" onClick={onCancel}>Cancel</TextButton>
          <Button size="sm" weight="medium" onClick={save} disabled={!img}>Save Photo</Button>
        </div>
      </div>
    </Modal>
  );
}
