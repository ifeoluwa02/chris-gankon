"use client";

import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import IpdiNavbar from "@/components/IpdiNavbar";
import IpdiFooter from "@/components/IpdiFooter";
import {
  ipdiProfile,
  ipdiValues,
  founderProfile,
  boardOfDirectors,
  diasporaTeam,
} from "@/data/organization";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  ExternalLink,
  HeartHandshake,
  Mail,
  MapPin,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

type AboutTab = "overview" | "founder" | "team";

const valueIcons = [
  ShieldCheck,
  Users,
  HeartHandshake,
  Compass,
  Scale,
  Sparkles,
];

export default function AboutPageClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tabParam = searchParams.get("tab");
  const activeTab: AboutTab =
    tabParam === "founder" || tabParam === "team" ? tabParam : "overview";

  const handleTabChange = (tab: AboutTab) => {
    router.replace(tab === "overview" ? "/about" : `/about?tab=${tab}`, {
      scroll: false,
    });
  };

  return (
    <div className="min-h-screen bg-ivory-100 text-forest-900 flex flex-col">
      <IpdiNavbar />

      <main className="flex-1">
        {/* Forest Hero Banner */}
        <section className="bg-forest-900 text-white py-12 sm:py-16 lg:py-20 relative overflow-hidden">
          <div className="absolute -top-20 right-0 w-96 h-96 bg-forest-600/25 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ivory-200/70 hover:text-gold-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>

            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-400 block">
                ABOUT IPDI · 501(c)(3) · EIN: {ipdiProfile.ein}
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight">
                {activeTab === "founder"
                  ? "Meet the Founder"
                  : activeTab === "team"
                    ? "Board of Directors & Team"
                    : "International Peace & Development Initiative"}
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-ivory-200/85 font-light leading-relaxed">
                {activeTab === "founder"
                  ? "Credentials, ministry, academic journey, and the personal conviction behind founding IPDI."
                  : activeTab === "team"
                    ? "Guided by a US Board of Directors and advocates across the United States, United Kingdom, Canada, and Nigeria."
                    : ipdiProfile.vision}
              </p>
            </div>

            {/* Sub-Tabs Bar */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleTabChange("overview")}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all touch-manipulation ${
                  activeTab === "overview"
                    ? "bg-gold-500 text-forest-950 shadow-lg"
                    : "bg-white/10 text-ivory-100 hover:bg-white/20 border border-white/20"
                }`}
              >
                About IPDI
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("founder")}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all touch-manipulation ${
                  activeTab === "founder"
                    ? "bg-gold-500 text-forest-950 shadow-lg"
                    : "bg-white/10 text-ivory-100 hover:bg-white/20 border border-white/20"
                }`}
              >
                The Founder (Dr. Chris Gankon)
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("team")}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all touch-manipulation ${
                  activeTab === "team"
                    ? "bg-gold-500 text-forest-950 shadow-lg"
                    : "bg-white/10 text-ivory-100 hover:bg-white/20 border border-white/20"
                }`}
              >
                Board &amp; Diaspora Team
              </button>
            </div>
          </div>
        </section>

        {/* Tab 1: About IPDI Overview with 3 Aligned Photos */}
        {activeTab === "overview" && (
          <section className="py-14 sm:py-20">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
              {/* Verbatim Mission & Vision */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                <div className="bg-white rounded-3xl p-8 border border-ivory-200 shadow-sm space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-gold-600 block">
                    Mission Statement
                  </span>
                  <p className="font-serif text-xl sm:text-2xl text-forest-900 leading-relaxed">
                    {ipdiProfile.mission}
                  </p>
                </div>

                <div className="bg-forest-900 text-white rounded-3xl p-8 border border-forest-700 shadow-xl space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-gold-400 block">
                    Vision Statement
                  </span>
                  <p className="font-serif text-xl sm:text-2xl italic text-ivory-50 leading-relaxed">
                    &ldquo;{ipdiProfile.vision}&rdquo;
                  </p>
                </div>
              </div>

              {/* 3 Aligned Editorial Photos */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <figure className="bg-white rounded-3xl p-3 border border-ivory-200 shadow-md space-y-3">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-forest-900">
                    <Image
                      src="/assets/team/ipdi-campaign-2021.jpg"
                      alt="IPDI Founding Advocacy Campaign 2021"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-2 pb-1 text-xs text-forest-900/75">
                    <strong className="text-forest-900 block">
                      2021 Founding Campaign
                    </strong>
                    Standing against genocide, kidnapping, banditry &amp; war in
                    Nigeria and Africa.
                  </figcaption>
                </figure>

                <figure className="bg-white rounded-3xl p-3 border border-ivory-200 shadow-md space-y-3">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-forest-900">
                    <Image
                      src="/assets/blog/grassroots-peacebuilding.jpg"
                      alt="Community gathering for peaceful coexistence"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-2 pb-1 text-xs text-forest-900/75">
                    <strong className="text-forest-900 block">
                      Grassroots Peace Dialogue
                    </strong>
                    Empowering communities to resolve interethnic and
                    interreligious conflict.
                  </figcaption>
                </figure>

                <figure className="bg-white rounded-3xl p-3 border border-ivory-200 shadow-md space-y-3">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-forest-900">
                    <Image
                      src="/assets/blog/intercultural-leadership.jpg"
                      alt="Intercultural and traditional leaders meeting"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-2 pb-1 text-xs text-forest-900/75">
                    <strong className="text-forest-900 block">
                      Intercultural Cooperation
                    </strong>
                    Partnering with diverse leaders to strengthen cohesion and
                    sustainable growth.
                  </figcaption>
                </figure>
              </div>

              {/* History & Goals */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start bg-white rounded-3xl p-6 sm:p-10 border border-ivory-200 shadow-sm">
                <div className="lg:col-span-7 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-gold-600 block">
                    Our History ({ipdiProfile.conceivedYear} →{" "}
                    {ipdiProfile.foundedYear})
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-900">
                    Rooted in Conviction, Built for Lasting Impact
                  </h2>
                  <p className="text-sm sm:text-base text-forest-900/80 font-light leading-relaxed">
                    {ipdiProfile.historySummary}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleTabChange("founder")}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest-900 text-white text-xs font-bold hover:bg-forest-800 transition-colors"
                    >
                      <span>Meet Our Founder</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
                    </button>
                    <Link
                      href="/donate#community-need"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ivory-300 bg-ivory-50 text-forest-900 text-xs font-bold hover:border-gold-500 transition-colors"
                    >
                      <span>Submit a Community Need</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-ivory-50 rounded-2xl p-6 border border-ivory-200 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-forest-900">
                    Strategic Goals
                  </h3>
                  <ul className="space-y-3">
                    {ipdiProfile.goals.map((goal) => (
                      <li
                        key={goal}
                        className="flex items-start gap-2.5 text-sm text-forest-900/85"
                      >
                        <CheckCircle2 className="w-4 h-4 text-forest-600 shrink-0 mt-0.5" />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Values Grid */}
              <div className="space-y-6">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-900">
                  Core Values
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {ipdiValues.map((val, idx) => {
                    const Icon = valueIcons[idx % valueIcons.length];
                    return (
                      <div
                        key={val.title}
                        className="bg-white rounded-2xl p-6 border border-ivory-200 shadow-sm space-y-3"
                      >
                        <div className="w-10 h-10 rounded-xl bg-forest-900 text-gold-300 flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-base font-bold text-forest-900">
                          {val.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-forest-900/75 font-light leading-relaxed">
                          {val.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Diversity Statement */}
              <div className="bg-ivory-200/70 border border-ivory-300 rounded-2xl p-6 text-xs sm:text-sm text-forest-900/80 leading-relaxed">
                <strong className="uppercase tracking-widest text-[10px] text-forest-900 block mb-1.5">
                  Diversity &amp; Non-Discrimination Statement
                </strong>
                {ipdiProfile.diversityStatement}
              </div>
            </div>
          </section>
        )}

        {/* Tab 2: The Founder (Dr. Chris Gankon) */}
        {activeTab === "founder" && (
          <section className="py-14 sm:py-20">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                {/* Photos Column */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border-2 border-gold-400/50 shadow-2xl bg-forest-900">
                    <Image
                      src={founderProfile.primaryPhoto}
                      alt={founderProfile.name}
                      fill
                      priority
                      className="object-cover object-top"
                    />
                  </div>
                  <figure className="bg-white rounded-2xl p-3 border border-ivory-200 shadow-sm space-y-2">
                    <div className="relative aspect-[16/11] rounded-xl overflow-hidden bg-forest-900">
                      <Image
                        src={founderProfile.secondaryPhoto}
                        alt="Dr. Chris and Esther Gankon"
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                    <figcaption className="text-xs text-forest-900/70 px-1">
                      Co-Founders Dr. Chris &amp; Esther Gankon
                    </figcaption>
                  </figure>
                </div>

                {/* Biography & Credentials */}
                <div className="lg:col-span-7 space-y-8">
                  <div className="space-y-3">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-gold-600 bg-gold-100 px-3 py-1 rounded-full">
                      {founderProfile.title}
                    </span>
                    <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-forest-900 leading-tight">
                      {founderProfile.name}
                    </h2>
                    <p className="text-base sm:text-lg text-forest-800 font-medium leading-relaxed">
                      {founderProfile.summary}
                    </p>
                  </div>

                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-200 shadow-sm space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gold-600">
                      Biography &amp; Founding Journey
                    </h3>
                    {founderProfile.biography.map((para, i) => (
                      <p
                        key={i}
                        className="text-sm sm:text-base text-forest-900/85 font-light leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Academic Credentials Timeline */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-forest-900 flex items-center gap-2">
                      <Award className="w-4 h-4 text-gold-600" />
                      <span>Academic &amp; Ministry Credentials</span>
                    </h3>
                    <div className="space-y-3">
                      {founderProfile.credentials.map((cred) => (
                        <div
                          key={cred.institution}
                          className="bg-white rounded-2xl p-5 border border-ivory-200 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 shadow-sm"
                        >
                          <span className="text-xs font-bold uppercase tracking-wider text-gold-600 bg-gold-100 px-3 py-1 rounded-full shrink-0 self-start sm:self-center">
                            {cred.period}
                          </span>
                          <div>
                            <p className="text-sm sm:text-base font-bold text-forest-900">
                              {cred.institution}
                            </p>
                            <p className="text-xs sm:text-sm text-forest-900/75 font-light">
                              {cred.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={founderProfile.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-xs sm:text-sm font-bold transition-colors"
                    >
                      <span>Visit chrisgankon.com</span>
                      <ExternalLink className="w-4 h-4 text-gold-400" />
                    </a>
                    <a
                      href={`mailto:${founderProfile.email}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-ivory-300 bg-white hover:border-gold-500 text-forest-900 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <Mail className="w-4 h-4 text-gold-600" />
                      <span>{founderProfile.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Tab 3: Board & Diaspora Team */}
        {activeTab === "team" && (
          <section className="py-14 sm:py-20">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
              <div className="space-y-8">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-900 border-b border-ivory-200 pb-4">
                  Board of Directors
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                  {boardOfDirectors.map((member) => (
                    <article
                      key={member.name}
                      className="bg-white rounded-3xl overflow-hidden border border-ivory-200 shadow-sm"
                    >
                      <div className="relative aspect-[4/3] bg-forest-900">
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="p-6 space-y-2.5">
                        <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-gold-600 bg-gold-100 px-2.5 py-1 rounded-full">
                          {member.role}
                        </span>
                        <h3 className="font-serif text-2xl font-semibold text-forest-900">
                          {member.name}
                        </h3>
                        <p className="text-xs text-forest-900/55 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-gold-600" />
                          <span>{member.location}</span>
                        </p>
                        <p className="text-xs sm:text-sm text-forest-900/80 font-light leading-relaxed">
                          {member.bio}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-900 border-b border-ivory-200 pb-4">
                  Team of Concerned Nigerians in the Diaspora
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {diasporaTeam.map((member) => (
                    <article
                      key={member.name}
                      className="bg-white rounded-3xl p-6 border border-ivory-200 shadow-sm space-y-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0 border-2 border-gold-400/50 bg-forest-900">
                          <Image
                            src={member.photo}
                            alt={member.name}
                            fill
                            className="object-cover object-top"
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-forest-800 block">
                            {member.location}
                          </span>
                          <h3 className="font-serif text-xl font-semibold text-forest-900 leading-snug">
                            {member.name}
                          </h3>
                          <p className="text-[11px] font-semibold text-gold-600 leading-snug">
                            {member.role}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-forest-900/80 font-light leading-relaxed">
                        {member.bio}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <IpdiFooter />
    </div>
  );
}
