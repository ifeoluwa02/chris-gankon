import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BookSection() {
  return (
    <section id="the-book" className="py-16 sm:py-24 lg:py-32 bg-[#081726] text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-sky-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 lg:gap-20 items-center">
          
          {/* Left Column: Book Mockup */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[280px] sm:max-w-sm aspect-[1/1.4] bg-[#F7F4EB] text-navy-950 p-6 sm:p-10 rounded-r-2xl rounded-l-md shadow-[15px_15px_40px_rgba(0,0,0,0.6)] flex flex-col justify-between border-l-4 border-l-[#D2CAB8] border border-[#E5DFC9] transform rotate-0 lg:-rotate-2 hover:rotate-0 transition-transform duration-500">
              
              {/* Author name */}
              <div className="text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-navy-900/70">
                CHRIS ENOCH<br />ANTHONY GANKON
              </div>

              {/* Title & Arch motif */}
              <div className="space-y-4 sm:space-y-6 my-auto text-center">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-navy-900 tracking-tight">
                  New<br />book.
                </h3>
                <div className="w-24 sm:w-32 h-12 sm:h-16 mx-auto relative opacity-80">
                  <Image
                    src="/assets/Book_motif.svg"
                    alt="Book motif"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Bottom tag */}
              <div className="text-[9px] sm:text-[10px] font-semibold tracking-widest uppercase text-navy-900/50 text-center">
                DETAILS FORTHCOMING
              </div>
            </div>

            <p className="text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-slate-400 mt-4 sm:mt-6 text-center">
              TYPOGRAPHIC CONCEPT · NOT FINAL COVER ART
            </p>
          </div>

          {/* Right Column: Book Overview & Ordering */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <span className="text-xs font-bold tracking-widest text-gold-400 uppercase block">
              04 / FROM THE AUTHOR
            </span>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gold-400 leading-tight">
              A new chapter.<br />A continuing dialogue.
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 font-light leading-relaxed max-w-xl">
              Chris has written a new book. Discover this next expression of his work and enquire about purchasing a copy.
            </p>

            <p className="text-xl sm:text-2xl lg:text-3xl font-serif italic text-gold-300/90 font-light">
              Title &amp; release details forthcoming
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/book"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white hover:bg-gold-100 active:bg-slate-200 text-navy-950 px-8 py-4 rounded-full text-sm font-semibold transition-all shadow-lg group touch-manipulation"
              >
                <span>Purchase enquiries</span>
                <ArrowRight className="w-4 h-4 text-navy-950 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 font-light">
              Further information on the title, availability and ordering will be shared here.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
