"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const needs = [
  "website design",
  "maintenance",
  "design systems and design",
  "paid ads",
  "organic content and strategy",
  "not sure yet",
];

const field =
  "w-full border border-ink/45 bg-transparent px-3 py-2.5 font-type text-[1rem] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-berry focus:bg-paper";
const label = "block font-type text-[0.72rem] uppercase tracking-[0.2em] text-ink/65";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (site.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(site.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        setStatus(res.ok ? "sent" : "error");
        if (res.ok) form.reset();
      } catch {
        setStatus("error");
      }
      return;
    }

    // No form service yet: open the visitor's email app with the note filled in.
    const body = [
      `name: ${data.get("name")}`,
      `email: ${data.get("email")}`,
      `brand: ${data.get("brand")}`,
      `help with: ${data.getAll("help").join(", ") || "-"}`,
      "",
      `${data.get("change")}`,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`hello from ${data.get("name")}`)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <p role="status" className="animate-fade-up py-16 text-center font-serif text-[1.7rem] italic leading-snug">
        <span className="not-italic text-berry">♡ </span>
        thank you. your note has arrived, and i&apos;ll reply by email.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            your name
          </label>
          <input id="name" name="name" required autoComplete="name" className={`${field} mt-2`} />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={`${field} mt-2`} />
        </div>
      </div>

      <div>
        <label htmlFor="brand" className={label}>
          brand name and website
        </label>
        <input id="brand" name="brand" className={`${field} mt-2`} />
      </div>

      <fieldset>
        <legend className={label}>what do you need help with?</legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {needs.map((n) => (
            <label key={n} className="cursor-pointer">
              <input type="checkbox" name="help" value={n} className="peer sr-only" />
              <span className="inline-block rounded-[2px] border border-ink/45 px-4 py-1.5 text-[0.92rem] transition-colors peer-checked:border-berry peer-checked:bg-berry peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-berry/50 hover:border-berry">
                {n}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="change" className={label}>
          what would you love to change?
        </label>
        <textarea id="change" name="change" required rows={5} className={`${field} mt-2 resize-y`} />
      </div>

      {status === "error" && (
        <p role="alert" className="text-berry">
          that didn&apos;t send. please try again in a moment.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex items-center gap-3 rounded-[2px] border border-ink/80 bg-berry py-3 pl-6 pr-5 text-[0.95rem] tracking-[0.04em] text-paper shadow-[3px_3px_0_var(--ink)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_var(--ink)] active:translate-y-0 active:shadow-[1px_1px_0_var(--ink)] disabled:opacity-60"
      >
        {status === "sending" ? "sending..." : "send it over"}
        <span aria-hidden className="transition-transform duration-300 group-hover:rotate-90">
          ⟡
        </span>
      </button>
    </form>
  );
}
