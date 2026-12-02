"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { Card, type Tone } from "@/components/Paper";
import {
  Clover,
  Daisy,
  FairyWings,
  Flourish,
  OrnateFrame,
  Padlock,
  PaperClip,
  Polaroid,
  Sparkle,
  Tape,
  WingedFrame,
} from "@/components/Decor";
import { Stamp } from "@/components/Stamp";

// A light lock: it keeps casual visitors out, but this is a static site,
// so don't put anything truly secret here.
const PASSWORD = "1602";
const STORAGE_KEY = "lb-style-guide";

async function savePng(node: HTMLElement, name: string) {
  const { toPng } = await import("html-to-image");
  const url = await toPng(node, { pixelRatio: 4, cacheBust: true });
  const a = document.createElement("a");
  a.href = url;
  a.download = `lilia-benny-${name}.png`;
  a.click();
}

/* One downloadable item: the element sits on a transparent box that becomes the PNG */
function Asset({
  name,
  label,
  note,
  children,
  boxClass = "p-6",
}: {
  name: string;
  label: string;
  note?: string;
  children: React.ReactNode;
  boxClass?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);

  async function handle() {
    if (!ref.current) return;
    setBusy(true);
    try {
      await savePng(ref.current, name);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col border border-ink/15 bg-white/50">
      <div className="flex flex-1 items-center justify-center overflow-hidden bg-[repeating-conic-gradient(#f1ece2_0_25%,#faf8f3_0_50%)] bg-[length:18px_18px] p-4">
        <div ref={ref} className={`relative inline-flex items-center justify-center ${boxClass}`}>
          {children}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-ink/15 px-4 py-3">
        <div>
          <p className="font-serif text-[1.15rem] leading-tight">{label}</p>
          {note && <p className="font-type text-[0.75rem] text-ink/60">{note}</p>}
        </div>
        <button
          type="button"
          onClick={handle}
          disabled={busy}
          className="shrink-0 rounded-[2px] border border-ink/70 px-3 py-1.5 font-type text-[0.75rem] transition-colors hover:bg-berry hover:text-paper disabled:opacity-50"
        >
          {busy ? "saving..." : "download png"}
        </button>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="pt-20">
      <h2 className="font-script text-[clamp(2.4rem,4vw,3rem)] leading-none">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

const colors = [
  { name: "moss", hex: "#8C9A5B", use: "site border" },
  { name: "parchment", hex: "#F8F5EE", use: "page background" },
  { name: "paper", hex: "#FBF8EF", use: "cream cards" },
  { name: "petal", hex: "#ECC1CD", use: "pink cards" },
  { name: "blush", hex: "#D59AAB", use: "pink folder" },
  { name: "sky", hex: "#CDDBE7", use: "blue cards" },
  { name: "sage", hex: "#B7C294", use: "green cards" },
  { name: "butter", hex: "#F4EBBD", use: "tape, notes" },
  { name: "wing", hex: "#F3C3D3", use: "fairy wing fill" },
  { name: "wingline", hex: "#DF8EAB", use: "fairy wing lines" },
  { name: "stamp", hex: "#F5CED8", use: "postage stamp" },
  { name: "berry", hex: "#A8506B", use: "buttons, links" },
  { name: "ink", hex: "#2E2B29", use: "writing" },
];

const fonts = [
  { name: "Pinyon Script", cls: "font-script text-[2.6rem] leading-none", sample: "Lilia Benny", use: "name, page names. Capitalize each word." },
  { name: "Cormorant Garamond", cls: "font-serif text-[2rem] font-medium leading-tight", sample: "i design, run and grow", use: "headlines, lowercase" },
  { name: "Work Sans", cls: "font-sans text-[1.1rem]", sample: "websites, design systems, paid ads", use: "reading text, menu" },
  { name: "Courier Prime", cls: "font-type text-[1.05rem]", sample: "good for: new sites", use: "typewriter labels, forms" },
];

const symbols = ["౨ৎ", "୨ৎ", "᭪༊", "⟡", "ʚ", "♡", "ʚ♡ɞ", "•"];

const cardTones: Tone[] = ["paper", "petal", "sky", "sage", "butter"];

function Guide() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-10 pt-14 sm:px-10">
      <h1 className="font-script text-[clamp(3rem,7vw,4.6rem)] leading-none">Style Guide</h1>
      <p className="mt-4 max-w-xl text-ink/80">
        every piece of the lilia benny look, in one place. press &quot;download png&quot; on anything to save it with a clear
        background.
      </p>

      <Section title="Logo">
        <div className="grid gap-5 sm:grid-cols-2">
          <Asset name="logo-ink" label="logo" note="ink #2E2B29" boxClass="px-8 py-6">
            <span className="font-script text-[4rem] leading-none text-ink">Lilia Benny</span>
          </Asset>
          <Asset name="logo-berry" label="logo" note="berry #A8506B" boxClass="px-8 py-6">
            <span className="font-script text-[4rem] leading-none text-berry">Lilia Benny</span>
          </Asset>
        </div>
      </Section>

      <Section title="Colors">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {colors.map((c) => (
            <Asset key={c.name} name={`color-${c.name}`} label={c.name} note={`${c.hex} · ${c.use}`} boxClass="p-0">
              <div className="h-28 w-28 border border-ink/10" style={{ background: c.hex }} />
            </Asset>
          ))}
        </div>
      </Section>

      <Section title="Fonts">
        <div className="grid gap-5 sm:grid-cols-2">
          {fonts.map((f) => (
            <Asset key={f.name} name={`font-${f.name.toLowerCase().replace(/ /g, "-")}`} label={f.name} note={f.use} boxClass="px-6 py-5">
              <span className={`${f.cls} text-ink`}>{f.sample}</span>
            </Asset>
          ))}
        </div>
      </Section>

      <Section title="Symbols">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {symbols.map((s, i) => (
            <Asset key={s} name={`symbol-${i + 1}`} label={s} boxClass="px-6 py-4">
              <span className="font-serif text-[3rem] leading-none text-ink">{s}</span>
            </Asset>
          ))}
        </div>
        <p className="mt-4 font-type text-[0.85rem] text-ink/70">never emojis. only these symbols.</p>
      </Section>

      <Section title="Illustrations">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Asset name="winged-frame" label="winged frame" boxClass="px-24 py-8">
            <WingedFrame flutter={false} className="w-40" />
          </Asset>
          <Asset name="fairy-wings" label="fairy wings">
            <FairyWings flutter={false} className="w-64" />
          </Asset>
          <Asset name="ornate-frame" label="ornate frame">
            <OrnateFrame className="w-36" />
          </Asset>
          <Asset name="polaroid" label="meadow photo">
            <Polaroid className="w-44" />
          </Asset>
          <Asset name="clover" label="four-leaf clover">
            <Clover size={120} />
          </Asset>
          <Asset name="daisy" label="daisy">
            <Daisy size={90} />
          </Asset>
          <Asset name="sparkle" label="sparkle star">
            <Sparkle size={90} />
          </Asset>
          <Asset name="paper-clip" label="paper clip">
            <PaperClip className="h-32 w-14" />
          </Asset>
          <Asset name="tape" label="washi tape" boxClass="p-0">
            <div className="relative h-16 w-40">
              <Tape className="left-4 top-4 h-8 w-32 -rotate-3" />
            </div>
          </Asset>
          <Asset name="flourish" label="flourish">
            <Flourish className="w-64 text-wingline" />
          </Asset>
          <Asset name="padlock" label="padlock">
            <Padlock className="w-20" />
          </Asset>
          <Asset name="stamp" label="postage stamp">
            <div className="w-56">
              <Stamp>
                <div className="bg-paper px-4 py-8 text-center">
                  <span className="font-script text-[2.6rem] leading-none">Coming Soon</span>
                </div>
              </Stamp>
            </div>
          </Asset>
        </div>
      </Section>

      <Section title="Paper and Buttons">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cardTones.map((t) => (
            <Asset key={t} name={`card-${t}`} label={`${t} card`} boxClass="p-8">
              <Card tone={t} punched={t === "paper"} className="h-32 w-48">{null}</Card>
            </Asset>
          ))}
          <Asset name="button" label="button" note="berry, square, ink shadow" boxClass="p-8">
            <span className="inline-flex items-center gap-3 whitespace-nowrap rounded-[2px] border border-ink/80 bg-berry py-3 pl-6 pr-5 text-[0.95rem] tracking-[0.04em] text-paper shadow-[3px_3px_0_var(--ink)]">
              book a call <span aria-hidden>⟡</span>
            </span>
          </Asset>
          <Asset name="label" label="typewriter label" boxClass="p-8">
            <span className="inline-block border border-ink/40 bg-paper/70 px-3 py-2 font-type text-[0.85rem]">
              <span aria-hidden>ʚ </span>good for: new sites
            </span>
          </Asset>
        </div>
      </Section>
    </div>
  );
}

