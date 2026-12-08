import Link from "next/link";
import { footerNav, site } from "@/content/site";
import { SDG_DISCLAIMER } from "@/content/sdgs";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-forest-950 text-forest-100">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo invert />
          <p className="mt-5 max-w-sm font-serif text-xl leading-snug text-sand-100">{site.tagline}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-forest-200">
            Community-led volunteer travel in Southeast Asia. Based in {site.location}.
          </p>
          <p className="mt-4 text-sm">
            <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-white">{site.email}</a>
            <span className="ml-2 text-xs text-forest-200">(placeholder)</span>
          </p>
        </div>
        <div className="grid gap-10 sm:grid-cols-3">
          {footerNav.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] !text-terracotta-200">{col.title}</h2>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-white hover:underline hover:underline-offset-4">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-6 text-xs text-forest-200 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl space-y-2"><p><strong className="text-sand-100">Sample content:</strong> {site.sampleNotice}</p><p>{SDG_DISCLAIMER}</p></div>
          <ul className="flex gap-5">
            <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
            <li>© {new Date().getFullYear()} {site.name}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
