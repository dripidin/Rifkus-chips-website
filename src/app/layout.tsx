import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const brushed = localFont({
  src: "../../public/fonts/Brushed.ttf",
  variable: "--font-brushed",
  weight: "400",
  display: "swap",
});

const walkWithMe = localFont({
  src: "../../public/fonts/Walk with me now.ttf",
  variable: "--font-walk",
  weight: "400",
  display: "swap",
});

const boricua = localFont({
  src: "../../public/fonts/Boricua.ttf",
  variable: "--font-boricua",
  weight: "400",
  display: "swap",
});

const gobold = localFont({
  src: [
    { path: "../../public/fonts/Gobold-Regular.otf", weight: "400", style: "normal" },
    { path: "../../public/fonts/Gobold-Bold.otf", weight: "700", style: "normal" },
    { path: "../../public/fonts/Gobold-High-Bold.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-gobold",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rifkus.com"),
  title: "Rifkus Chips | Taste The Crunch",
  description:
    "Rifkus — Algerian chips brand with bold flavors. Crispy Rings, Ball Puffs, and more. Harissa, Ketchup, Three Cheese, Pizza, Chicken — taste the crunch!",
  keywords: [
    "Rifkus",
    "chips",
    "Algerian chips",
    "snacks",
    "Harissa",
    "Ketchup",
    "Three Cheese",
    "Pizza flavor",
    "Ball Puffs",
    "Crispy Rings",
  ],
  openGraph: {
    title: "Rifkus Chips | Taste The Crunch",
    description: "Bold flavors. Bold crunch. Rifkus — Algeria's favorite chips.",
    images: ["/brand/Logo.png"],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rifkus Chips | Taste The Crunch",
    description: "Bold flavors. Bold crunch. Rifkus — Algeria's favorite chips.",
    images: ["/brand/Logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${brushed.variable} ${walkWithMe.variable} ${boricua.variable} ${gobold.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
