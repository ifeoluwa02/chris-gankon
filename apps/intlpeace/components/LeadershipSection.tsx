import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Globe2, MapPin } from "lucide-react";
import { boardOfDirectors, diasporaTeam } from "@/data/organization";

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="py-16 sm:py-24 lg:py-28 bg-white border-b border-ivory-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
            04 / LEADERSHIP, BOARD &amp; GLOBAL TEAM
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-forest-900 leading-tight">
            Board of Directors &amp; Diaspora Advocates
          </h2>
          <p className="text-sm sm:text-base text-forest-900/75 font-light leading-relaxed">
            IPDI is governed by a committed US Board of Directors and powered by
            a coalition of scholars, professionals, and peacebuilders across the
            United States, United Kingdom, Canada, and Nigeria.
          </p>
        </div>

        {/* Board of Directors (3-Column Grid) */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 border-b border-ivory-200 pb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-forest-800 shrink-0" />
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-900">
              Board of Directors
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {boardOfDirectors.map((member) => (
              <article
                key={member.name}
                className="bg-ivory-50 rounded-3xl overflow-hidden border border-ivory-200 shadow-sm hover:shadow-xl hover:border-gold-400/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-forest-900 overflow-hidden">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div>
                      <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-gold-600 bg-gold-100 px-2.5 py-1 rounded-full mb-2">
                        {member.role}
                      </span>
                      <h4 className="font-serif text-2xl font-semibold text-forest-900 leading-tight">
                        {member.name}
                      </h4>
                      <p className="text-xs text-forest-900/55 flex items-center gap-1 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-gold-600" />
                        <span>{member.location}</span>
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm text-forest-900/80 font-light leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>

                {member.website && (
                  <div className="px-6 pb-6 pt-2">
                    <a
                      href={member.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-900 hover:text-gold-600 transition-colors"
                    >
                      <span>Visit Personal Website</span>
                      <ExternalLink className="w-3.5 h-3.5 text-gold-600" />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Concerned Nigerians in the Diaspora Team */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-ivory-200 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-gold-500 shrink-0" />
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-900">
                Team of Concerned Nigerians in the Diaspora
              </h3>
            </div>
            <span className="text-xs font-semibold text-forest-700 uppercase tracking-wider">
              USA · UK · Canada · Nigeria
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {diasporaTeam.map((member) => (
              <article
                key={member.name}
                className="bg-ivory-50 rounded-3xl p-6 border border-ivory-200 shadow-sm hover:shadow-lg hover:border-gold-400/60 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 border-2 border-gold-400/50 bg-forest-900">
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-forest-800 bg-forest-900/5 px-2.5 py-0.5 rounded-full mb-1">
                        <MapPin className="w-3 h-3 text-gold-600" />
                        <span>{member.location}</span>
                      </span>
                      <h4 className="font-serif text-xl font-semibold text-forest-900 leading-snug">
                        {member.name}
                      </h4>
                      <p className="text-[11px] font-semibold text-gold-600 leading-snug">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-forest-900/80 font-light leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}

            {/* Ambassadors for Peace CTA Card filling the 6th slot */}
            <div className="bg-forest-900 text-white rounded-3xl p-6 sm:p-8 border border-forest-700 shadow-xl flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-gold-300 text-xs font-bold uppercase tracking-widest">
                  <Globe2 className="w-4 h-4" />
                  <span>Ambassadors for Peace</span>
                </div>
                <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-snug">
                  Join Our Global Peace Network
                </h4>
                <p className="text-xs sm:text-sm text-ivory-200/80 font-light leading-relaxed">
                  IPDI welcomes civic leaders, diaspora advocates, scholars, and
                  humanitarian partners to stand with us in promoting peace,
                  accountability, and development.
                </p>
              </div>
              <Link
                href="/#support"
                className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-forest-950 px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all touch-manipulation"
              >
                <span>Become a Partner</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
