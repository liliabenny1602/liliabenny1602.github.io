"use client";

import { useState } from "react";

// A little padlock form. Nothing is behind it yet: every try just says "soon".
export function WorkLock() {
  const [tried, setTried] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
      }}
      className="mx-auto mt-8 flex w-full max-w-xs flex-col items-center gap-4"
    >
      <label htmlFor="work-password" className="sr-only">
        password
      </label>
      <input
        id="work-password"
        type="password"
        placeholder="password"
        onChange={() => setTried(false)}
        className="w-full border border-ink/45 bg-transparent px-3 py-2.5 text-center font-type text-[1rem] tracking-[0.2em] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-berry focus:bg-paper"
      />
      <button
        type="submit"
        className="group inline-flex items-center gap-3 whitespace-nowrap rounded-[2px] border border-ink/80 bg-berry py-2.5 pl-6 pr-5 text-[0.95rem] tracking-[0.04em] text-paper shadow-[3px_3px_0_var(--ink)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_var(--ink)]"
      >
        unlock
        <span aria-hidden className="transition-transform duration-300 group-hover:rotate-90">
          ⟡
        </span>
      </button>
      <p role="status" aria-live="polite" className={`font-script text-[1.9rem] leading-none text-berry transition-opacity duration-500 ${tried ? "opacity-100" : "opacity-0"}`}>
        Coming Soon <span className="font-serif text-[0.6em]">♡</span>
      </p>
    </form>
  );
}