export function StyleGuide() {
  // Remembers an unlock for this browser tab. null while the page is still loading.
  const remembered = useSyncExternalStore(
    () => () => {},
    () => sessionStorage.getItem(STORAGE_KEY) === "yes",
    () => null,
  );
  const [unlocked, setUnlocked] = useState(false);
  const [wrong, setWrong] = useState(false);

  if (remembered === null) return <div className="min-h-[60vh]" />;
  if (remembered || unlocked) return <Guide />;

  return (
    <section className="px-5 pt-20 sm:px-10">
      <div className="mx-auto max-w-md">
        <Stamp>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const value = new FormData(e.currentTarget).get("password");
              if (value === PASSWORD) {
                sessionStorage.setItem(STORAGE_KEY, "yes");
                setUnlocked(true);
              } else {
                setWrong(true);
              }
            }}
            className="flex flex-col items-center gap-4 bg-paper px-6 py-12 text-center sm:px-10"
          >
            <Padlock />
            <h1 className="font-script text-[clamp(2.8rem,10vw,3.8rem)] leading-none">Style Guide</h1>
            <label htmlFor="sg-password" className="sr-only">
              password
            </label>
            <input
              id="sg-password"
              name="password"
              type="password"
              inputMode="numeric"
              placeholder="password"
              autoFocus
              onChange={() => setWrong(false)}
              className="mt-2 w-full max-w-xs border border-ink/45 bg-transparent px-3 py-2.5 text-center font-type text-[1rem] tracking-[0.2em] outline-none focus:border-berry focus:bg-paper"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-3 rounded-[2px] border border-ink/80 bg-berry py-2.5 pl-6 pr-5 text-[0.95rem] text-paper shadow-[3px_3px_0_var(--ink)] transition-all hover:-translate-y-0.5"
            >
              unlock <span aria-hidden>⟡</span>
            </button>
            <p role="status" aria-live="polite" className={`font-type text-[0.85rem] ${wrong ? "visible" : "invisible"}`}>
              not quite. try again.
            </p>
          </form>
        </Stamp>
      </div>
    </section>
  );
}
