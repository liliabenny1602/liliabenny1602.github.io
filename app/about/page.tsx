import type { Metadata } from "next";
import { Button, Card, Heading, Kicker, type Tone } from "@/components/Paper";
import { Daisy, FairyWings, PaperClip, Sparkle, Tape, WingedFrame } from "@/components/Decor";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "about lilia benny ♡",
  description: "meet the marketer and designer behind the linkedin fairy.",
};

const feels: { word: string; text: string; tone: Tone; tilt: string }[] = [
  { word: "clear.", text: "you know what i'm working on and why.", tone: "petal", tilt: "sm:-rotate-2" },
  { word: "iterative.", text: "your feedback shapes each round.", tone: "sky", tilt: "sm:rotate-1 sm:mt-10" },
  { word: "kind and honest.", text: "i'll tell you what isn't working and suggest what to try.", tone: "sage", tilt: "sm:-rotate-1 sm:mt-4" },
];

const sayHelloHref = site.email ? `mailto:${site.email}` : "/contact";

export default function About() {
  return (
    <>
      <section className="px-5 pt-20 sm:px-10">
        <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Kicker>About</Kicker>
            <Heading as="h1" className="mt-4 text-[clamp(2.5rem,5.6vw,4.4rem)]">
              part marketer, part designer, part <em className="text-berry">linkedin fairy</em>{" "}
              <span className="whitespace-nowrap text-berry">ʚ♡ɞ</span>
            </Heading>

            <Card punched className="mt-12 py-10 pl-12 pr-8 sm:pl-16 sm:pr-12 lg:-rotate-[0.6deg]">
              <PaperClip className="absolute -top-6 right-10 rotate-6" />
              <p className="font-serif text-[1.5rem] italic leading-snug">
                hi, i&apos;m lilia. i help brands design, run and grow their online world.
              </p>
              <p className="mt-5 leading-relaxed text-ink/85">
                i studied computer science, specializing in big data and ai, and i have about two years of marketing experience. that
                mix helps me think about how something looks, how it works and why someone would care.
              </p>
            </Card>
          </div>

          <div className="relative mx-auto w-[62%] max-w-[19rem] lg:col-span-5 lg:w-[72%]">
            <WingedFrame className="rotate-2" />
            <Sparkle className="animate-twinkle absolute -left-8 top-4" size={40} />
            <Daisy className="absolute -bottom-2 -right-6 -rotate-12" size={54} />
          </div>
        </div>
      </section>

      <section className="px-5 pt-32 sm:px-10">
        <div className="mx-auto max-w-5xl">
          <Heading symbol="᭪༊" className="text-center text-[clamp(2.1rem,4vw,3rem)]">
            what working with me feels like
          </Heading>
          <ul className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-6">
            {feels.map((f) => (
              <li key={f.word}>
                <Card tone={f.tone} className={`h-full px-6 pb-8 pt-9 transition-transform duration-500 hover:rotate-0 ${f.tilt}`}>
                  <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
                  <p className="font-serif text-[1.7rem] font-medium leading-tight">
                    <span aria-hidden className="mr-2 text-berry">
                      •
                    </span>
                    {f.word}
                  </p>
                  <p className="mt-3 leading-relaxed text-ink/85">{f.text}</p>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 pt-32 sm:px-10">
        <div className="relative mx-auto max-w-2xl">
          <FairyWings className="absolute -top-16 left-1/2 w-56 -translate-x-1/2 opacity-90" />
          <Card tone="petal" className="relative px-8 py-12 text-center sm:px-14">
            <Heading symbol="౨ৎ" className="text-[clamp(1.9rem,3.6vw,2.6rem)]">
              why &quot;linkedin fairy&quot;?
            </Heading>
            <p className="mx-auto mt-5 max-w-lg text-[1.08rem] leading-relaxed text-ink/85">
              it&apos;s my gentler answer to the linkedin warrior. i&apos;d rather be useful, thoughtful and personal than loud.
            </p>
            <Button href={sayHelloHref} className="mt-8">
              say hello
            </Button>
          </Card>
          <Sparkle className="animate-twinkle absolute -right-4 -bottom-4" size={34} />
        </div>
      </section>
    </>
  );
}
