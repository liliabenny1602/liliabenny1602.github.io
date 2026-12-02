import type { Metadata } from "next";
import { Daisy, Padlock, Sparkle } from "@/components/Decor";
import { Stamp } from "@/components/Stamp";
import { TiltOnHover } from "@/components/TiltOnHover";
import { WorkLock } from "@/components/WorkLock";

export const metadata: Metadata = {
  title: "work ౨ৎ lilia benny",
  description: "selected web, design, ad and content projects.",
};

// Locked for now. The finished project folders are saved in components/WorkProjects.tsx.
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
