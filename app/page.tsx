import { Button, Card, Heading, TextLink } from "@/components/Paper";
import { Daisy, PaperClip, Polaroid, Sparkle, Tape, WingedFrame } from "@/components/Decor";
import { Stamp } from "@/components/Stamp";
import { TiltOnHover } from "@/components/TiltOnHover";
import { bookingHref } from "@/lib/site";

const plate = [
  {
    title: "build the home.",
    text: "website design, experience and design systems that make your brand feel like itself everywhere.",
    tone: "petal",
    shift: "sm:mt-0 sm:-rotate-2",
    tape: "-top-3 left-6 -rotate-6",
  },
  {
    title: "keep it glowing.",
    text: "website maintenance, so your site stays fresh, working and ready for what's next.",
    tone: "sky",
    shift: "sm:mt-16 sm:rotate-[1.5deg]",
    tape: "-top-3 right-6 rotate-3",
  },
  {
    title: "bring people in.",
    text: "paid ads and organic content with a strategy behind them.",
    tone: "sage",
    shift: "sm:mt-6 sm:-rotate-1",
    tape: "-top-3 left-1/2 -translate-x-1/2 rotate-2",
  },
] as const;

const steps = [
  { title: "we talk.", text: "you tell me about your brand and where it feels stuck." },
  { title: "we start small.", text: "one focused project shows us how we work together." },
  { title: "we keep going.", text: "a monthly retainer covers the priorities we agree on." },
];

