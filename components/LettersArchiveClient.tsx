"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  openLetters,
  letterCategories,
  LetterCategory,
} from "@/data/letters";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Filter,
  Globe2,
  Landmark,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";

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

export default function LettersArchiveClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | LetterCategory
  >("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLetters = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return openLetters.filter((letter) => {
      const matchesCategory =
        selectedCategory === "All" || letter.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        letter.title.toLowerCase().includes(query) ||
        letter.officialHeading.toLowerCase().includes(query) ||
        letter.subject.toLowerCase().includes(query) ||
        letter.summary.toLowerCase().includes(query) ||
        letter.audienceBadge.toLowerCase().includes(query) ||
        letter.recipients.some((r) => r.toLowerCase().includes(query))
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-navy-950 flex flex-col selection:bg-gold-500 selection:text-white">
      <Navbar />

      <main className="flex-1 py-10 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-900/60 hover:text-navy-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </Link>
          </div>

          {/* Hero Header */}
          <div className="max-w-3xl space-y-4 mb-12 sm:mb-16">
            <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
              OFFICIAL IPDI CORRESPONDENCE · SIGNED ARCHIVE
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-navy-900 leading-tight">
              Open Letters &amp; Diplomatic Appeals
            </h1>
            <p className="text-base sm:text-lg text-navy-900/80 font-light leading-relaxed">
              Signed public appeals and national open letters issued by Dr.
              Chris Enoch Anthony Gankon through the International Peace &amp;
              Development Initiative (EIN: 87-1690609). Read every letter in
              full formatted text or download the original signed PDF.
            </p>
          </div>

          {/* Core Pillars Highlight Banner */}
          <div className="bg-[#081726] text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl border border-white/10 mb-12 sm:mb-16 relative overflow-hidden">
            <div className="absolute -top-10 right-0 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold tracking-widest text-gold-400 uppercase block">
                    CORE APPEALS ACROSS ALL 5 LETTERS
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                    Three Pillars for Peace &amp; Credible Governance
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/35 text-gold-300 text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{openLetters.length} Signed Documents</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-gold-400 tracking-widest uppercase">
                    01 / Security &amp; Dignity
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Civilian Protection &amp; Right to Life
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Accountable early-warning systems, lawful self-protection,
                    independent atrocity investigations, and humanitarian relief
                    for displaced communities.
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-gold-400 tracking-widest uppercase">
                    02 / Electoral Oversight
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Independent Monitoring Unit (IEMAU)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Establishing an International Electoral Monitoring and
                    Accountability Unit focused on transparency, security
                    neutrality, and verifiable accountability.
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-gold-400 tracking-widest uppercase">
                    03 / Timetable Review
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    January 2027 to March/April 2027
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    A lawful, constitutional review of the January 2027 general
                    election date to strengthen security, logistics, voter
                    education, and public confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters & Search Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 sm:mb-12">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1 flex items-center gap-1 shrink-0">
                <Filter className="w-3.5 h-3.5" />
                <span>Audience:</span>
              </span>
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
                    className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all touch-manipulation ${
                      isActive
                        ? "bg-navy-900 text-white shadow-md"
                        : "bg-white text-navy-900 border border-cream-300 hover:border-gold-400"
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search letters, recipients, topics..."
                aria-label="Search open letters"
                className="w-full bg-white border border-cream-300 rounded-full pl-10 pr-4 py-2.5 text-base sm:text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-gold-500 shadow-sm"
              />
            </div>
          </div>

          {/* Letters List */}
          {filteredLetters.length === 0 ? (
            <div className="bg-white rounded-3xl border border-cream-300 p-12 text-center space-y-3">
              <FileText className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-navy-900">
                No matching letters found
              </h3>
              <p className="text-sm text-slate-500">
                Try clearing your search or selecting a different audience
                category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-2 px-5 py-2.5 rounded-full bg-navy-900 text-white text-xs font-semibold"
              >
                Show All Letters
              </button>
            </div>
          ) : (
            <div className="space-y-6 sm:space-y-8">
              {filteredLetters.map((letter) => (
                <article
                  key={letter.slug}
                  className="bg-white rounded-3xl border border-cream-300 p-6 sm:p-8 lg:p-10 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left: Metadata & Highlights */}
                    <div className="lg:col-span-8 space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-900 text-white font-bold uppercase tracking-wider text-[10px]">
                          {getCategoryIcon(letter.category)}
                          <span>{letter.audienceBadge}</span>
                        </span>
                        <span className="text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-gold-600" />
                          <span>{letter.date}</span>
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className="text-slate-500 flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 text-gold-600" />
                          <span>{letter.pageCount} pages</span>
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className="text-slate-500 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-gold-600" />
                          <span>{letter.readTime}</span>
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight leading-snug hover:text-gold-600 transition-colors">
                        <Link href={`/letters/${letter.slug}`}>
                          {letter.title}
                        </Link>
                      </h2>

                      <div className="space-y-1.5 text-xs sm:text-sm bg-[#FAF8F3] border-l-4 border-[#C2A25C] px-4 py-3 rounded-r-xl">
                        <p className="text-navy-900/90">
                          <strong className="uppercase tracking-wider text-[10px] text-gold-700 mr-2">
                            To:
                          </strong>
                          {letter.recipients.length > 1
                            ? `${letter.recipients.slice(0, 3).join(", ")} (+${letter.recipients.length - 3} more)`
                            : letter.recipients[0]}
                        </p>
                        <p className="text-navy-900/80">
                          <strong className="uppercase tracking-wider text-[10px] text-gold-700 mr-2">
                            Subject:
                          </strong>
                          {letter.subject}
                        </p>
                      </div>

                      <p className="text-sm sm:text-base text-navy-900/80 font-light leading-relaxed">
                        {letter.summary}
                      </p>

                      <ul className="space-y-2 pt-1">
                        {letter.keyHighlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-navy-900/85"
                          >
                            <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Right: Actions Panel */}
                    <div className="lg:col-span-4 lg:border-l lg:border-cream-200 lg:pl-8 flex flex-col justify-between gap-4 h-full">
                      <div className="space-y-2 bg-[#FAF8F3] rounded-2xl p-4 border border-cream-200 text-xs">
                        <span className="font-bold uppercase tracking-wider text-[10px] text-gold-700 block">
                          Official Signed Document
                        </span>
                        <p className="text-navy-900 font-semibold">
                          {letter.signature.name}
                        </p>
                        <p className="text-slate-600 font-light">
                          {letter.signature.title} · IPDI
                        </p>
                        <p className="text-slate-500 font-light">
                          EIN: {letter.ein}
                        </p>
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <Link
                          href={`/letters/${letter.slug}`}
                          className="w-full inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white px-5 py-3.5 rounded-full text-xs sm:text-sm font-semibold transition-all shadow-md touch-manipulation group"
                        >
                          <span>Read Full Letter</span>
                          <ArrowRight className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
                        </Link>

                        <div className="grid grid-cols-2 gap-2.5">
                          <a
                            href={letter.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full border border-cream-300 hover:border-gold-500 bg-white text-navy-900 text-xs font-semibold transition-colors touch-manipulation"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-gold-600" />
                            <span>View PDF</span>
                          </a>

                          <a
                            href={letter.pdfUrl}
                            download
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full border border-gold-400/50 hover:bg-gold-100 bg-gold-100/60 text-navy-900 text-xs font-semibold transition-colors touch-manipulation"
                          >
                            <Download className="w-3.5 h-3.5 text-gold-700" />
                            <span>Download</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
