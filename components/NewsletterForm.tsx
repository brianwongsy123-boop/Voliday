"use client";

import { useId, useState, type FormEvent } from "react";
import { submitForm } from "@/lib/submit";
import { email as emailRule } from "@/lib/validate";

/** Inline newsletter sign-up for dark backgrounds. Uses the same swappable submitForm. */
export function NewsletterForm() {
  const id = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const msg = value.trim() === "" ? "Enter your email address." : emailRule()(value);
    if (msg) return setError(msg);
    setError("");
    await submitForm("newsletter", { email: value });
    setDone(true);
  }

  if (done) return <p role="status" className="rounded-lg bg-white/10 p-4 text-sm">Thanks, you&apos;re on the list. (Preview: saved in this browser only.)</p>;

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">Email address</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id={id}
          type="email"
          autoComplete="email"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          className="min-h-11 flex-1 rounded-full border-0 bg-white px-5 text-charcoal placeholder:text-muted/70 focus:ring-2 focus:ring-white focus:outline-none"
          placeholder="you@example.com"
        />
        <button type="submit" className="btn bg-forest-900 text-sand-50 hover:bg-forest-950">Subscribe</button>
      </div>
      {error && <p id={`${id}-err`} role="alert" className="mt-2 text-sm font-medium text-white">{error}</p>}
    </form>
  );
}
