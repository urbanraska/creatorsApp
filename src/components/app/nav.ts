import type { GlyphName } from "../ui";

export type NavItem = { label: string; icon: GlyphName; href?: string; badge?: number };
export type NavSection = { label: string; items: NavItem[] };

export const NAV: NavSection[] = [
  {
    label: "Overview",
    items: [
      { label: "Home", icon: "home", href: "/home" },
      { label: "Bookings", icon: "calendar", href: "/bookings" },
      { label: "Messages", icon: "message" },
      { label: "Analytics", icon: "chart" },
    ],
  },
  {
    label: "Main",
    items: [
      { label: "Brands & Work", icon: "handshake", badge: 3 },
      { label: "DM Automation", icon: "bolt" },
      { label: "Scheduling Posts", icon: "posts" },
    ],
  },
  {
    label: "More",
    items: [
      { label: "Wallet & Earnings", icon: "wallet" },
      { label: "Learn & Earn", icon: "book" },
    ],
  },
];