export default function Home() {
  return (
    <>
      {/* Hero: a pink folder with everything clipped inside */}
      <section className="px-5 pt-10 sm:px-10 sm:pt-12">
        <div className="relative mx-auto max-w-6xl">
          <div className="relative rounded-[16px] bg-blush px-5 py-12 shadow-[0_20px_40px_-20px_rgba(90,40,55,0.45)] sm:px-10 lg:px-14 lg:py-16">
            <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
              <div className="relative mx-auto w-[58%] max-w-[17rem] lg:col-span-4 lg:w-[66%] lg:max-w-none">
                <div className="animate-settle [--settle-turn:-6deg]">
                  <WingedFrame className="-rotate-3" />
                </div>
                <Sparkle className="animate-twinkle absolute -right-4 -top-6" size={40} />
                <Sparkle className="animate-twinkle absolute -bottom-4 -left-6 [animation-delay:1.4s]" size={28} />
              </div>

              <div className="lg:col-span-5">
                <TiltOnHover>
                  <Card punched className="animate-settle px-8 py-11 sm:px-12 lg:rotate-1 [--settle-turn:3deg] [animation-delay:150ms]">
                    <PaperClip className="absolute -top-7 right-10 rotate-[8deg]" />
                    <Heading as="h1" className="text-[clamp(2.4rem,4.6vw,3.6rem)]">
                      i design, run and grow your brand&apos;s <em className="text-berry">online world</em>{" "}
                      <span className="text-berry">♡</span>
                    </Heading>
                    <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-ink/80">
                      websites, design systems, paid ads and organic content, looked after on retainer.
                    </p>
                    <Button href={bookingHref} className="mt-8">
                      book a call
                    </Button>
                  </Card>
                </TiltOnHover>
              </div>

              <div className="relative hidden lg:col-span-3 lg:block">
                <div className="animate-settle relative mx-auto w-[80%] [animation-delay:300ms]">
                  <Polaroid className="rotate-3" />
                  <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
                </div>
                <div aria-hidden className="ml-10 mt-6 h-20 w-28 -rotate-6 bg-sage shadow-[0_10px_20px_-10px_rgba(70,55,40,0.5)]" />
                <Daisy className="absolute -bottom-6 right-4 rotate-12" size={52} />
                <Sparkle className="animate-twinkle absolute -right-3 top-1/2 [animation-delay:.7s]" size={30} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What i can take off your plate */}
      <section className="px-5 pt-28 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:pt-6">
            <Heading symbol="୨ৎ" className="text-[clamp(2.2rem,4vw,3.2rem)]">
              what i can take off your plate
            </Heading>
            <TextLink href="/services" className="mt-7">
              explore services
            </TextLink>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 sm:gap-6 lg:col-span-8">
            {plate.map((p) => (
              <Card key={p.title} tone={p.tone} className={`px-6 pb-8 pt-9 transition-transform duration-500 hover:-translate-y-1.5 hover:rotate-0 ${p.shift}`}>
                <Tape className={p.tape} />
                <h3 className="font-serif text-[1.65rem] font-medium leading-tight">
                  <span aria-hidden className="mr-1.5 text-berry">
                    ʚ
                  </span>
                  {p.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink/80">{p.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How we work together: a page of ruled notebook paper */}
      <section className="px-5 pt-32 sm:px-10">
        <div className="relative mx-auto max-w-4xl">
          <Sparkle className="animate-twinkle absolute -left-3 -top-5 z-10" size={38} />
          <Card className="ruled overflow-hidden py-10 pl-14 pr-6 sm:-rotate-[0.6deg] sm:py-14 sm:pl-24 sm:pr-14">
            <PaperClip className="absolute -top-3 right-16 rotate-[-6deg]" />
            <Heading symbol="᭪༊" className="text-[clamp(2.1rem,3.8vw,3rem)]">
              how we work together
            </Heading>
            <ol className="mt-10 space-y-8">
              {steps.map((s, i) => (
                <li key={s.title} className="relative">
                  <span aria-hidden className="absolute -left-12 -top-3 font-script text-[3rem] leading-none text-berry sm:-left-16">
                    {i + 1}
                  </span>
                  <span className="sr-only">{i + 1}. </span>
                  <p className="text-[1.1rem] leading-[2rem]">
                    <strong className="font-serif text-[1.45rem] font-semibold">{s.title}</strong> {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </section>

      {/* Hi, i'm lilia */}
      <section className="px-5 pt-32 sm:px-10">
        <div className="mx-auto grid max-w-5xl items-center gap-14 md:grid-cols-[0.8fr_1.2fr] md:gap-4">
          <div className="relative mx-auto w-64 md:w-72">
            <Polaroid className="-rotate-[4deg]" />
            <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
            <Daisy className="absolute -bottom-5 -right-5" size={46} />
          </div>
          <Card tone="sky" className="px-8 py-10 sm:px-12 md:-ml-6 md:rotate-1">
            <Heading symbol="♡" className="text-[clamp(2.1rem,3.6vw,2.8rem)]">
              hi, i&apos;m lilia
            </Heading>
            <p className="mt-5 text-[1.08rem] leading-relaxed text-ink/85">
              i bring a computer science background and a soft spot for thoughtful details to marketing and design. i like clear
              communication, honest feedback and work that improves with every round.
            </p>
          </Card>
        </div>
      </section>

      {/* Closing call to action on a pink postage stamp */}
      <section className="px-5 pt-32 sm:px-10">
        <div className="relative mx-auto max-w-xl">
          <Sparkle className="animate-twinkle absolute -left-6 top-10 z-10" size={42} />
          <Sparkle className="animate-twinkle absolute -right-4 bottom-12 z-10 [animation-delay:2s]" size={30} />
          <TiltOnHover>
            <Stamp>
              <div className="bg-paper px-6 py-12 text-center shadow-[0_6px_14px_rgba(120,40,62,0.16)] sm:px-12">
                <Heading symbol="౨ৎ" className="text-[clamp(2rem,4.4vw,2.8rem)]">
                  have a brand world that needs some care?
                </Heading>
                <Button href="/contact" className="mt-8">
                  tell me about your brand
                </Button>
              </div>
            </Stamp>
          </TiltOnHover>
        </div>
      </section>
    </>
  );
}
