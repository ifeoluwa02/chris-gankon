"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Heart, Menu, X, ArrowRight } from "lucide-react";

export default function IpdiNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);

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
    <header className="print:hidden sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-ivory-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-4">
        {/* Prominent Organization Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 group touch-manipulation shrink-0"
        >
          <div className="relative w-11 h-11 rounded-xl overflow-hidden shadow-md transition-transform group-hover:scale-105 shrink-0">
            <Image
              src="/assets/ipdi-logo.svg"
              alt="International Peace & Development Initiative Logo"
              width={44}
              height={44}
              priority
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-base sm:text-lg xl:text-xl font-bold tracking-tight text-forest-900 group-hover:text-forest-600 transition-colors leading-tight">
              <span className="hidden sm:inline">
                International Peace &amp; Development Initiative
              </span>
              <span className="sm:hidden">Intl Peace &amp; Dev Initiative</span>
            </span>
            <span className="text-[10px] font-bold tracking-widest uppercase text-gold-600 leading-tight">
              IPDI · Ambassadors for Peace
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setAboutDropdownOpen(true)}
            onMouseLeave={() => setAboutDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setAboutDropdownOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 text-sm font-medium text-forest-900/85 hover:text-forest-900 hover:font-semibold transition-all whitespace-nowrap py-2"
              aria-expanded={aboutDropdownOpen}
            >
              <span>About</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-gold-600 transition-transform ${
                  aboutDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {aboutDropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-56 z-50">
                <div className="bg-white rounded-2xl border border-ivory-200 shadow-xl py-2 overflow-hidden">
                  <Link
                    href="/about"
                    onClick={() => setAboutDropdownOpen(false)}
                    className="block px-4 py-2.5 text-sm font-medium text-forest-900 hover:bg-ivory-100 hover:text-forest-700 transition-colors"
                  >
                    About IPDI
                  </Link>
                  <Link
                    href="/about?tab=founder"
                    onClick={() => setAboutDropdownOpen(false)}
                    className="block px-4 py-2.5 text-sm font-medium text-forest-900 hover:bg-ivory-100 hover:text-forest-700 transition-colors"
                  >
                    The Founder (Dr. Chris Gankon)
                  </Link>
                  <Link
                    href="/about?tab=team"
                    onClick={() => setAboutDropdownOpen(false)}
                    className="block px-4 py-2.5 text-sm font-medium text-forest-900 hover:bg-ivory-100 hover:text-forest-700 transition-colors"
                  >
                    Board &amp; Diaspora Team
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/countries"
            className="text-sm font-medium text-forest-900/85 hover:text-forest-900 hover:font-semibold transition-all whitespace-nowrap"
          >
            Countries
          </Link>
          <Link
            href="/#programs"
            className="text-sm font-medium text-forest-900/85 hover:text-forest-900 hover:font-semibold transition-all whitespace-nowrap"
          >
            Programs
          </Link>
          <Link
            href="/insights"
            className="text-sm font-medium text-forest-900/85 hover:text-forest-900 hover:font-semibold transition-all whitespace-nowrap"
          >
            Insights
          </Link>
          <Link
            href="/letters"
            className="text-sm font-medium text-forest-900/85 hover:text-forest-900 hover:font-semibold transition-all whitespace-nowrap"
          >
            Open Letters
          </Link>
        </nav>

        {/* Primary Donate CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/donate"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gold-500 hover:bg-gold-400 text-forest-950 text-sm font-bold transition-all shadow-md"
          >
            <Heart className="w-4 h-4 fill-forest-950/20" />
            <span>Donate</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-2">
          <Link
            href="/donate"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-gold-500 text-forest-950 text-xs font-bold whitespace-nowrap"
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Donate</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-11 h-11 flex items-center justify-center -mr-2 text-forest-900 touch-manipulation focus:outline-none"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-20 z-50 bg-forest-950/70 backdrop-blur-sm">
          <div className="bg-white border-b border-ivory-200 px-6 py-6 space-y-5 shadow-2xl max-h-[calc(100vh-5rem)] overflow-y-auto">
            <nav className="flex flex-col divide-y divide-ivory-200">
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-forest-900 flex items-center justify-between"
              >
                <span>About IPDI</span>
                <ArrowRight className="w-4 h-4 text-gold-600" />
              </Link>
              <Link
                href="/about?tab=founder"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 pl-4 text-sm font-medium text-forest-800 flex items-center justify-between"
              >
                <span>The Founder (Dr. Chris Gankon)</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-600" />
              </Link>
              <Link
                href="/about?tab=team"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 pl-4 text-sm font-medium text-forest-800 flex items-center justify-between"
              >
                <span>Board &amp; Diaspora Team</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-600" />
              </Link>
              <Link
                href="/countries"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-forest-900 flex items-center justify-between"
              >
                <span>Focus Countries</span>
                <ArrowRight className="w-4 h-4 text-gold-600" />
              </Link>
              <Link
                href="/#programs"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-forest-900 flex items-center justify-between"
              >
                <span>Programs</span>
                <ArrowRight className="w-4 h-4 text-gold-600" />
              </Link>
              <Link
                href="/insights"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-forest-900 flex items-center justify-between"
              >
                <span>Insights &amp; Blog</span>
                <ArrowRight className="w-4 h-4 text-gold-600" />
              </Link>
              <Link
                href="/letters"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-forest-900 flex items-center justify-between"
              >
                <span>Open Letters</span>
                <ArrowRight className="w-4 h-4 text-gold-600" />
              </Link>
              <Link
                href="/donate#community-need"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-sm font-semibold text-forest-700 flex items-center justify-between"
              >
                <span>Submit a Community Need</span>
                <ArrowRight className="w-4 h-4 text-gold-600" />
              </Link>
            </nav>

            <Link
              href="/donate"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 py-4 rounded-full bg-gold-500 text-forest-950 text-sm font-bold shadow-md"
            >
              <Heart className="w-4 h-4" />
              <span>Donate &amp; Support IPDI</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
