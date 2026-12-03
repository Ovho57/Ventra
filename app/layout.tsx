import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VENTRA — Good businesses deserve to be discovered",
  description: "Discover businesses, explore products and shop with confidence on VENTRA."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
