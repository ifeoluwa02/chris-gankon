import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck, Sparkles } from "lucide-react";

export default function BookSection() {
  return (
    <section id="the-book" className="py-16 sm:py-24 lg:py-32 bg-[#081726] text-white relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 right-1/4 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-sky-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-gold-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 lg:gap-20 items-center">
          
          {/* Left Column: Realistic 3D Book Mockup */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[280px] sm:max-w-[340px] aspect-[1/1.49] rounded-r-2xl rounded-l-sm shadow-[20px_25px_60px_rgba(0,0,0,0.85)] overflow-hidden border-l-[6px] border-l-[#22170d] border-t border-r border-b border-white/15 transform rotate-0 lg:-rotate-2 hover:rotate-0 transition-transform duration-500 group">
              <Image
                src="/assets/book-cover.png"
                alt="Prophets with the Spirit of Balaam by Chris E. Anthony Gankon"
                fill
                priority
                className="object-cover"
              />
              
              {/* Spine shadow depth effect */}
              <div className="absolute inset-y-0 left-0 w-3 sm:w-4 bg-gradient-to-r from-black/60 via-black/20 to-transparent pointer-events-none" />
              {/* Subtle top gloss sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/10 pointer-events-none" />
            </div>

            <div className="flex items-center gap-2 mt-5 text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-gold-400 text-center">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>NEW RELEASE · AVAILABLE WORLDWIDE</span>
            </div>
          </div>

          {/* Right Column: Book Overview & Ordering */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-widest text-gold-400 uppercase block">
                04 / FROM THE AUTHOR
              </span>

              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                Prophets with the <span className="text-gold-400">Spirit of Balaam</span>
              </h2>

              <p className="text-base sm:text-lg lg:text-xl font-serif italic text-gold-300/90 font-light leading-snug">
                Exposing Deceptive Revelation, Seductive Spirituality &amp; the Commercialization of the Prophetic
              </p>
            </div>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 font-light leading-relaxed max-w-2xl">
              Not every prophetic voice speaks of God — some are driven by the same ancient spirit that corrupted Balaam. Drawing from the dramatic biblical account in Numbers alongside modern church patterns, <strong className="text-white font-medium">Chris E. Anthony Gankon</strong> uncovers how genuine spiritual gifting can be twisted by greed, ambition, and compromise into a tool for personal gain.
            </p>

            {/* Quick highlight points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-300 pt-1">
              <div className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-2 flex-shrink-0" />
                <span>Exposes seductive spirituality &amp; manipulation in modern churches</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-2 flex-shrink-0" />
                <span>Biblical grounding from the dramatic narrative of Numbers 22</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/book"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-navy-950 px-8 py-4 rounded-full text-sm font-semibold transition-all shadow-xl hover:shadow-gold-500/20 group touch-manipulation"
              >
                <BookOpen className="w-4 h-4 text-navy-950" />
                <span>Explore the Book &amp; Order</span>
                <ArrowRight className="w-4 h-4 text-navy-950 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400 font-light">
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              <span>Hardcover, Paperback, and Instant Digital Editions · Shopify Guest Checkout</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
