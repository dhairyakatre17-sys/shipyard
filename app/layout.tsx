import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "./components/SiteChrome";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ShipYard | Field Supply", template: "%s | ShipYard" },
  description: "A curated catalog of practical gear for life on the water.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
