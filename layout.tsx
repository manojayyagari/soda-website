import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FIZZ / FORM — A little more life",
  description: "A playful, immersive product experience.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
