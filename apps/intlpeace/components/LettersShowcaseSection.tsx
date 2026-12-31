"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  FileText,
  ShieldCheck,
} from "lucide-react";
import {
  openLetters,
  letterCategories,
  LetterCategory,
} from "@/data/letters";

export default function LettersShowcaseSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | LetterCategory
  >("All");

  const filteredLetters =
    selectedCategory === "All"
      ? openLetters
      : openLetters.filter((l) => l.category === selectedCategory);

  return (
    <section
      id="letters"
      className="py-16 sm:py-20 lg:py-24 bg-ivory-100 border-b border-ivory-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
        {/* Compact Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-gold-600 uppercase">
              <ShieldCheck className="w-4 h-4 text-forest-700" />
              <span>05 / OFFICIAL ADVOCACY ARCHIVE</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-forest-900">
              Public Statements &amp; Open Letters
            </h2>
            <p className="text-sm text-forest-900/75 font-light leading-relaxed">
              Signed correspondence issued by IPDI as supplementary advocacy
              statements — read online or download the original signed PDFs.
            </p>
          </div>

          <Link
            href="/letters"
            className="self-start lg:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold uppercase tracking-wider transition-all shrink-0 shadow-sm"
          >
            <span>View Full Archive</span>
            <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
          </Link>
        </div>

        {/* Concise Audience Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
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
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all touch-manipulation border ${
                  isActive
                    ? "bg-forest-900 text-white border-forest-900"
                    : "bg-white text-forest-900/80 border-ivory-300 hover:border-gold-400"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Compact 2-Column List Rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredLetters.map((letter) => (
            <article
              key={letter.slug}
              className="bg-white rounded-2xl border border-ivory-200 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-gold-400/70 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                  <span className="px-2.5 py-0.5 rounded-full bg-forest-900/5 text-forest-800 border border-forest-900/10">
                    {letter.audienceBadge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-forest-900/50">
                    <FileText className="w-3 h-3 text-gold-600" />
                    <span>{letter.pageCount} pp.</span>
                  </span>
                  <span className="text-forest-900/45">{letter.date}</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-forest-900 leading-snug line-clamp-2 hover:text-forest-600 transition-colors">
                  <Link href={`/letters/${letter.slug}`}>{letter.title}</Link>
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/letters/${letter.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-xs font-semibold transition-colors touch-manipulation"
                >
                  <span>Read</span>
                  <ArrowRight className="w-3 h-3 text-gold-400" />
                </Link>
                <a
                  href={letter.pdfUrl}
                  download
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-ivory-300 hover:border-gold-500 bg-ivory-50 text-forest-900 text-xs font-semibold transition-colors touch-manipulation"
                  title={`Download signed PDF: ${letter.title}`}
                >
                  <Download className="w-3.5 h-3.5 text-gold-600" />
                  <span>PDF</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
