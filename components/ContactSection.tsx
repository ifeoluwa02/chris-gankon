"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-32 bg-[#081726] text-white relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 lg:gap-20 items-start">
          
          {/* Left Column: Heading & Note */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <span className="text-xs font-bold tracking-widest text-gold-400 uppercase block">
              08 / GET IN TOUCH
            </span>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gold-400 leading-tight">
              A conversation worth beginning.
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 font-light leading-relaxed">
              For political consultation, public consultancy, academic dialogue or purchase enquiries about the new book, share what you have in mind.
            </p>

            <p className="text-xl sm:text-2xl lg:text-3xl font-serif italic text-gold-300/90 font-light pt-2 sm:pt-4">
              Let&apos;s begin with your question.
            </p>
          </div>

          {/* Right Column: Contact & Enquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-white/5 border border-gold-400/40 rounded-3xl p-8 sm:p-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-gold-400 mx-auto" />
                <h3 className="text-xl sm:text-2xl font-bold text-white">Thank you for your enquiry</h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                  Your message has been received. Chris or a representative will get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-3 rounded-full border border-gold-400/40 text-xs font-semibold text-gold-300 hover:bg-gold-400/10 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                  {/* Name (text-base prevents iOS Safari 16px auto-zoom bug) */}
                  <div className="space-y-2">
                    <label className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-slate-300 block">
                      YOUR NAME
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Full name"
                      className="w-full bg-transparent border-b border-slate-600 focus:border-gold-400 py-3 text-white placeholder-slate-500 focus:outline-none transition-colors text-base sm:text-sm"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-slate-300 block">
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full bg-transparent border-b border-slate-600 focus:border-gold-400 py-3 text-white placeholder-slate-500 focus:outline-none transition-colors text-base sm:text-sm"
                    />
                  </div>
                </div>

                {/* Subject / Category */}
                <div className="space-y-2">
                  <label className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-slate-300 block">
                    I&apos;D LIKE TO DISCUSS
                  </label>
                  <select
                    required
                    defaultValue=""
                    className="w-full bg-[#081726] border-b border-slate-600 focus:border-gold-400 py-3 text-white focus:outline-none transition-colors text-base sm:text-sm"
                  >
                    <option value="" disabled className="text-slate-500">
                      Select an enquiry type
                    </option>
                    <option value="political-consultation" className="bg-navy-950 text-white">
                      Political consultation &amp; public leadership
                    </option>
                    <option value="public-consultancy" className="bg-navy-950 text-white">
                      Public consultancy &amp; community engagement
                    </option>
                    <option value="book-enquiry" className="bg-navy-950 text-white">
                      Book purchase enquiries &amp; ordering
                    </option>
                    <option value="academic-dialogue" className="bg-navy-950 text-white">
                      Academic dialogue &amp; lectures
                    </option>
                    <option value="other" className="bg-navy-950 text-white">
                      Other enquiry
                    </option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-slate-300 block">
                    YOUR MESSAGE
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me a little about your question or project..."
                    className="w-full bg-transparent border-b border-slate-600 focus:border-gold-400 py-3 text-white placeholder-slate-500 focus:outline-none transition-colors text-base sm:text-sm resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="pt-2 sm:pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-navy-950 px-8 py-4 rounded-full text-sm font-semibold transition-all shadow-lg group disabled:opacity-50 touch-manipulation"
                  >
                    <span>{loading ? "Sending..." : "Send enquiry"}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
