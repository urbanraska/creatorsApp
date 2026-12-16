const paths = {
  home: "M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10M10 19.5v-5h4v5",
  calendar: "M4 6.5h16V20H4zM4 10.5h16M8 4v3M16 4v3M9 14.5h1.2v3M13 14.5h2.2v1.5h-2.2v1.5h2.2",
  message: "M20 11.5a8 8 0 0 1-11.9 7L4 20l1.2-3.7A8 8 0 1 1 20 11.5ZM8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01",
  chart: "M4 20h16M6.5 20v-6h3v6M12.5 20V9h3v11",
  handshake: "m11 17 2 2a1 1 0 1 0 3-3M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7-.9l.5.3a2 2 0 0 0 1.4.2L21 4M21 3l1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8",
  bolt: "M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z",
  posts: "M7 7V5h12v10h-2M3 8h14v11H3zM3 16l4-4 3 3 3-2 4 3",
  wallet: "M4 7.5h15a1 1 0 0 1 1 1V19H5a1 1 0 0 1-1-1V7.5ZM4 7.5V6a1 1 0 0 1 1-1h12M16 13.5h2",
  book: "M12 6.5C10.5 5.3 8 5 4 5v13c4 0 6.5.3 8 1.5 1.5-1.2 4-1.5 8-1.5V5c-4 0-6.5.3-8 1.5ZM12 6.5v13",
  chevronRight: "m9 6 6 6-6 6",
  chevronUp: "m6 15 6-6 6 6",
  chevronDown: "m6 9 6 6 6-6",
  arrowUpRight: "M7 17 17 7M8 7h9v9",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  video: "M3 7.5A1.5 1.5 0 0 1 4.5 6h8A1.5 1.5 0 0 1 14 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 3 16.5v-9ZM14 10.5l5-3v9l-5-3",
  phone: "M6.6 3.5H9l1.4 4-1.8 1.2a11 11 0 0 0 5.7 5.7l1.2-1.8 4 1.4v2.4a2 2 0 0 1-2.2 2A15 15 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7.5V12l3 2",
  trendUp: "M3 17l6-6 4 4 8-8M15 7h6v6",
  radio: "M12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.7 6a9 9 0 0 0 0 12M18.3 6a9 9 0 0 1 0 12",
  sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z",
  dots: "M5 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM19 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
  chevronLeft: "m15 6-6 6 6 6",
  dollar: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM14.6 9.3c-.4-.9-1.4-1.4-2.6-1.4-1.5 0-2.5.8-2.5 1.9 0 2.4 5 1.3 5 3.7 0 1.2-1.1 2-2.6 2-1.3 0-2.3-.6-2.7-1.5M12 6.6v1.3M12 15.8v1.6",
  warning: "M12 4 2.8 19.5h18.4L12 4ZM12 10v4.3M12 17.1v.1",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z",
  check: "m5 12.5 4.5 4.5L19 7.5",
  plus: "M12 5v14M5 12h14",
  shield: "M12 3 5 6v5.5c0 4.2 2.8 7.5 7 9.5 4.2-2 7-5.3 7-9.5V6l-7-3Z",
  arrowLeft: "M19 12H5M11 6l-6 6 6 6",
  logout: "M10 5H5v14h5M14 8l4 4-4 4M18 12H9",
} as const;

export type GlyphName = keyof typeof paths;

/** Inline outline icon (24px grid, 1.6 stroke) — inherits colour from `currentColor`. */
export function Glyph({ name, size = 16, className }: { name: GlyphName; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d={paths[name]} />
    </svg>
  );
}
