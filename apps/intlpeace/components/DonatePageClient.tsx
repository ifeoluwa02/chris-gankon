"use client";

import { useState } from "react";
import Link from "next/link";
import IpdiNavbar from "@/components/IpdiNavbar";
import IpdiFooter from "@/components/IpdiFooter";
import SocialIconsRow from "@/components/SocialIconsRow";
import { ipdiProfile, fundingProjects } from "@/data/organization";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  CreditCard,
  GraduationCap,
  Heart,
  Landmark,
  ShieldCheck,
  Utensils,
} from "lucide-react";

const projectIcons = [GraduationCap, Utensils, ClipboardList];

export default function DonatePageClient() {
  const [copiedPaypal, setCopiedPaypal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleCopyPaypal = async () => {
    try {
      await navigator.clipboard.writeText(ipdiProfile.contact.paypal);
      setCopiedPaypal(true);
      setTimeout(() => setCopiedPaypal(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCommunitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-ivory-100 text-forest-900 flex flex-col">
      <IpdiNavbar />

      <main className="flex-1">
        {/* Vibrant Forest Hero */}
        <section className="bg-forest-900 text-white py-14 sm:py-20 relative overflow-hidden">
          <div className="absolute -top-24 right-0 w-[460px] h-[460px] bg-gold-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ivory-200/70 hover:text-gold-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>

            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-gold-400/40 text-gold-300 text-xs font-bold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" />
                <span>US 501(c)(3) TAX-DEDUCTIBLE · EIN: {ipdiProfile.ein}</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight">
                Invest in{" "}
                <span className="text-gold-300 italic font-normal">
                  Peace &amp; Development
                </span>
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-ivory-200/85 font-light leading-relaxed">
                Every tax-deductible gift equips peacebuilders, strengthens
                vulnerable communities, and funds outreach across Nigeria,
                Africa, and the Global South.
              </p>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
            {/* What Your Gift Supports */}
            <div className="space-y-8">
              <div className="max-w-3xl space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-600 block">
                  WHAT PEOPLE ARE DONATING FOR
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-900">
                  Priority Mission Projects
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                {fundingProjects.map((project, idx) => {
                  const Icon = projectIcons[idx % projectIcons.length];
                  const isFlagship = idx === 0;
                  return (
                    <article
                      key={project.id}
                      className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 border transition-all ${
                        isFlagship
                          ? "bg-forest-900 text-white border-gold-400/50 shadow-2xl"
                          : "bg-white text-forest-900 border-ivory-200 shadow-sm hover:shadow-lg"
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <div
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                              isFlagship
                                ? "bg-gold-500 text-forest-950"
                                : "bg-forest-900 text-gold-300"
                            }`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                              isFlagship
                                ? "bg-gold-500/20 text-gold-300 border border-gold-400/40"
                                : "bg-gold-100 text-gold-700"
                            }`}
                          >
                            {project.badge}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <p
                            className={`text-xs font-bold uppercase tracking-widest ${
                              isFlagship ? "text-gold-300" : "text-forest-700"
                            }`}
                          >
                            {project.goalLabel}
                          </p>
                          <h3 className="font-serif text-2xl font-semibold leading-snug">
                            {project.title}
                          </h3>
                          <p
                            className={`text-xs font-semibold ${
                              isFlagship
                                ? "text-ivory-200/75"
                                : "text-forest-900/60"
                            }`}
                          >
                            Target: {project.target}
                          </p>
                        </div>

                        <p
                          className={`text-xs sm:text-sm font-light leading-relaxed ${
                            isFlagship
                              ? "text-ivory-100/90"
                              : "text-forest-900/80"
                          }`}
                        >
                          {project.description}
                        </p>

                        <ul className="space-y-2 pt-1">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed"
                            >
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  isFlagship
                                    ? "text-gold-400"
                                    : "text-forest-600"
                                }`}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <a
                        href="#how-to-give"
                        className={`inline-flex items-center justify-center gap-2 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                          isFlagship
                            ? "bg-gold-500 hover:bg-gold-400 text-forest-950"
                            : "bg-forest-900 hover:bg-forest-800 text-white"
                        }`}
                      >
                        <Heart className="w-3.5 h-3.5" />
                        <span>Support This Project</span>
                      </a>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* How to Give (PayPal + Checks) */}
            <div id="how-to-give" className="space-y-8 scroll-mt-24">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-600 block">
                  WAYS TO GIVE
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-900">
                  Make a Tax-Deductible Contribution
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {/* PayPal Card */}
                <div className="bg-white rounded-3xl p-7 sm:p-9 border border-ivory-200 shadow-md space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-forest-900 text-gold-300 flex items-center justify-center">
                      <CreditCard className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600 block">
                        Online Giving
                      </span>
                      <h3 className="font-serif text-2xl font-semibold text-forest-900">
                        Give via PayPal
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-forest-900/80 font-light leading-relaxed">
                    Send your gift through PayPal to our official nonprofit
                    account below. Include the project name in your note if you
                    would like to request designation.
                  </p>

                  <div className="bg-ivory-100 rounded-2xl p-4 border border-ivory-300 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600 block">
                        PayPal Email
                      </span>
                      <span className="text-base font-bold text-forest-900">
                        {ipdiProfile.contact.paypal}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyPaypal}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold transition-colors touch-manipulation"
                    >
                      {copiedPaypal ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-gold-300" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-gold-300" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Checks Card */}
                <div className="bg-white rounded-3xl p-7 sm:p-9 border border-ivory-200 shadow-md space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-forest-900 text-gold-300 flex items-center justify-center">
                      <Landmark className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600 block">
                        By Mail
                      </span>
                      <h3 className="font-serif text-2xl font-semibold text-forest-900">
                        Give by Check
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm text-forest-900/85">
                    <div className="bg-ivory-100 rounded-2xl p-4 border border-ivory-300 space-y-2">
                      <p>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600 block">
                          Checks Payable To
                        </span>
                        <strong className="text-forest-900">
                          {ipdiProfile.contact.checksPayableTo}
                        </strong>
                      </p>
                      <p>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600 block">
                          Mailing Address
                        </span>
                        <span>{ipdiProfile.contact.mailingAddress}</span>
                      </p>
                      <p>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600 block">
                          Office Address
                        </span>
                        <span>{ipdiProfile.contact.officeAddress}</span>
                      </p>
                    </div>
                    <p className="text-xs text-forest-900/65 font-light">
                      Direct phone: {ipdiProfile.contact.phone} · EIN:{" "}
                      {ipdiProfile.ein}
                    </p>
                  </div>
                </div>
              </div>

              {/* Verbatim 501(c)(3) Disclosure */}
              <div className="bg-ivory-200/70 border border-ivory-300 rounded-2xl p-6 text-xs sm:text-sm text-forest-900/80 leading-relaxed space-y-2">
                <strong className="text-[10px] font-bold uppercase tracking-widest text-forest-900 block">
                  501(c)(3) Tax-Deductible Contribution Notice
                </strong>
                <p>{ipdiProfile.donationDisclosure}</p>
              </div>
            </div>

            {/* Submit a Community Need Form */}
            <div
              id="community-need"
              className="scroll-mt-24 bg-forest-900 text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-400 block">
                  COMMUNITY SUBMISSIONS
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
                  See a Need in Your Community?
                </h2>
                <p className="text-sm sm:text-base text-ivory-200/85 font-light leading-relaxed">
                  {ipdiProfile.communitySubmissionInvitation}
                </p>
                <div className="pt-2 space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gold-400">
                    Share Our Mission
                  </p>
                  <SocialIconsRow variant="dark" />
                </div>
              </div>

              <div className="lg:col-span-7 bg-white text-forest-900 rounded-2xl p-6 sm:p-8 shadow-xl">
                {submitted ? (
                  <div className="py-8 text-center space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-forest-600 mx-auto" />
                    <h3 className="font-serif text-2xl font-semibold text-forest-900">
                      Submission Received for Board Review
                    </h3>
                    <p className="text-sm text-forest-900/75 max-w-md mx-auto">
                      Thank you. Our Board will review your submission against
                      IPDI&apos;s Mission Statement and follow up by email.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-full bg-forest-900 text-white text-xs font-bold"
                    >
                      Submit Another Need
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCommunitySubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="need-name"
                          className="text-[11px] font-bold uppercase tracking-wider text-forest-900 block mb-1"
                        >
                          Your Name *
                        </label>
                        <input
                          id="need-name"
                          type="text"
                          required
                          placeholder="Full name"
                          className="w-full bg-ivory-50 border border-ivory-300 focus:border-forest-600 rounded-xl px-4 py-3 text-base sm:text-sm focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="need-email"
                          className="text-[11px] font-bold uppercase tracking-wider text-forest-900 block mb-1"
                        >
                          Email Address *
                        </label>
                        <input
                          id="need-email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          className="w-full bg-ivory-50 border border-ivory-300 focus:border-forest-600 rounded-xl px-4 py-3 text-base sm:text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="need-location"
                          className="text-[11px] font-bold uppercase tracking-wider text-forest-900 block mb-1"
                        >
                          Country / Community *
                        </label>
                        <input
                          id="need-location"
                          type="text"
                          required
                          placeholder="e.g. Kaduna, Nigeria"
                          className="w-full bg-ivory-50 border border-ivory-300 focus:border-forest-600 rounded-xl px-4 py-3 text-base sm:text-sm focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="need-title"
                          className="text-[11px] font-bold uppercase tracking-wider text-forest-900 block mb-1"
                        >
                          Proposed Project Title *
                        </label>
                        <input
                          id="need-title"
                          type="text"
                          required
                          placeholder="Brief project name"
                          className="w-full bg-ivory-50 border border-ivory-300 focus:border-forest-600 rounded-xl px-4 py-3 text-base sm:text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="need-details"
                        className="text-[11px] font-bold uppercase tracking-wider text-forest-900 block mb-1"
                      >
                        Describe the Need &amp; Alignment with IPDI&apos;s Mission *
                      </label>
                      <textarea
                        id="need-details"
                        rows={4}
                        required
                        placeholder="Describe the community need, who it serves, and how it supports peaceful coexistence or development..."
                        className="w-full bg-ivory-50 border border-ivory-300 focus:border-forest-600 rounded-xl px-4 py-3 text-base sm:text-sm focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-forest-950 py-3.5 rounded-full text-sm font-bold transition-colors disabled:opacity-50"
                    >
                      <span>
                        {submitting
                          ? "Submitting..."
                          : "Submit for Board Review"}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <IpdiFooter />
    </div>
  );
}
