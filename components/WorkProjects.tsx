// The project folders for the Work page, saved for when it opens.
// To bring them back, render <WorkProjects /> in app/work/page.tsx.
import { Button, Card, Heading } from "@/components/Paper";
import { Flourish, PaperClip, Polaroid, Sparkle, Tape } from "@/components/Decor";

// Fill these in with real projects. Label any concept work as a concept.
// To add a photo, put it in the `public` folder and set `image: "/your-photo.jpg"`.
const projects: { name: string; services: string; wish: string; did: string; changed: string; image?: string }[] = [
  {
    name: "[project 1 name]",
    services: "[services]",
    wish: "[what the brand or concept needed]",
    did: "[your decisions and deliverables]",
    changed: "[a verified result, or what was delivered]",
  },
  {
    name: "[project 2 name]",
    services: "[services]",
    wish: "[what the brand or concept needed]",
    did: "[your decisions and deliverables]",
    changed: "[a verified result, or what was delivered]",
  },
  {
    name: "[project 3 name]",
    services: "[services]",
    wish: "[what the brand or concept needed]",
    did: "[your decisions and deliverables]",
    changed: "[a verified result, or what was delivered]",
  },
];

const folderTones = ["bg-blush", "bg-sky", "bg-sage"];

export function WorkProjects() {
  return (
    <>
      <section className="px-5 pt-20 text-center sm:px-10">
        <div className="relative mx-auto max-w-3xl">
          <Sparkle className="animate-twinkle absolute -top-3 right-4 sm:right-12" size={38} />
          <Heading as="h1" className="text-[clamp(2.8rem,6.5vw,5rem)]">
            a closer look at how i think and what i make <span className="text-berry">♡</span>
          </Heading>
          <Flourish className="mx-auto mt-8 w-48 text-wingline" />
        </div>
      </section>

      <section className="px-5 pt-24 sm:px-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-28">
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={i} className="relative">
                {/* folder tab */}
                <div
                  className={`absolute -top-10 flex h-11 max-w-[85%] items-center rounded-t-[12px] px-6 ${folderTones[i % 3]} ${
                    flip ? "right-0" : "left-0"
                  }`}
                >
                  <h2 className="truncate font-serif text-[1.15rem] font-medium sm:text-[1.3rem]">
                    <span aria-hidden className="mr-2 text-berry">
                      ୨ৎ
                    </span>
                    {p.name} <span className="text-ink/60">· {p.services}</span>
                  </h2>
                </div>

                <div
                  className={`grid gap-10 rounded-[16px] px-5 py-12 sm:px-10 md:items-center ${folderTones[i % 3]} ${
                    flip ? "rounded-tr-none md:grid-cols-[1.15fr_0.85fr]" : "rounded-tl-none md:grid-cols-[0.85fr_1.15fr]"
                  } shadow-[0_20px_40px_-20px_rgba(70,55,40,0.45)]`}
                >
                  <div className={`relative mx-auto w-60 sm:w-64 ${flip ? "md:order-2" : ""}`}>
                    <Polaroid src={p.image} alt={p.name} className={flip ? "rotate-3" : "-rotate-3"} />
                    <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" />
                  </div>

                  <Card punched className={`py-9 pl-12 pr-6 sm:pl-14 sm:pr-10 ${flip ? "md:-rotate-1" : "md:rotate-1"}`}>
                    <PaperClip className="absolute -top-6 right-8 rotate-6" />
                    <dl className="space-y-4 font-type text-[0.95rem]">
                      {[
                        ["the wish:", p.wish],
                        ["what i did:", p.did],
                        ["what changed:", p.changed],
                      ].map(([label, value]) => (
                        <div key={label} className="border border-ink/40 px-4 py-3">
                          <dt className="text-[0.7rem] uppercase tracking-[0.2em] text-ink/60">{label}</dt>
                          <dd className="mt-1 leading-snug">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </Card>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-24 flex justify-center">
          <Button href="/contact">let&apos;s talk about your project</Button>
        </div>
      </section>
    </>
  );
}
