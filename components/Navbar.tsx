"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="print:hidden sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-cream-200 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between">
        {/* Monogram / Brand */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group touch-manipulation">
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden shadow-sm flex items-center justify-center transition-transform group-hover:scale-105">
            <Image
              src="/assets/logo.svg"
              alt="Chris Gankon Logo"
              width={40}
              height={40}
              priority
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-navy-900 group-hover:text-gold-600 transition-colors leading-tight">
              CHRIS GANKON
            </span>
            <span className="text-[9px] tracking-wider uppercase text-gold-600 font-semibold leading-tight">
              Scholar &amp; Author
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          <Link
            href="/#about"
            className="text-sm font-medium text-navy-900/80 hover:text-navy-900 hover:font-semibold transition-all"
          >
            About
          </Link>
          <Link
            href="/#scholarship"
            className="text-sm font-medium text-navy-900/80 hover:text-navy-900 hover:font-semibold transition-all"
          >
            Scholarship
          </Link>
          <Link
            href="/#consultancy"
            className="text-sm font-medium text-navy-900/80 hover:text-navy-900 hover:font-semibold transition-all"
          >
            Consultancy
          </Link>
          <Link
            href="/#the-book"
            className="text-sm font-medium text-navy-900/80 hover:text-navy-900 hover:font-semibold transition-all"
          >
            The Book
          </Link>
          <Link
            href="/letters"
            className="text-sm font-medium text-navy-900/80 hover:text-navy-900 hover:font-semibold transition-all"
          >
            Letters
          </Link>
          <Link
            href="/blog"
            className="text-sm font-medium text-navy-900/80 hover:text-navy-900 hover:font-semibold transition-all"
          >
            Blog
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-5">
          <button
            type="button"
            aria-label="Search"
            className="p-2 opacity-80 hover:opacity-100 transition-opacity"
          >
            <Image
              src="/assets/Button.svg"
              alt="Search"
              width={20}
              height={16}
              className="w-5 h-4 object-contain"
            />
          </button>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-navy-900 text-white text-sm font-medium hover:bg-navy-800 transition-all shadow-sm"
          >
            Let&apos;s talk
          </Link>
        </div>

        {/* Mobile menu trigger - 48px touch target */}
        <div className="md:hidden flex items-center gap-2">
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-navy-900 text-white text-xs font-semibold"
          >
            Let&apos;s talk
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-3 -mr-2 text-navy-900 touch-manipulation focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 z-50 bg-[#081726]/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white border-b border-cream-200 px-6 py-6 space-y-5 shadow-2xl animate-in slide-in-from-top-4 duration-200">
            <nav className="flex flex-col space-y-1 divide-y divide-cream-100">
              <Link
                href="/#about"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-navy-900 flex items-center justify-between"
              >
                <span>About</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/#scholarship"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-navy-900 flex items-center justify-between"
              >
                <span>Scholarship</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/#consultancy"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-navy-900 flex items-center justify-between"
              >
                <span>Consultancy</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/#the-book"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-navy-900 flex items-center justify-between"
              >
                <span>The Book</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/letters"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-navy-900 flex items-center justify-between"
              >
                <span>Open Letters &amp; Appeals</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/blog"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-navy-900 flex items-center justify-between"
              >
                <span>Blog &amp; Essays</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/consultation"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-gold-600 flex items-center justify-between"
              >
                <span>Book a Consultation Session</span>
                <ArrowRight className="w-4 h-4 text-gold-600" />
              </Link>
              <Link
                href="/book"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-gold-600 flex items-center justify-between"
              >
                <span>Purchase Book (Shopify)</span>
                <ArrowRight className="w-4 h-4 text-gold-600" />
              </Link>
            </nav>

            <div className="pt-2">
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 py-4 rounded-full bg-navy-900 text-white text-sm font-semibold shadow-md active:bg-navy-800"
              >
                <span>Get in touch</span>
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
