import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Globe2, Heart, ShieldCheck, Users } from "lucide-react";

export default function HeroSection() {
  const highlights = [
    {
      icon: Users,
      title: "Community Peacebuilding",
      desc: "Uniting communities across Africa & the US for dialogue and reconciliation.",
      href: "/#programs",
    },
    {
      icon: Globe2,
      title: "Global South Voices & Trends",
      desc: "Timely commentary, current events, and practical peace solutions.",
      href: "/insights",
    },
    {
      icon: Heart,
      title: "500–1,000 Peace Facilitators",
      desc: "Flagship training initiative equipping leaders across Nigeria ($6M goal).",
      href: "/donate",
    },
  ];

  return (
    <section className="relative bg-forest-950 text-white overflow-hidden">
      {/* Full-Bleed Captivating Photographic Backdrop (Peace Corps-inspired) */}
      <div className="absolute inset-0">
        <Image
          src="/assets/blog/grassroots-peacebuilding.jpg"
          alt="Communities gathered together for peacebuilding and coexistence"
          fill
          priority
          className="object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-900/80 to-forest-900/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-forest-950/35" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20 space-y-14 sm:space-y-20">
        <div className="max-w-3xl space-y-6 sm:space-y-7">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-gold-400/50 text-gold-300 text-[11px] font-bold uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span>501(c)(3) Nonprofit · Africa &amp; United States · EIN: 87-1690609</span>
          </div>

          {/* Prominent Organization Name */}
          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-gold-300">
              International Peace &amp; Development Initiative
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[66px] font-semibold tracking-tight text-white leading-[1.05] drop-shadow-sm">
              Uniting Voices for{" "}
              <span className="text-gold-300 italic font-normal">
                Peace, Coexistence
              </span>{" "}
              &amp; Development.
            </h1>
          </div>

          <p className="text-base sm:text-lg text-ivory-100/90 font-light leading-relaxed max-w-2xl">
            Ambassadors for peace and development in a world of conflict —
            particularly to people and descent of the Global South. Sharing
            timely solutions that connect Africa and the United States.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-2.5 bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-forest-950 px-8 py-4 rounded-full text-sm font-bold transition-all shadow-xl group touch-manipulation"
            >
              <Heart className="w-4 h-4 fill-forest-950/20" />
              <span>Donate &amp; Support Mission</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/insights"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-semibold transition-all touch-manipulation"
            >
              <BookOpen className="w-4 h-4 text-gold-300" />
              <span>Explore Insights &amp; Stories</span>
            </Link>
          </div>

          {/* Quick-Jump Pills */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
            <Link
              href="/about?tab=founder"
              className="px-3.5 py-1.5 rounded-full bg-forest-950/60 hover:bg-forest-900 border border-white/20 text-ivory-100 font-medium transition-colors"
            >
              About &amp; Founder
            </Link>
            <Link
              href="/countries"
              className="px-3.5 py-1.5 rounded-full bg-forest-950/60 hover:bg-forest-900 border border-white/20 text-ivory-100 font-medium transition-colors"
            >
              Focus Countries
            </Link>
            <Link
              href="/letters"
              className="px-3.5 py-1.5 rounded-full bg-forest-950/60 hover:bg-forest-900 border border-white/20 text-ivory-100 font-medium transition-colors"
            >
              Open Letters
            </Link>
          </div>
        </div>

        {/* Bottom 3-Card Modern Highlight Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group bg-forest-950/75 hover:bg-forest-900/90 backdrop-blur-md border border-white/15 hover:border-gold-400/60 rounded-2xl p-5 flex items-start gap-4 transition-all shadow-lg"
              >
                <div className="w-11 h-11 rounded-xl bg-gold-500/20 border border-gold-400/40 text-gold-300 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h2 className="text-sm sm:text-base font-bold text-white group-hover:text-gold-300 transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs text-ivory-200/80 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
