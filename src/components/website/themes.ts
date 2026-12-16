export const COLORS = [
  { id: "purple", label: "Purple", value: "#592eff" },
  { id: "charcoal", label: "Charcoal", value: "#000000" },
  { id: "orange", label: "Orange", value: "#ff4d00" },
  { id: "red", label: "Red", value: "#ee2b2b" },
] as const;

export const FONTS = [
  { id: "geist", label: "Geist", family: '"Geist Variable", system-ui, sans-serif' },
  { id: "figtree", label: "Figtree", family: '"Figtree Variable", system-ui, sans-serif' },
  { id: "dm-sans", label: "DM Sans", family: '"DM Sans Variable", system-ui, sans-serif' },
  { id: "urbanist", label: "Urbanist", family: '"Urbanist Variable", system-ui, sans-serif' },
] as const;

export type ColorId = (typeof COLORS)[number]["id"];
export type FontId = (typeof FONTS)[number]["id"];
