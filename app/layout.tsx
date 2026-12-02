import type { Metadata } from "next";
import { Pinyon_Script, Cormorant_Garamond, Work_Sans, Courier_Prime } from "next/font/google";
import "./globals.css";
import { AgentationProvider } from "@/components/AgentationProvider";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-pinyon", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const work = Work_Sans({ subsets: ["latin"], variable: "--font-work", display: "swap" });
const courier = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-courier", display: "swap" });

// Tiny font files that only contain the decorative symbols used in the copy,
// so ౨ৎ ୨ৎ ᭪༊ ⟡ ʚ♡ɞ look the same on every device.
const symbolFonts =
  "https://fonts.googleapis.com/css2?family=Noto+Sans&family=Noto+Sans+Math&family=Noto+Sans+Symbols+2&family=Noto+Sans+Telugu&family=Noto+Sans+Bengali&family=Noto+Sans+Oriya&family=Noto+Sans+Balinese&family=Noto+Serif+Tibetan&display=swap&text=" +
  encodeURIComponent("౨ৎ୨᭪༊⟡ʚɞ♡•");

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "lilia benny ౨ৎ web, design, ads and content",
  description: "websites, design systems, paid ads and organic content for brands, on retainer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${pinyon.variable} ${cormorant.variable} ${work.variable} ${courier.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={symbolFonts} />
      </head>
      <body className="font-sans antialiased p-2 sm:p-3.5">
        <div className="grain min-h-[calc(100svh-1rem)] overflow-hidden rounded-[18px] bg-parchment sm:min-h-[calc(100svh-1.75rem)] sm:rounded-[26px]">
          <Nav />
          <main>{children}</main>
          <Footer />
        </div>
        <AgentationProvider />
      </body>
    </html>
  );
}
