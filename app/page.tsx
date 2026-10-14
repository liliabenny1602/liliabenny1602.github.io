import { FloralBackdrop } from "@/components/FloralBackdrop";
import { Stamp } from "@/components/Stamp";
import { TiltOnHover } from "@/components/TiltOnHover";

export default function Home() {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-rose px-5 py-16">
      <FloralBackdrop />

      <div className="animate-settle relative w-full max-w-[34rem]">
        <TiltOnHover>
          <Stamp>
            <div className="relative bg-paper px-6 py-14 text-center shadow-[0_6px_14px_rgba(120,40,62,0.16)] sm:px-12 sm:py-16">
              <h1 className="font-[family-name:var(--font-script)] text-[clamp(4.2rem,17vw,7.5rem)] leading-[0.82] text-ink">
                <span className="block -translate-x-[6%]">Coming</span>
                <span className="block translate-x-[10%]">Soon</span>
              </h1>

              <div aria-hidden className="mx-auto mt-9 flex w-40 items-center gap-3 text-berry/70">
                <span className="h-px flex-1 bg-current" />
                <span className="text-xs">✦</span>
                <span className="h-px flex-1 bg-current" />
              </div>

              <a
                href="https://www.linkedin.com/in/bylilia"
                target="_blank"
                rel="noopener noreferrer"
                className="animate-fade-up group mt-7 inline-block whitespace-nowrap text-[clamp(0.95rem,3.6vw,1.35rem)] tracking-[0.08em] sm:tracking-[0.12em] text-berry [animation-delay:400ms]"
              >
                <span className="border-b border-berry/40 pb-1 transition-colors duration-300 group-hover:border-berry">
                  say hello on linkedin
                </span>
              </a>
            </div>
          </Stamp>
        </TiltOnHover>
      </div>
    </main>
  );
}
