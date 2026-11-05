"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ArrowRight, Calendar, Clock, CheckCircle2, MessageSquare } from "lucide-react";

export default function ConsultationPage() {
  const [selectedService, setSelectedService] = useState("political");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const services = [
    {
      id: "political",
      title: "Political Consultation & Public Leadership",
      duration: "60–90 mins",
      summary: "A reflective space for current and emerging political leaders, civil society actors, and public servants exploring ethical responsibility, African context, and public faith.",
      topics: [
        "Ethical leadership & civic responsibility",
        "Navigating faith, politics, and the public square",
        "Sociopolitical context & community dynamics in African nations",
        "Discipleship in positions of civic authority",
      ],
      image: "/assets/Consultancy_offering.png",
    },
    {
      id: "public",
      title: "Public Consultancy & Institutional Strategy",
      duration: "Half-day / Ongoing",
      summary: "Context-sensitive advisory for faith-based NGOs, churches, universities, and public bodies navigating intercultural engagement and public trust.",
      topics: [
        "Intercultural communication & cross-tribal/cross-national dialogue",
        "Public purpose & mission-driven stakeholder communication",
        "Organizational alignment in times of social transition",
        "Ecumenical and community partnerships",
      ],
      image: "/assets/Consultancy_offering_2.png",
    },
    {
      id: "academic",
      title: "Academic & Theological Advisory",
      duration: "Keynote / Lecture",
      summary: "Lectures, curriculum guidance, and research collaboration for seminaries, universities, and theological research institutes worldwide.",
      topics: [
        "African Christian theology & Pentecostal movements",
        "Intercultural studies & missional leadership curriculum",
        "Higher education leadership in the Global South",
      ],
      image: "/assets/Teaching_and_formation.png",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#F8F5EE] flex flex-col">
      <Navbar />

      <main className="flex-1 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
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

          {/* Page Header */}
          <div className="max-w-3xl space-y-4 mb-16">
            <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
              ADVISORY &amp; ENGAGEMENT
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-navy-900 leading-tight">
              Book a Consultation with Chris Gankon
            </h1>
            <p className="text-base sm:text-lg text-navy-900/80 font-light leading-relaxed">
              Tailored counsel for leaders, civic figures, academic institutions, and organizations seeking interdisciplinary insight across African theology, public leadership, and cultural change.
            </p>
          </div>

          {/* Service Selector Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {services.map((svc) => (
              <button
                key={svc.id}
                onClick={() => setSelectedService(svc.id)}
                className={`text-left p-6 rounded-2xl border transition-all ${
                  selectedService === svc.id
                    ? "bg-navy-900 text-white border-navy-900 shadow-lg"
                    : "bg-white text-navy-900 border-cream-300 hover:border-gold-400"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2">
                  <span className={selectedService === svc.id ? "text-gold-400" : "text-gold-600"}>
                    {svc.duration}
                  </span>
                </div>
                <h3 className="text-lg font-bold leading-snug mb-2">{svc.title}</h3>
                <p className={`text-xs line-clamp-2 ${selectedService === svc.id ? "text-slate-300" : "text-slate-500"}`}>
                  {svc.summary}
                </p>
              </button>
            ))}
          </div>

          {/* Selected Service Detailed View & Booking Intake */}
          {(() => {
            const active = services.find((s) => s.id === selectedService) || services[0];
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start bg-white rounded-3xl p-8 sm:p-12 lg:p-14 border border-cream-300 shadow-xl mb-20">
                
                {/* Details Column */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] border border-cream-200 shadow-sm">
                    <Image
                      src={active.image}
                      alt={active.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
                    {active.title}
                  </h3>

                  <p className="text-sm sm:text-base text-navy-900/80 leading-relaxed font-light">
                    {active.summary}
                  </p>

                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-bold tracking-widest text-navy-900 uppercase">
                      Core Focus Areas
                    </h4>
                    <ul className="space-y-2.5">
                      {active.topics.map((topic, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-navy-900/80">
                          <CheckCircle2 className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Booking Form Column */}
                <div className="lg:col-span-6 lg:border-l lg:border-cream-200 lg:pl-12">
                  <div className="space-y-3 mb-8">
                    <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
                      INTAKE &amp; SCHEDULING
                    </span>
                    <h4 className="text-2xl font-bold text-navy-900">
                      Request an Appointment
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500">
                      Share your availability and project objectives. We will review and confirm your session within 24 hours.
                    </p>
                  </div>

                  {submitted ? (
                    <div className="bg-[#FAF8F3] border border-gold-400/40 rounded-2xl p-8 text-center space-y-4">
                      <CheckCircle2 className="w-12 h-12 text-gold-600 mx-auto" />
                      <h5 className="text-xl font-bold text-navy-900">Booking Request Received</h5>
                      <p className="text-xs sm:text-sm text-navy-900/80">
                        Thank you for reaching out. We have logged your request for <strong>{active.title}</strong> and will follow up with calendar options and meeting links.
                      </p>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="mt-4 px-6 py-2.5 rounded-full bg-navy-900 text-white text-xs font-semibold"
                      >
                        Book another session
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Hon. / Dr. / Mr. / Ms. ..."
                          className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 focus:outline-none focus:border-gold-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="you@domain.com"
                            className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 focus:outline-none focus:border-gold-500"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                            Organization / Institution
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Daystar, Ministry of..."
                            className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 focus:outline-none focus:border-gold-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                            Format / Location
                          </label>
                          <select className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 focus:outline-none focus:border-gold-500">
                            <option value="virtual">Virtual (Zoom / Google Meet)</option>
                            <option value="in-person">In-Person (By arrangement)</option>
                            <option value="campus">Seminary / Campus Keynote</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                            Preferred Timing
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Next week, mornings WAT"
                            className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 focus:outline-none focus:border-gold-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-bold tracking-widest uppercase text-navy-900 block mb-1.5">
                          Brief Consultation Objectives *
                        </label>
                        <textarea
                          rows={4}
                          required
                          placeholder="Briefly describe the context, questions, or goals you would like to address during our consultation..."
                          className="w-full bg-[#FAF8F5] border border-cream-300 rounded-xl px-4 py-3.5 text-base sm:text-sm text-navy-900 focus:outline-none focus:border-gold-500 resize-none"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full inline-flex items-center justify-center gap-3 bg-navy-900 hover:bg-navy-800 text-white py-4 rounded-xl text-sm font-semibold transition-all shadow-md group disabled:opacity-50"
                      >
                        <span>{isSubmitting ? "Submitting Request..." : "Confirm & Send Booking Request"}</span>
                        <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </form>
                  )}

                </div>

              </div>
            );
          })()}

        </div>
      </main>

      <Footer />
    </div>
  );
}

