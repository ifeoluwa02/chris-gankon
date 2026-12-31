import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import IpdiNavbar from "@/components/IpdiNavbar";
import IpdiFooter from "@/components/IpdiFooter";
import { focusCountries } from "@/data/organization";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe2,
  MapPin,
} from "lucide-react";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://intlpeace.org";

export const metadata: Metadata = {
  title: "Focus Countries & Global Presence",
  description:
    "Explore the countries where the International Peace & Development Initiative (IPDI) is active and expanding — including Nigeria, Kenya, South Africa, Egypt, DRC, and the United States.",
  alternates: {
    canonical: "/countries",
  },
  openGraph: {
    title: "Focus Countries | International Peace & Development Initiative",
    description:
      "Uniting peace solutions across Nigeria, Kenya, South Africa, Egypt, DRC, and the United States.",
    url: `${siteUrl}/countries`,
    images: [
      {
        url: "/assets/blog/nigeria-national-assembly.jpg",
        width: 1200,
        height: 630,
        alt: "IPDI Focus Countries across Africa and the United States",
      },
    ],
  },
};

export default function CountriesPage() {
  const flagship = focusCountries[0];
  const otherCountries = focusCountries.slice(1);

  return (
    <div className="min-h-screen bg-ivory-100 text-forest-900 flex flex-col">
      <IpdiNavbar />

      <main className="flex-1">
        {/* Vibrant Forest Hero */}
        <section className="bg-forest-900 text-white py-14 sm:py-20 relative overflow-hidden">
          <div className="absolute -top-20 left-1/3 w-96 h-96 bg-forest-600/25 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ivory-200/70 hover:text-gold-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>

            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-400">
                <Globe2 className="w-4 h-4" />
                <span>GLOBAL FOOTPRINT · AFRICA &amp; UNITED STATES</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight">
                Focus Countries
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-ivory-200/85 font-light leading-relaxed">
                IPDI is establishing and deepening its presence across key
                nations of the Global South — uniting communities in Africa and
                the United States around peaceful coexistence and sustainable
                development.
              </p>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            {/* Flagship Spotlight: Nigeria */}
            <article className="bg-white rounded-3xl overflow-hidden border border-ivory-200 shadow-xl grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto bg-forest-900">
                {flagship.image && (
                  <Image
                    src={flagship.image}
                    alt={`${flagship.name} flagship focus`}
                    fill
                    priority
                    className="object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gold-500 text-forest-950 text-[10px] font-bold uppercase tracking-wider">
                  {flagship.status}
                </span>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-700">
                  <MapPin className="w-4 h-4 text-gold-600" />
                  <span>{flagship.region}</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-900">
                  {flagship.name}
                </h2>
                <p className="text-sm sm:text-base text-forest-900/80 font-light leading-relaxed">
                  {flagship.summary}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {flagship.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-forest-900/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-forest-600 shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/donate"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-500 hover:bg-gold-400 text-forest-950 text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Support Nigeria Training ($6M Goal)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/letters"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ivory-300 bg-ivory-50 hover:border-forest-600 text-forest-900 text-xs font-bold transition-colors"
                  >
                    <span>View Open Letters</span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Other Focus Countries Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherCountries.map((country) => (
                <article
                  key={country.name}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-ivory-200 shadow-sm hover:shadow-lg hover:border-gold-400/60 transition-all flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          country.status === "Global HQ & Diaspora"
                            ? "bg-forest-900 text-gold-300"
                            : "bg-gold-100 text-gold-700 border border-gold-300/60"
                        }`}
                      >
                        {country.moreInfoComingSoon && (
                          <Clock className="w-3 h-3" />
                        )}
                        <span>{country.status}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-forest-900/50">
                        {country.region}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-900">
                      {country.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-forest-900/80 font-light leading-relaxed">
                      {country.summary}
                    </p>

                    <ul className="space-y-2">
                      {country.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-start gap-2 text-xs text-forest-900/80"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-1.5 shrink-0" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-ivory-200 text-xs font-semibold">
                    {country.moreInfoComingSoon ? (
                      <span className="text-gold-600 italic">
                        More country information coming soon.
                      </span>
                    ) : (
                      <Link
                        href="/#support"
                        className="inline-flex items-center gap-1.5 text-forest-900 hover:text-gold-600 transition-colors"
                      >
                        <span>Connect With US Headquarters</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom Partner CTA */}
            <div className="bg-forest-900 text-white rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-400 block">
                  EXPANDING ACROSS THE GLOBAL SOUTH
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl font-semibold">
                  Want to Bring IPDI Peace Solutions to Your Country?
                </h2>
                <p className="text-sm text-ivory-200/80 font-light leading-relaxed">
                  Reach out as a prospective Ambassador for Peace or submit a
                  local community need for review by our Board of Directors.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/donate#community-need"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gold-500 hover:bg-gold-400 text-forest-950 text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Submit a Community Need</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/#support"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:border-gold-400 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Become an Ambassador</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <IpdiFooter />
    </div>
  );
}
