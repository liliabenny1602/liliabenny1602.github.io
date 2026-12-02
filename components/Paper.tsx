// Shared building blocks: paper cards, buttons, links and headings.

import Link from "next/link";

const tones = {
  paper: "bg-paper",
  petal: "bg-petal",
  blush: "bg-blush",
  sky: "bg-sky",
  sage: "bg-sage",
  butter: "bg-butter",
} as const;

export type Tone = keyof typeof tones;

export function Card({
  tone = "paper",
  className = "",
  children,
  punched = false,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
  punched?: boolean;
}) {
  return (
    <div
      className={`relative rounded-[3px] ${tones[tone]} shadow-[0_1px_0_rgba(0,0,0,0.05),0_14px_28px_-12px_rgba(70,55,40,0.38)] ${className}`}
    >
      {punched && (
        <div aria-hidden className="absolute left-3 top-1/2 flex -translate-y-1/2 flex-col gap-10">
          <span className="size-3 rounded-full bg-parchment shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]" />
          <span className="size-3 rounded-full bg-parchment shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]" />
        </div>
      )}
      {children}
    </div>
  );
}

export function Button({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center gap-3 whitespace-nowrap rounded-[2px] border border-ink/80 bg-berry py-3 pl-6 pr-5 text-[0.95rem] tracking-[0.04em] text-paper shadow-[3px_3px_0_var(--ink)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_var(--ink)] active:translate-y-0 active:shadow-[1px_1px_0_var(--ink)] ${className}`}
    >
      {children}
      <span aria-hidden className="transition-transform duration-300 group-hover:rotate-90">
        ⟡
      </span>
    </Link>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 text-berry ${className}`}>
      <span aria-hidden>⟡</span>
      <span className="border-b border-berry/40 pb-0.5 transition-colors duration-300 group-hover:border-berry">{children}</span>
    </Link>
  );
}

/* The page name above each page's headline, in cursive script */
export function Kicker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-script text-[clamp(2.2rem,4vw,2.8rem)] leading-none text-berry ${className}`}>{children}</p>;
}

export function Heading({
  symbol,
  children,
  as: Tag = "h2",
  className = "",
}: {
  symbol?: string;
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag className={`font-serif font-medium lowercase leading-[1.02] tracking-[-0.01em] text-ink ${className}`}>
      {symbol && (
        <span aria-hidden className="mr-2 inline-block text-[0.7em] text-berry">
          {symbol}
        </span>
      )}
      {children}
    </Tag>
  );
}
