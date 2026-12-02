import Link from "next/link";
import { pages, site } from "@/lib/site";
import { Flourish } from "@/components/Decor";

export function Footer() {
  const links = [
    ...pages.map((p) => ({ ...p, external: false })),
    { href: site.linkedin, label: "linkedin", external: true },
  ];

  return (
    <footer className="relative mt-28 overflow-hidden px-5 pt-14 sm:px-10">
      <div aria-hidden className="mx-auto h-px max-w-6xl bg-ink/15" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 pt-12 text-center">
        <Flourish className="w-40 text-wingline" />
        <p className="max-w-xl font-serif text-[1.35rem] italic leading-snug text-ink/85">
          lilia benny <span className="not-italic text-berry">౨ৎ</span> freelancer
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[0.8rem] uppercase tracking-[0.18em] text-ink/75">
          {links.map((l) => (
            <li key={l.label} className="flex items-center gap-3">
              {l.external ? (
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-berry">
                  {l.label}
                </a>
              ) : (
                <Link href={l.href} className="transition-colors hover:text-berry">
                  {l.label}
                </Link>
              )}
              <span aria-hidden className="text-berry/70">
                ⟡
              </span>
            </li>
          ))}
          <li className="normal-case tracking-[0.06em]">
            {site.email ? (
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-berry">
                {site.email}
              </a>
            ) : (
              <span>[email address]</span>
            )}
          </li>
        </ul>
      </div>

      <p
        aria-hidden
        className="outline-script pointer-events-none mt-6 -mb-[0.32em] select-none whitespace-nowrap text-center font-script text-[clamp(5.5rem,20vw,17rem)] leading-[1.1]"
      >
        Lilia Benny
      </p>
    </footer>
  );
}
