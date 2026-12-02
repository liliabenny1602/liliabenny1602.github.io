import type { Metadata } from "next";
import { Button, Card, Heading, Kicker, type Tone } from "@/components/Paper";
import { Daisy, Flourish, PaperClip, Sparkle, Tape } from "@/components/Decor";
import { bookingHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "retainer services ౨ৎ lilia benny",
  description: "website design and maintenance, design systems, paid ads and organic content strategy.",
};

const services: { title: string; text: string; goodFor: string; tone: Tone; tilt: string }[] = [
  {
    title: "website design and experience",
    text: "a website should feel easy to move through. i design pages that help visitors understand what you offer and take the next step.",
    goodFor: "new sites, redesigns and pages that feel confusing.",
    tone: "petal",
    tilt: "md:-rotate-1",
  },
  {
    title: "website maintenance",
    text: "your site needs care after launch. i handle updates, fixes and refreshes so small problems don't pile up.",
    goodFor: "busy teams without time to tend their site.",
    tone: "sky",
    tilt: "md:rotate-1 md:mt-20",
  },
  {
    title: "design systems and design",
    text: "i create the colors, type, components and rules that keep your brand consistent, then design with them.",
    goodFor: "brands whose pages and posts don't look related.",
    tone: "paper",
    tilt: "md:rotate-[0.6deg]",
  },
  {
    title: "paid ads",
    text: "i plan, run and refine ads, and check that the page after the click keeps the ad's promise.",
    goodFor: "brands ready to put budget behind a clear offer.",
    tone: "sage",
    tilt: "md:-rotate-[1.2deg] md:mt-20",
  },
  {
    title: "organic content and strategy",
    text: "i shape what you say, where you say it and how often, then help turn ideas into content.",
    goodFor: "brands posting without a clear direction.",
    tone: "butter",
    tilt: "md:-rotate-[0.5deg]",
  },
];

export default function Services() {
  return (
    <>
      <section className="px-5 pt-20 text-center sm:px-10">
        <div className="relative mx-auto max-w-3xl">
          <Sparkle className="animate-twinkle absolute -top-4 left-2 sm:left-10" size={36} />
          <Daisy className="absolute -top-2 right-4 rotate-12 sm:right-16" size={44} />
          <Kicker>Services</Kicker>
          <Heading as="h1" className="mt-4 text-[clamp(2.5rem,6vw,4.4rem)]">
            one person looking after your brand&apos;s online world <span className="text-berry">♡</span>
          </Heading>
          <Flourish className="mx-auto mt-8 w-48 text-wingline" />
        </div>
      </section>

      <section className="px-5 pt-20 sm:px-10">
        <div className="mx-auto grid max-w-5xl items-start gap-12 md:grid-cols-2 md:gap-x-10 md:gap-y-4">
          {services.map((s, i) => (
            <Card key={s.title} tone={s.tone} punched={s.tone === "paper"} className={`px-8 pb-8 pt-10 sm:px-10 ${s.tilt}`}>
              {i % 2 === 0 ? (
                <Tape className="-top-3 left-8 -rotate-3" />
              ) : (
                <PaperClip className="absolute -top-6 right-10 rotate-6" />
              )}
              <Heading as="h2" symbol="౨ৎ" className="mt-1 text-[clamp(1.8rem,3vw,2.3rem)]">
                {s.title}
              </Heading>
              <p className="mt-4 leading-relaxed text-ink/85">{s.text}</p>
              <p className="mt-6 inline-block border border-ink/40 bg-paper/70 px-3 py-2 font-type text-[0.85rem] leading-snug">
                <span aria-hidden className="text-berry">
                  ʚ{" "}
                </span>
                good for: {s.goodFor}
              </p>
            </Card>
          ))}

          <div className="relative flex flex-col items-start justify-center px-2 pt-6 md:mt-20 md:px-8">
            <Heading symbol="♡" className="text-[clamp(1.9rem,3vw,2.5rem)]">
              not sure what you need?
            </Heading>
            <p className="mt-4 max-w-sm text-[1.05rem] leading-relaxed text-ink/85">
              tell me what feels stuck, and we&apos;ll work out where to begin.
            </p>
            <Button href={bookingHref} className="mt-7">
              book a call
            </Button>
            <Sparkle className="animate-twinkle absolute bottom-2 right-6" size={30} />
          </div>
        </div>
      </section>
    </>
  );
}
