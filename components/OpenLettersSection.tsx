"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  FileText,
  Globe2,
  ShieldCheck,
  Users,
  Landmark,
} from "lucide-react";
import {
  openLetters,
  letterCategories,
  LetterCategory,
  OpenLetter,
} from "@/data/letters";

function getCategoryIcon(category: LetterCategory) {
  switch (category) {
    case "Global Community":
      return <Globe2 className="w-3.5 h-3.5" />;
    case "Religious Leaders":
      return <Landmark className="w-3.5 h-3.5" />;
    case "Nigerian Youths":
      return <Users className="w-3.5 h-3.5" />;
  }
}

function LetterCard({
  letter,
  highlighted = false,
}: {
  letter: OpenLetter;
  highlighted?: boolean;
}) {
  const recipientPreview =
    letter.recipients.length > 1
      ? `${letter.recipients[0]}, ${letter.recipients[1]}, and ${letter.recipients.length - 2} more international institutions`
      : letter.recipients[0];

  return (
    <article
      className={`group flex flex-col justify-between rounded-3xl border transition-all duration-300 ${
        highlighted
          ? "bg-white/[0.06] border-gold-400/35 hover:border-gold-400/70 hover:bg-white/[0.09] p-6 sm:p-8 shadow-2xl"
          : "bg-white/[0.03] border-white/10 hover:border-gold-400/45 hover:bg-white/[0.06] p-6 shadow-lg"
      }`}
    >
      <div className="space-y-4">
        {/* Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              highlighted
                ? "bg-gold-500 text-navy-950"
                : "bg-gold-400/15 text-gold-300 border border-gold-400/30"
            }`}
          >
            {getCategoryIcon(letter.category)}
            <span>{letter.audienceBadge}</span>
          </span>

          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-gold-400/80" />
              <span>{letter.pageCount} pp.</span>
            </span>
            <span>·</span>
            <span className="text-gold-300/90 font-medium">Signed PDF</span>
          </div>
        </div>

        {/* Title */}
        <h3
          className={`font-bold tracking-tight text-white group-hover:text-gold-300 transition-colors leading-snug ${
            highlighted ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
          }`}
        >
          <Link href={`/letters/${letter.slug}`}>{letter.title}</Link>
        </h3>

        {/* Recipient line */}
        <p className="text-xs text-slate-400 font-light line-clamp-2">
          <span className="text-gold-400/90 font-semibold uppercase tracking-wider text-[10px] mr-1.5">
            To:
          </span>
          {recipientPreview}
        </p>

        {/* Summary */}
        <p className="text-xs sm:text-sm text-slate-300/90 font-light leading-relaxed line-clamp-3">
          {letter.summary}
        </p>
      </div>

      {/* Actions */}
      <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/letters/${letter.slug}`}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-all touch-manipulation ${
            highlighted
              ? "bg-gold-500 hover:bg-gold-400 text-navy-950 shadow-md"
              : "bg-white/10 hover:bg-gold-500 text-white hover:text-navy-950"
          }`}
        >
          <span>Read Full Letter</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <a
          href={letter.pdfUrl}
          download
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/15 hover:border-gold-400/60 text-xs font-semibold text-slate-200 hover:text-gold-300 transition-colors touch-manipulation"
          title={`Download signed PDF: ${letter.title}`}
        >
          <Download className="w-3.5 h-3.5" />
          <span>PDF</span>
        </a>
      </div>
    </article>
  );
}

export default function OpenLettersSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | LetterCategory
  >("All");

  const featuredLetters = openLetters.filter((l) => l.featured);
  const nationalLetters = openLetters.filter((l) => !l.featured);
  const filteredLetters =
    selectedCategory === "All"
      ? openLetters
      : openLetters.filter((l) => l.category === selectedCategory);

  return (
    <section
      id="open-letters"
      className="py-16 sm:py-24 lg:py-32 bg-[#081726] text-white relative overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute -top-20 left-1/4 w-[360px] sm:w-[560px] h-[360px] sm:h-[560px] bg-sky-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] bg-gold-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-3xl space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-gold-400 uppercase">
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              <span>PUBLIC APPEALS &amp; OPEN LETTERS · IPDI</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Open Letters to Nigeria &amp; the{" "}
              <span className="text-gold-400">Global Community</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed max-w-2xl">
              Official signed letters by Dr. Chris Gankon, President/Founder of
              the International Peace &amp; Development Initiative (EIN:
              87-1690609), addressing escalating insecurity, civilian protection,
              and electoral integrity ahead of Nigeria&apos;s 2027 general
              election.
            </p>
          </div>

          <Link
            href="/letters"
            className="self-start lg:self-auto inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-gold-300 hover:text-gold-200 transition-colors group touch-manipulation shrink-0"
          >
            <span>View Full Archive</span>
            <span className="w-8 h-8 rounded-full border border-gold-400/40 flex items-center justify-center transition-transform group-hover:translate-x-1">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>

        {/* Audience Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 sm:mb-10">
          {letterCategories.map((cat) => {
            const count =
              cat === "All"
                ? openLetters.length
                : openLetters.filter((l) => l.category === cat).length;
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all touch-manipulation border ${
                  isActive
                    ? "bg-gold-500 text-navy-950 border-gold-500 shadow-md"
                    : "bg-white/5 text-slate-300 border-white/15 hover:border-gold-400/50 hover:text-white"
                }`}
              >
                {cat === "All" ? `All (${count})` : `${cat} (${count})`}
              </button>
            );
          })}
        </div>

        {/* Letter Grid */}
        {selectedCategory === "All" ? (
          <div className="space-y-6 sm:space-y-8">
            {/* Row 1: Featured Diplomatic Appeals */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {featuredLetters.map((letter) => (
                <LetterCard
                  key={letter.slug}
                  letter={letter}
                  highlighted
                />
              ))}
            </div>

            {/* Row 2: National Open Letters */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {nationalLetters.map((letter) => (
                <LetterCard key={letter.slug} letter={letter} />
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredLetters.map((letter) => (
              <LetterCard
                key={letter.slug}
                letter={letter}
                highlighted={letter.featured}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
