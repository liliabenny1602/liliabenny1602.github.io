import type { Metadata } from "next";
import { Daisy, Sparkle } from "@/components/Decor";
import { Stamp } from "@/components/Stamp";
import { TiltOnHover } from "@/components/TiltOnHover";
import { WorkLock } from "@/components/WorkLock";

export const metadata: Metadata = {
  title: "work ౨ৎ lilia benny",
  description: "selected web, design, ad and content projects.",
};

// Locked for now. The finished project folders are saved in components/WorkProjects.tsx.
function Padlock() {
  return (
    <svg aria-hidden viewBox="0 0 64 76" className="mx-auto w-14">
      <path d="M18 34 V22 a14 14 0 0 1 28 0 V34" fill="none" stroke="#9a98a3" strokeWidth="5" strokeLinecap="round" />
      <path d="M18 34 V22 a14 14 0 0 1 28 0 V34" fill="none" stroke="#e9e7ee" strokeWidth="1.4" strokeLinecap="round" transform="translate(-1 -1)" />
      <rect x="6" y="32" width="52" height="40" rx="8" fill="var(--wing)" stroke="var(--wingline)" strokeWidth="2" />
      <circle cx="32" cy="49" r="5" fill="var(--berry)" />
      <path d="M32 52 V61" stroke="var(--berry)" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  );
}

export default function Work() {
  return (
    <section className="px-5 pt-20 sm:px-10">
      <div className="relative mx-auto max-w-md">
        <Sparkle className="animate-twinkle absolute -left-6 top-12 z-10" size={40} />
        <Daisy className="absolute -right-4 bottom-16 z-10 rotate-12" size={48} />
        <div className="animate-settle">
          <TiltOnHover>
            <Stamp>
              <div className="bg-paper px-6 py-12 text-center shadow-[0_6px_14px_rgba(120,40,62,0.16)] sm:px-10">
                <Padlock />
                <h1 className="mt-5 font-script text-[clamp(3.2rem,12vw,4.6rem)] leading-none text-ink">Coming Soon</h1>
                <WorkLock />
              </div>
            </Stamp>
          </TiltOnHover>
        </div>
      </div>
    </section>
  );
}
