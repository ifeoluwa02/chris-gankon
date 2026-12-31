"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  ExternalLink,
  FileText,
  Mail,
  Phone,
  Printer,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { OpenLetter, LetterBlock } from "@/data/letters";

function renderBlock(block: LetterBlock, index: number) {
  switch (block.type) {
    case "heading":
      return (
        <h2
          key={index}
          className="text-lg sm:text-xl font-bold text-navy-900 pt-5 pb-1 tracking-tight border-b border-cream-200"
        >
          {block.text}
        </h2>
      );
    case "subheading":
      return (
        <h3
          key={index}
          className="text-sm sm:text-base font-bold uppercase tracking-wider text-navy-900 pt-5 pb-1"
        >
          {block.text}
        </h3>
      );
    case "paragraph":
      return (
        <p
          key={index}
          className="text-[15px] sm:text-base text-navy-900/90 leading-[1.85]"
        >
          {block.text}
        </p>
      );
    case "bold-paragraph":
      return (
        <p
          key={index}
          className="text-[15px] sm:text-base font-semibold text-navy-950 leading-[1.8] bg-[#FAF8F3] border-l-4 border-[#C2A25C] px-5 py-4 rounded-r-xl"
        >
          {block.text}
        </p>
      );
    case "bullets":
      return (
        <ul key={index} className="space-y-2.5 pl-2 sm:pl-4">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-[15px] sm:text-base text-navy-900/90 leading-[1.75]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold-600 mt-[11px] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "numbered":
      return (
        <ol key={index} className="space-y-2.5 pl-1 sm:pl-3">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-[15px] sm:text-base text-navy-900/90 leading-[1.75]"
            >
              <span className="text-xs font-bold text-navy-900 bg-gold-200/80 rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-1">
                {i + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );
  }
}

export default function LetterReaderClient({
  letter,
  relatedLetters,
}: {
  letter: OpenLetter;
  relatedLetters: OpenLetter[];
}) {
  const [viewMode, setViewMode] = useState<"formatted" | "pdf">("formatted");
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  const handlePrint = () => {
    if (viewMode !== "formatted") {
      setViewMode("formatted");
      setTimeout(() => window.print(), 100);
    } else {
      window.print();
    }
  };

  return (
    <main className="flex-1 py-8 sm:py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        {/* Top Toolbar (hidden on print) */}
        <div className="print:hidden space-y-5 mb-8">
          <Link
            href="/letters"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-900/60 hover:text-navy-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Open Letters</span>
          </Link>

          <div className="bg-white border border-cream-300 rounded-2xl p-3 sm:p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* View Mode Toggle */}
            <div className="inline-flex p-1 rounded-xl bg-cream-100 border border-cream-200 self-start">
              <button
                type="button"
                onClick={() => setViewMode("formatted")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all touch-manipulation ${
                  viewMode === "formatted"
                    ? "bg-navy-900 text-white shadow-sm"
                    : "text-navy-900/70 hover:text-navy-900"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Formatted Letter</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("pdf")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all touch-manipulation ${
                  viewMode === "pdf"
                    ? "bg-navy-900 text-white shadow-sm"
                    : "text-navy-900/70 hover:text-navy-900"
                }`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Original Signed PDF</span>
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={letter.pdfUrl}
                download
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold transition-colors touch-manipulation"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Signed PDF</span>
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-cream-300 bg-white hover:border-gold-400 text-navy-900 text-xs font-semibold transition-colors touch-manipulation"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-gold-600" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-cream-300 bg-white hover:border-gold-400 text-navy-900 text-xs font-semibold transition-colors touch-manipulation"
              >
                <Printer className="w-3.5 h-3.5 text-gold-600" />
                <span>Print</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mode A: Official Formatted IPDI Letterhead Sheet */}
        {viewMode === "formatted" ? (
          <article className="letter-sheet bg-white rounded-2xl sm:rounded-3xl border border-cream-300 shadow-2xl p-5 sm:p-10 lg:p-14 print:shadow-none print:border-0 print:rounded-none print:p-0">
            <div className="border border-navy-900/15 ring-1 ring-inset ring-gold-500/20 rounded-xl sm:rounded-2xl p-5 sm:p-10 lg:p-12 space-y-6 sm:space-y-8 print:border-0 print:ring-0 print:p-0">
              {/* Official Letterhead Top Bar */}
              <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b-2 border-navy-900 pb-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-[#081726] border border-gold-500/60 flex items-center justify-center text-gold-400 font-serif font-bold text-sm shrink-0">
                      IP
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-bold text-navy-900 leading-tight">
                        International Peace &amp; Development Initiative
                      </p>
                      <p className="text-[11px] font-semibold tracking-wider text-slate-600 uppercase">
                        EIN: {letter.ein}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="sm:text-right space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F3] border border-gold-400/50 text-gold-700 text-[10px] font-bold uppercase tracking-wider print:hidden">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Signed Official Document</span>
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-navy-900">
                    {letter.date}
                  </p>
                </div>
              </header>

              {/* Formal Letter Heading */}
              <div className="space-y-3 text-center py-2">
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-gold-700 bg-gold-100/70 px-3 py-1 rounded-full print:hidden">
                  {letter.audienceBadge} · {letter.pageCount} Pages
                </span>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-navy-900 tracking-tight leading-snug font-serif">
                  {letter.officialHeading}
                </h1>
                {letter.subtitle && (
                  <p className="text-xs sm:text-sm font-semibold text-navy-900/80 uppercase tracking-wide leading-relaxed max-w-3xl mx-auto">
                    {letter.subtitle}
                  </p>
                )}
              </div>

              {/* Correspondence Metadata Block */}
              <div className="bg-[#FAF8F3] border-l-4 border-[#C2A25C] rounded-r-xl p-5 sm:p-6 space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-gold-700 block">
                    To:
                  </span>
                  {letter.recipients.length > 1 ? (
                    <ul className="space-y-1 pl-4 list-disc text-sm text-navy-900 font-medium leading-relaxed">
                      {letter.recipients.map((recipient, idx) => (
                        <li key={idx}>{recipient}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm sm:text-base text-navy-900 font-medium leading-relaxed">
                      {letter.recipients[0]}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-cream-300/80">
                  <p className="text-sm sm:text-base text-navy-900 leading-relaxed">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-gold-700 mr-2">
                      Subject:
                    </span>
                    <strong className="font-bold">{letter.subject}</strong>
                  </p>
                </div>
              </div>

              {/* Salutation */}
              <p className="text-base font-medium text-navy-900 font-serif">
                {letter.salutation}
              </p>

              {/* Full Body Content */}
              <div className="space-y-4 font-serif">
                {letter.blocks.map((block, index) => renderBlock(block, index))}
              </div>

              {/* Signature Block */}
              <div className="pt-8 space-y-3 font-serif">
                <p className="text-base text-navy-900">{letter.closing}</p>
                <div className="pt-2 space-y-1">
                  <p className="text-xs italic text-gold-700 font-sans font-semibold print:hidden">
                    [Original handwritten signature on file in signed PDF]
                  </p>
                  <p className="text-lg font-bold text-navy-900">
                    {letter.signature.name}
                  </p>
                  <p className="text-sm font-semibold text-navy-900/90 font-sans">
                    {letter.signature.title}
                  </p>
                  <p className="text-sm font-medium text-navy-900/80 font-sans">
                    {letter.signature.organization}
                  </p>
                  {letter.signature.tagline && (
                    <p className="text-xs sm:text-sm text-slate-600 font-sans">
                      {letter.signature.tagline}
                    </p>
                  )}
                  <div className="pt-1 flex flex-wrap items-center gap-4 text-xs sm:text-sm font-sans">
                    <a
                      href={`mailto:${letter.signature.email}`}
                      className="inline-flex items-center gap-1.5 text-gold-700 hover:text-navy-900 font-semibold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{letter.signature.email}</span>
                    </a>
                    {letter.signature.phone && (
                      <a
                        href={`tel:${letter.signature.phone.replace(/[^+\d]/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-navy-900/80 hover:text-navy-900 font-medium transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{letter.signature.phone}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Letterhead Footer */}
              <footer className="pt-6 mt-8 border-t border-cream-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
                <span>{letter.addressFooter}</span>
                <span className="font-semibold text-navy-900/70">
                  {letter.pageCount} Pages · IPDI Official Correspondence
                </span>
              </footer>
            </div>
          </article>
        ) : (
          /* Mode B: Embedded Original Signed PDF Viewer with Mobile Fallback */
          <section className="space-y-4">
            <div className="bg-[#081726] text-white rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-400">
                  Original Signed PDF Document ({letter.pageCount} pages)
                </p>
                <p className="text-xs sm:text-sm text-slate-300 font-light">
                  If the embedded PDF does not display on your mobile device,
                  open or download the signed PDF directly.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={letter.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-navy-950 text-xs font-bold hover:bg-gold-100 transition-colors touch-manipulation"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open PDF in New Tab</span>
                </a>
                <a
                  href={letter.pdfUrl}
                  download
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold transition-colors touch-manipulation"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Signed PDF</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-cream-300 shadow-xl bg-white">
              <iframe
                src={`${letter.pdfUrl}#view=FitH`}
                className="w-full h-[78vh] min-h-[600px] border-0 bg-white"
                title={letter.title}
              />
            </div>
          </section>
        )}

        {/* Related Open Letters (hidden on print) */}
        <section className="print:hidden mt-16 sm:mt-20 space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
                CONTINUE READING
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
                Related Open Letters
              </h2>
            </div>
            <Link
              href="/letters"
              className="text-xs font-bold text-gold-700 hover:text-navy-900 inline-flex items-center gap-1.5 transition-colors"
            >
              <span>All Letters</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedLetters.map((rel) => (
              <Link
                key={rel.slug}
                href={`/letters/${rel.slug}`}
                className="group bg-white rounded-2xl border border-cream-300 p-6 shadow-sm hover:shadow-lg hover:border-gold-400 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                    <span className="text-gold-700">{rel.audienceBadge}</span>
                    <span className="text-slate-400">{rel.pageCount} pp.</span>
                  </div>
                  <h3 className="text-base font-bold text-navy-900 leading-snug group-hover:text-gold-600 transition-colors line-clamp-3">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-slate-600 font-light line-clamp-2">
                    {rel.summary}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 group-hover:text-gold-600 transition-colors">
                  <span>Read Letter</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
