import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/RevealObserver";
import { ScrollFx } from "@/components/ScrollFx";
import { JsonLd } from "@/components/JsonLd";
import { site, t } from "@/content/site";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_SG", title: `${site.name}: ${site.tagline}`, description: site.description },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#1f3b2d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-SG" className={`${fraunces.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JS runs, so content is never hidden without it */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-forest-900 focus:px-5 focus:py-3 focus:text-sand-50">
          {t("skipToContent")}
        </a>
        <div className="bg-forest-900 px-4 py-2 text-center text-xs text-forest-100" role="note">
          <span className="font-semibold text-terracotta-200">Preview site.</span> <span className="sm:hidden">All content is illustrative sample content.</span><span className="hidden sm:inline">{site.sampleNotice}</span>
        </div>
        <Header />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer />
        <RevealObserver />
        <ScrollFx />
        <Analytics />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.name,
            url: site.url,
            slogan: site.tagline,
            description: site.description,
            email: site.email,
            areaServed: ["Laos", "Cambodia", "Indonesia", "Vietnam", "Philippines", "Thailand"],
            address: { "@type": "PostalAddress", addressCountry: "SG" },
          }}
        />
      </body>
    </html>
  );
}
