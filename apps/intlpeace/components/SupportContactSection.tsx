"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Heart,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { ipdiProfile } from "@/data/organization";
import SocialIconsRow from "@/components/SocialIconsRow";

export default function SupportContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [inquiryType, setInquiryType] = useState("ambassador");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section
      id="support"
      className="py-16 sm:py-24 lg:py-28 bg-forest-900 text-white relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Ways to Give + Official Contact */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold tracking-widest text-gold-400 uppercase block">
              06 / WAYS TO GIVE &amp; PARTNER
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-tight">
              Stand for Peace,{" "}
              <span className="text-gold-300 italic font-normal">Justice</span>{" "}
              &amp; Human Dignity.
            </h2>

            <p className="text-sm sm:text-base text-ivory-200/80 font-light leading-relaxed">
              Partner with IPDI through tax-deductible giving, community need
              submissions, or our Global Ambassadors for Peace network.
            </p>

            {/* Ways to Give (501(c)(3)) Card */}
            <div className="bg-forest-950/75 border border-gold-400/35 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2 text-gold-300 text-xs font-bold uppercase tracking-wider">
                  <CreditCard className="w-4 h-4" />
                  <span>Ways to Give · 501(c)(3)</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gold-500/20 text-gold-300 border border-gold-400/30">
                  EIN: {ipdiProfile.ein}
                </span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-ivory-100/90">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400 block">
                    PayPal
                  </span>
                  <a
                    href={`mailto:${ipdiProfile.contact.paypal}`}
                    className="font-semibold hover:text-gold-300 transition-colors"
                  >
                    {ipdiProfile.contact.paypal}
                  </a>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400 block">
                    Checks Payable To
                  </span>
                  <p className="font-semibold">
                    {ipdiProfile.contact.checksPayableTo}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400 block">
                      Mailing Address
                    </span>
                    <p className="text-xs text-ivory-200/85 font-light leading-relaxed">
                      {ipdiProfile.contact.mailingAddress}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400 block">
                      Office Address
                    </span>
                    <p className="text-xs text-ivory-200/85 font-light leading-relaxed">
                      {ipdiProfile.contact.officeAddress}
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href="/donate"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-gold-500 hover:bg-gold-400 text-forest-950 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Heart className="w-3.5 h-3.5" />
                <span>View All Giving Projects ($6M Goal)</span>
              </Link>

              <p className="text-[10px] text-ivory-200/65 font-light leading-relaxed pt-3 border-t border-white/10">
                {ipdiProfile.communitySubmissionInvitation}
              </p>
            </div>

            {/* Direct Contact & Official Socials */}
            <div className="space-y-3 text-xs sm:text-sm text-ivory-200/85 font-light pt-1">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a
                  href="tel:+16263653497"
                  className="hover:text-gold-300 transition-colors"
                >
                  {ipdiProfile.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a
                  href={`mailto:${ipdiProfile.contact.email}`}
                  className="hover:text-gold-300 transition-colors"
                >
                  {ipdiProfile.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Tax-deductible US 501(c)(3) Nonprofit</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>La Mirada &amp; Torrance, California, USA</span>
              </div>
              <div className="pt-2 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gold-400">
                  Social Channels
                </p>
                <SocialIconsRow variant="dark" showLabels />
              </div>
            </div>
          </div>

          {/* Right Column: Ambassador & Partnership Form */}
          <div className="lg:col-span-7 bg-white text-forest-900 rounded-3xl p-6 sm:p-10 shadow-2xl border border-ivory-200">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-14 h-14 text-forest-600 mx-auto" />
                <h3 className="font-serif text-3xl font-semibold text-forest-900">
                  Inquiry Received
                </h3>
                <p className="text-sm text-forest-900/75 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to the International Peace &amp;
                  Development Initiative. Our team will respond via email
                  shortly. For urgent matters, email{" "}
                  <a
                    href={`mailto:${ipdiProfile.contact.email}`}
                    className="font-semibold text-gold-600 underline"
                  >
                    {ipdiProfile.contact.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-6 py-3 rounded-full bg-forest-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-forest-800 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1 pb-2 border-b border-ivory-200">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-900">
                    Ambassador, Giving &amp; Partnership Inquiry
                  </h3>
                  <p className="text-xs sm:text-sm text-forest-900/65 font-light">
                    Connect directly with IPDI leadership regarding
                    partnerships, community needs, giving, or becoming a Global
                    Ambassador for Peace.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="ipdi-name"
                      className="text-[11px] font-bold uppercase tracking-wider text-forest-900 block"
                    >
                      Full Name *
                    </label>
                    <input
                      id="ipdi-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      className="w-full bg-ivory-50 border border-ivory-300 focus:border-forest-600 rounded-xl px-4 py-3 text-base sm:text-sm text-forest-900 placeholder:text-forest-900/40 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="ipdi-email"
                      className="text-[11px] font-bold uppercase tracking-wider text-forest-900 block"
                    >
                      Email Address *
                    </label>
                    <input
                      id="ipdi-email"
                      type="email"
                      required
                      placeholder="you@organization.org"
                      className="w-full bg-ivory-50 border border-ivory-300 focus:border-forest-600 rounded-xl px-4 py-3 text-base sm:text-sm text-forest-900 placeholder:text-forest-900/40 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="ipdi-org"
                      className="text-[11px] font-bold uppercase tracking-wider text-forest-900 block"
                    >
                      Organization / Country
                    </label>
                    <input
                      id="ipdi-org"
                      type="text"
                      placeholder="Institution, NGO, or country"
                      className="w-full bg-ivory-50 border border-ivory-300 focus:border-forest-600 rounded-xl px-4 py-3 text-base sm:text-sm text-forest-900 placeholder:text-forest-900/40 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="ipdi-type"
                      className="text-[11px] font-bold uppercase tracking-wider text-forest-900 block"
                    >
                      Area of Engagement
                    </label>
                    <select
                      id="ipdi-type"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="w-full bg-ivory-50 border border-ivory-300 focus:border-forest-600 rounded-xl px-4 py-3 text-base sm:text-sm text-forest-900 focus:outline-none"
                    >
                      <option value="ambassador">
                        Global Ambassador for Peace
                      </option>
                      <option value="community-need">
                        Submit a Community Need (Board Review)
                      </option>
                      <option value="diplomatic">
                        Diplomatic / Institutional Briefing
                      </option>
                      <option value="humanitarian">
                        Humanitarian &amp; Relief Giving
                      </option>
                      <option value="media">Media / Research Request</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="ipdi-message"
                    className="text-[11px] font-bold uppercase tracking-wider text-forest-900 block"
                  >
                    Message *
                  </label>
                  <textarea
                    id="ipdi-message"
                    rows={4}
                    required
                    placeholder="Share how you would like to collaborate, propose a community need for Board review, or support IPDI..."
                    className="w-full bg-ivory-50 border border-ivory-300 focus:border-forest-600 rounded-xl px-4 py-3 text-base sm:text-sm text-forest-900 placeholder:text-forest-900/40 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-forest-900 hover:bg-forest-800 active:bg-forest-950 text-white px-7 py-4 rounded-full text-sm font-bold transition-all shadow-lg disabled:opacity-50 touch-manipulation group"
                >
                  <span>{loading ? "Submitting..." : "Send Message to IPDI"}</span>
                  <ArrowRight className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
                </button>

                <p className="text-[11px] text-center text-forest-900/55 font-light">
                  Direct email:{" "}
                  <a
                    href={`mailto:${ipdiProfile.contact.email}`}
                    className="underline hover:text-forest-900"
                  >
                    {ipdiProfile.contact.email}
                  </a>{" "}
                  · Direct line: {ipdiProfile.contact.phone}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
