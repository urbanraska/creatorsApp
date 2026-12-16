import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "Creators.app",
  description: "Creators.app — login and booking flows",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
