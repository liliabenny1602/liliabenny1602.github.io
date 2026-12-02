import type { Metadata } from "next";
import { Card, Heading, Kicker } from "@/components/Paper";
import { ContactForm } from "@/components/ContactForm";
import { Daisy, FairyWings, PaperClip, Sparkle, Tape } from "@/components/Decor";

export const metadata: Metadata = {
  title: "contact lilia benny ♡",
  description: "tell me about your brand and what you need help with.",
};

export default function Contact() {
  return (
    <section className="px-5 pt-20 sm:px-10">
      <div className="mx-auto max-w-3xl">
        <div className="relative text-center">
          <Sparkle className="animate-twinkle absolute -top-2 left-0 sm:left-8" size={36} />
          <Daisy className="absolute -top-4 right-2 rotate-12 sm:right-16" size={44} />
          <Kicker>Contact</Kicker>
          <Heading as="h1" className="mt-4 text-[clamp(2.5rem,6vw,4.4rem)]">
            tell me about your brand <span className="text-berry">♡</span>
          </Heading>
          <p className="mx-auto mt-5 max-w-md text-[1.08rem] leading-relaxed text-ink/80">
            share what you&apos;re building and what feels stuck. a few honest lines are enough.
          </p>
        </div>

        <div className="relative mt-16">
          <FairyWings className="absolute -right-10 -top-14 hidden w-40 rotate-12 sm:block" />
          <Card punched className="py-10 pl-12 pr-6 sm:py-12 sm:pl-16 sm:pr-12">
            <PaperClip className="absolute -top-6 left-16 -rotate-6" />
            <Tape className="-bottom-3 right-10 rotate-3" />
            <ContactForm />
          </Card>
        </div>
      </div>
    </section>
  );
}
