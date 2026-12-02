"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { pages } from "@/lib/site";

function NavLink({ href, label, active, onClick }: { href: string; label: string; active: boolean; onClick?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`relative text-[0.8rem] uppercase tracking-[0.2em] transition-colors duration-300 hover:text-berry ${
        active ? "text-berry" : "text-ink/80"
      }`}
    >
      {active && (
        <span aria-hidden className="absolute -left-3.5 top-1/2 -translate-y-1/2 text-[0.6rem]">
          ♡
        </span>
      )}
      {label}
    </Link>
  );
}

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const left = pages.slice(0, 3);
  const right = pages.slice(3);

  return (
    <header className="relative z-40 px-5 pt-5 sm:px-10 sm:pt-7">
      <nav className="mx-auto flex max-w-6xl items-center justify-between" aria-label="Main">
        <ul className="hidden flex-1 gap-9 md:flex">
          {left.map((p) => (
            <li key={p.href}>
              <NavLink {...p} active={isActive(p.href)} />
            </li>
          ))}
        </ul>

        <Link href="/" className="font-script text-[2.3rem] leading-none text-ink sm:text-[2.7rem]" aria-label="lilia benny, home">
          Lilia Benny
        </Link>

        <ul className="hidden flex-1 justify-end gap-9 md:flex">
          {right.map((p) => (
            <li key={p.href}>
              <NavLink {...p} active={isActive(p.href)} />
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="font-type text-[0.8rem] uppercase tracking-[0.2em] text-ink md:hidden"
        >
          {open ? "close" : "menu"} <span aria-hidden>⟡</span>
        </button>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="animate-fade-up absolute inset-x-5 top-full mt-2 flex flex-col gap-5 rounded-[3px] bg-paper px-7 py-6 shadow-[0_14px_28px_-12px_rgba(70,55,40,0.38)] md:hidden"
        >
          {pages.map((p) => (
            <li key={p.href}>
              <NavLink {...p} active={isActive(p.href)} onClick={() => setOpen(false)} />
            </li>
          ))}
        </ul>
      )}
      <div aria-hidden className="mx-auto mt-5 h-px max-w-6xl bg-ink/15" />
    </header>
  );
}
