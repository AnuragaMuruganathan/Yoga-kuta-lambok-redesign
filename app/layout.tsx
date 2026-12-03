import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rascals Kuta Lombok | Boutique Stay, Dining & Wellness",
  description: "Adults-only boutique stay in Kuta, Lombok with 60 rooms, three pools, outdoor showers, restaurant, yoga, spa and recovery centre.",
  icons: { icon: "/favicon.gif" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
