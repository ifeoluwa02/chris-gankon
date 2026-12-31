import Link from "next/link";
import Image from "next/image";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="print:hidden bg-[#050E17] text-white pt-14 pb-10 sm:pt-16 sm:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
        
        {/* Top Row: Name Branding & Links */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8">
          <Link
            href="/"
            className="flex items-center gap-3.5 group"
          >
            <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-gold-500/30 flex items-center justify-center transition-transform group-hover:scale-105">
              <Image
                src="/assets/logo.svg"
                alt="Chris Gankon Logo"
                width={40}
                height={40}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-gold-400 transition-colors">
                Chris Enoch Anthony Gankon
              </span>
              <span className="text-[10px] tracking-widest uppercase text-gold-400 font-medium">
                Faith · Culture · Public Life
              </span>
            </div>
          </Link>

          <nav className="flex flex-wrap items-center gap-5 sm:gap-8 text-xs sm:text-sm font-medium text-slate-300">
            <Link href="/#about" className="hover:text-gold-400 transition-colors py-1">
              About
            </Link>
            <Link href="/#scholarship" className="hover:text-gold-400 transition-colors py-1">
              Scholarship
            </Link>
            <Link href="/#consultancy" className="hover:text-gold-400 transition-colors py-1">
              Consultancy
            </Link>
            <Link href="/#the-book" className="hover:text-gold-400 transition-colors py-1">
              The book
            </Link>
            <Link href="/letters" className="hover:text-gold-400 transition-colors py-1">
              Open Letters
            </Link>
            <Link href="/blog" className="hover:text-gold-400 transition-colors py-1">
              Blog
            </Link>
            <Link href="/#contact" className="hover:text-gold-400 transition-colors py-1">
              Contact
            </Link>
          </nav>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-white/10" />

        {/* Bottom Row: Legal, Motto & Back to top */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400 font-light">
          <div>
            &copy; 2026 Chris Enoch Anthony Gankon. All rights reserved.
          </div>

          <div className="font-semibold tracking-widest text-slate-300 uppercase text-[11px] sm:text-xs">
            FAITH. CULTURE. PUBLIC LIFE.
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-1.5 hover:text-gold-400 transition-colors py-1"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
