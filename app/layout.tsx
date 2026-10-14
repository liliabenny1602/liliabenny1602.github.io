import type { Metadata } from "next";
import { Pinyon_Script, Italiana } from "next/font/google";
import "./globals.css";
import { AgentationProvider } from "@/components/AgentationProvider";

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const italiana = Italiana({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "bylilia — coming soon",
  description: "Something new is on its way.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${pinyon.variable} ${italiana.variable}`}>
      <body className="font-[family-name:var(--font-display)] antialiased">
        {children}
        <AgentationProvider />
      </body>
    </html>
  );
}
