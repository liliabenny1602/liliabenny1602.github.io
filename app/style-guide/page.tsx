import type { Metadata } from "next";
import { StyleGuide } from "@/components/StyleGuide";

export const metadata: Metadata = {
  title: "style guide ౨ৎ lilia benny",
  robots: { index: false, follow: false },
};

export default function StyleGuidePage() {
  return <StyleGuide />;
}
