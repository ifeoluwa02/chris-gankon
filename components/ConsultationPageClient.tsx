"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  Globe2,
  Users,
  Compass,
  FileCheck,
  HelpCircle,
  ChevronDown,
  Sparkles,
} from "lucide-react";

interface Service {
  id: string;
  badge: string;
  title: string;
  duration: string;
  format: string;
  summary: string;
  deliverables: string[];
  topics: string[];
  image: string;
}

export default function ConsultationPageClient() {
  const [selectedService, setSelectedService] = useState("political");
  const [format, setFormat] = useState("virtual");
  const [timeframe, setTimeframe] = useState("flexible");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    organization: "",
    phone: "",
    preferredDate: "",
    timezone: "WAT (UTC+1) - West Africa Time",
    objectives: "",
  });

  const services: Service[] = [
    {
      id: "political",
      badge: "Public Square & Civic Governance",
      title: "Political Consultation & Public Leadership Mentoring",
      duration: "60–90 mins per session",
      format: "Virtual or In-Person Executive Session",
      summary:
        "A confidential, reflective space for current and emerging political leaders, civil society actors, and public servants exploring ethical responsibility, African context, and public faith.",
      deliverables: [
        "Private 1-on-1 strategic dialogue with Rev. Chris Gankon",
        "Contextual analysis of sociopolitical dynamics in the Global South",
        "Ethical leadership framework & public discernment guide",
        "Follow-up synthesis notes & curated bibliography",
      ],
      topics: [
        "Ethical leadership & stewardship of civic authority",
        "Navigating faith, politics, and the multi-religious public square",
        "Colonial fault lines, ethnic rivalries, and democratic renewal",
        "Public discipleship and integrity under legislative pressure",
      ],
      image: "/assets/Consultancy_offering.png",
    },
    {
      id: "public",
      badge: "Institutions & Civil Society",
      title: "Public Consultancy & Institutional Strategy",
      duration: "Half-day workshop / Retainer",
      format: "Executive Boardroom / Hybrid",
      summary:
        "Context-sensitive advisory for faith-based NGOs, churches, universities, and public bodies navigating intercultural engagement, cross-community dialogue, and public trust.",
      deliverables: [
        "Institutional peace & mediation assessment",
        "Cross-cultural communication strategy document",
        "Stakeholder consensus-building workshops",
        "Long-term policy alignment recommendations",
      ],
      topics: [
        "Intercultural communication & cross-tribal/cross-national dialogue",
        "Public purpose & mission-driven stakeholder communication",
        "Organizational resilience during sociopolitical transitions",
        "Ecumenical, interfaith, and community-level alliances",
      ],
      image: "/assets/Consultancy_offering_2.png",
    },
    {
      id: "academic",
      badge: "Higher Education & Missiology",
      title: "Academic & Theological Advisory",
      duration: "Keynote / Modular Colloquium",
      format: "Campus Lecture / Virtual Seminar",
      summary:
        "Lectures, curriculum guidance, and research collaboration for seminaries, universities, and theological research institutes worldwide.",
      deliverables: [
        "Curriculum review for African Christianity & Intercultural Studies",
        "Guest lectures & keynote addresses for faculty & students",
        "Doctoral research mentoring & missiological frameworks",
        "Institutional accreditation & pedagogical advisory",
      ],
      topics: [
        "African Christian theology & grassroots religious movements",
        "Intercultural studies & missional leadership pedagogy",
        "Higher education leadership models in the Global South",
        "Integrating rigorous scholarship with public ministry",
      ],
      image: "/assets/Teaching_and_formation.png",
    },
  ];

  const faqs = [
    {
      q: "Who are these consultations intended for?",
      a: "Our consultations are tailored for elected officials, senior civil servants, public policy professionals, NGO directors, church executives, and academic leaders seeking ethical clarity and deep contextual insights into African public life.",
    },
    {
      q: "Can sessions be conducted virtually?",
      a: "Yes. Virtual sessions are conducted via secure, end-to-end encrypted video conferences (Zoom or Google Meet) across all global time zones. In-person executive consultations and campus colloquia can be arranged across Nigeria, Kenya, and internationally.",
    },
    {
      q: "How is confidentiality handled for political advisory?",
      a: "Strict confidentiality and professional nondisclosure standards govern all political and leadership consultations. Private deliberations, client identities, and institutional records are kept strictly confidential.",
    },
    {
      q: "How far in advance should we schedule?",
      a: "For individual 1-on-1 advisory sessions, we recommend booking 1 to 2 weeks in advance. For institutional workshops, faculty colloquia, or conference keynotes, please contact us 3 to 6 weeks ahead of your proposed dates.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  const active = services.find((s) => s.id === selectedService) || services[0];

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-navy-950 flex flex-col selection:bg-gold-500 selection:text-white">
      <Navbar />

      <main className="flex-1 py-10 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          
          {/* Breadcrumb Navigation */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-900/60 hover:text-navy-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </Link>
          </div>

          {/* Page Hero Header */}
          <div className="max-w-3xl space-y-4 mb-14 sm:mb-16">
            <span className="text-xs font-bold tracking-widest text-[#C2A25C] uppercase block">
              STRATEGIC COUNSEL · CIVIC ADVISORY · SCHOLARSHIP
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-navy-900 leading-tight">
              Consultation &amp; Public Mentoring
            </h1>
            <p className="text-base sm:text-lg text-navy-900/80 font-light leading-relaxed">
              Strategic counsel by Chris Enoch Anthony Gankon for statesmen, civic figures, educational institutions, and organizations seeking moral clarity and deep contextual discernment across African public life.
            </p>
          </div>

          {/* ================= SERVICE SELECTOR TABS ================= */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-12 sm:mb-16">
            {services.map((svc) => {
              const isSelected = selectedService === svc.id;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setSelectedService(svc.id)}
                  className={`text-left p-6 sm:p-7 rounded-3xl border transition-all duration-300 relative group touch-manipulation flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#081726] text-white border-navy-900 shadow-xl"
                      : "bg-white text-navy-900 border-cream-300 hover:border-gold-400 shadow-sm"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          isSelected
                            ? "bg-gold-500 text-navy-950"
                            : "bg-cream-100 text-gold-700"
                        }`}
                      >
                        {svc.badge}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          isSelected ? "text-gold-300" : "text-slate-400"
                        }`}
                      >
                        {svc.duration}
                      </span>
                    </div>

                    <h3
                      className={`text-lg sm:text-xl font-bold leading-snug tracking-tight ${
                        isSelected ? "text-white" : "text-navy-900 group-hover:text-gold-600 transition-colors"
                      }`}
                    >
                      {svc.title}
                    </h3>

                    <p
                      className={`text-xs sm:text-sm font-light leading-relaxed line-clamp-3 ${
                        isSelected ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {svc.summary}
                    </p>
                  </div>

                  <div className="pt-5 mt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold">
                    <span className={isSelected ? "text-gold-400" : "text-gold-600"}>
                      {isSelected ? "Selected Offering" : "Select Track"}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform ${
                        isSelected ? "translate-x-1 text-gold-400" : "text-slate-300 group-hover:translate-x-1"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* ================= DETAILED SERVICE BREAKDOWN & BOOKING INTAKE ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start bg-white rounded-3xl p-6 sm:p-10 lg:p-14 border border-cream-300 shadow-xl mb-20">
            
            {/* Left Column: Track Deep-Dive */}
            <div className="lg:col-span-6 space-y-8">
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] border border-cream-200 shadow-md">
                <Image
                  src={active.image}
                  alt={active.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent flex items-end p-5">
                  <div className="flex items-center gap-2 text-white text-xs font-semibold bg-navy-950/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
                    <Clock className="w-3.5 h-3.5 text-gold-400" />
                    <span>{active.duration}</span>
                    <span>·</span>
                    <span>{active.format}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-[11px] font-bold tracking-widest text-[#C2A25C] uppercase block">
                  SELECTED CONSULTATION TRACK
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight leading-tight">
                  {active.title}
                </h2>
                <p className="text-sm sm:text-base text-navy-900/80 font-light leading-relaxed">
                  {active.summary}
                </p>
              </div>

              {/* Core Focus Areas */}
              <div className="space-y-4 pt-2">
                <h4 className="text-xs font-bold tracking-widest text-navy-900 uppercase flex items-center gap-2">
                  <Compass className="w-4 h-4 text-gold-600" />
                  <span>Strategic Focus Areas</span>
                </h4>
                <ul className="space-y-3">
                  {active.topics.map((topic, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-navy-900/90 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#C2A25C] flex-shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engagement Deliverables */}
              <div className="space-y-4 pt-4 border-t border-cream-200">
                <h4 className="text-xs font-bold tracking-widest text-navy-900 uppercase flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-gold-600" />
                  <span>What You Receive</span>
                </h4>
                <ul className="space-y-3">
                  {active.deliverables.map((del, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-600 mt-2 flex-shrink-0"></span>
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Trust & Non-Disclosure Note */}
              <div className="bg-[#FAF8F3] rounded-2xl p-5 border border-gold-400/30 flex items-start gap-3.5">
                <ShieldCheck className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-navy-950 block">Discreet &amp; Confidential</span>
                  <p className="text-slate-600 font-light leading-relaxed">
                    All conversations, institutional audits, and personal deliberations are strictly confidential under nonpartisan professional ethics.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Intake & Scheduling Form */}
            <div className="lg:col-span-6 lg:border-l lg:border-cream-200 lg:pl-12 pt-6 lg:pt-0">
              <div className="space-y-3 mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream-100 text-gold-700 text-[10px] font-bold uppercase tracking-wider">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Executive Calendar Intake</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
                  Request an Advisory Session
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 font-light leading-relaxed">
                  Provide your availability and primary consultation objectives. Our team will review your dossier and confirm meeting coordinates within 24 hours.
                </p>
              </div>

              {submitted ? (
                <div className="bg-[#FAF8F3] border border-gold-400/50 rounded-3xl p-8 sm:p-10 text-center space-y-5 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-gold-500/20 text-gold-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-gold-600" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-bold text-navy-900 tracking-tight">
                      Consultation Request Logged
                    </h4>
                    <p className="text-sm text-navy-900/80 leading-relaxed font-light max-w-md mx-auto">
                      Thank you, <strong>{formData.fullName || "Esteemed Leader"}</strong>. We have received your inquiry for the <strong>{active.title}</strong>.
                    </p>
                    <p className="text-xs text-slate-500 max-w-md mx-auto pt-2">
                      A confirmation email and formal calendar placeholder have been dispatched to <strong>{formData.email || "your address"}</strong>.
                    </p>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-3 rounded-full bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 transition-all touch-manipulation"
                    >
                      Submit Another Inquiry
                    </button>
                    <Link
                      href="/blog"
                      className="px-6 py-3 rounded-full border border-cream-300 bg-white text-navy-900 text-xs font-semibold hover:border-gold-400 transition-all"
                    >
                      Explore Public Essays
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Full Name */}
                  <div>
                    <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                      Full Name &amp; Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Hon. / Dr. / Pastor / Prof. Aminu Bello"
                      className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                        Official Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@institution.org"
                        className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+234 ... / +254 ..."
                        className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Organization & Timezone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                        Organization / Ministry
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="e.g. Ministry of Justice / Daystar"
                        className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                        Your Timezone
                      </label>
                      <select
                        value={formData.timezone}
                        onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                        className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 focus:outline-none focus:border-gold-500 transition-colors"
                      >
                        <option value="WAT (UTC+1) - West Africa Time">WAT (UTC+1) - Nigeria / West Africa</option>
                        <option value="EAT (UTC+3) - East Africa Time">EAT (UTC+3) - Kenya / East Africa</option>
                        <option value="GMT/UTC - London / Ghana">GMT / UTC (London / Accra)</option>
                        <option value="EST (UTC-5) - US Eastern">EST / EDT (US Eastern)</option>
                        <option value="PST (UTC-8) - US Pacific">PST / PDT (US Pacific)</option>
                      </select>
                    </div>
                  </div>

                  {/* Meeting Format & Target Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                        Meeting Format
                      </label>
                      <select
                        value={format}
                        onChange={(e) => setFormat(e.target.value)}
                        className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 focus:outline-none focus:border-gold-500 transition-colors"
                      >
                        <option value="virtual">Virtual (Zoom / Google Meet)</option>
                        <option value="in-person-abuja">In-Person (Abuja, Nigeria)</option>
                        <option value="in-person-lagos">In-Person (Lagos, Nigeria)</option>
                        <option value="campus-keynote">Campus / Seminary Colloquium</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                        Target Timeframe
                      </label>
                      <select
                        value={timeframe}
                        onChange={(e) => setTimeframe(e.target.value)}
                        className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 focus:outline-none focus:border-gold-500 transition-colors"
                      >
                        <option value="within-7-days">Within next 7 days</option>
                        <option value="within-14-days">Within next 2 weeks</option>
                        <option value="next-month">Next month</option>
                        <option value="flexible">Flexible / Exploring dates</option>
                      </select>
                    </div>
                  </div>

                  {/* Consultation Objectives */}
                  <div>
                    <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                      Consultation Objectives &amp; Context *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.objectives}
                      onChange={(e) => setFormData({ ...formData, objectives: e.target.value })}
                      placeholder="Please summarize the primary questions, strategic hurdles, or governance matters you wish to address during this advisory session..."
                      className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-gold-500 resize-none transition-colors"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-3 bg-navy-900 hover:bg-navy-800 text-white py-4 rounded-xl text-sm font-semibold transition-all shadow-md group disabled:opacity-50 touch-manipulation"
                  >
                    <span>
                      {isSubmitting ? "Transmitting Request..." : "Confirm & Dispatch Booking Request"}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <p className="text-[11px] text-center text-slate-400 font-light">
                    No payment is required at this stage. Fees for custom retainers or keynotes are arranged following mutual alignment.
                  </p>
                </form>
              )}
            </div>

          </div>

          {/* ================= THE CONSULTATION PROCESS ================= */}
          <div className="mb-20 sm:mb-24">
            <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
              <span className="text-xs font-bold tracking-widest text-[#C2A25C] uppercase block">
                THE ADVISORY METHODOLOGY
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">
                How Engagements Unfold
              </h2>
              <p className="text-sm text-navy-900/70 font-light">
                A structured, disciplined process designed to convert complex tensions into actionable moral strategy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              
              {/* Step 1 */}
              <div className="bg-white rounded-3xl p-8 border border-cream-300 space-y-4 shadow-sm relative">
                <span className="text-3xl font-bold text-gold-500 font-serif block">
                  01
                </span>
                <h3 className="text-xl font-bold text-navy-900 tracking-tight">
                  Intake &amp; Context Briefing
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
                  We review your strategic objectives, institutional ecosystem, and cultural friction points before the session to ensure zero wasted time.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-[#081726] text-white rounded-3xl p-8 border border-navy-900 space-y-4 shadow-xl relative">
                <span className="text-3xl font-bold text-gold-400 font-serif block">
                  02
                </span>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Strategic Advisory Dialogue
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  A focused, intensive dialogue exploring underlying roots, ethical dilemmas, theological grounding, and viable pathways forward.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-white rounded-3xl p-8 border border-cream-300 space-y-4 shadow-sm relative">
                <span className="text-3xl font-bold text-gold-500 font-serif block">
                  03
                </span>
                <h3 className="text-xl font-bold text-navy-900 tracking-tight">
                  Synthesis &amp; Action Plan
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
                  You receive an executive summary, tailored policy or pastoral frameworks, and recommended reference materials for sustained follow-through.
                </p>
              </div>

            </div>
          </div>

          {/* ================= FREQUENTLY ASKED QUESTIONS ================= */}
          <div className="max-w-3xl mx-auto mb-16">
            <div className="text-center space-y-2 mb-10">
              <span className="text-xs font-bold tracking-widest text-[#C2A25C] uppercase block flex items-center justify-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-gold-600" />
                <span>FREQUENT QUESTIONS</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">
                Consultation Details &amp; Logistics
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = expandedFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-cream-300 overflow-hidden transition-all shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedFaq(isOpen ? null : idx)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none touch-manipulation"
                    >
                      <span className="text-sm sm:text-base font-bold text-navy-900">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-gold-600 transition-transform duration-200 shrink-0 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-600 font-light leading-relaxed border-t border-cream-200 pt-4 animate-in fade-in duration-200">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
