import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProgramsSection() {
  const programs = [
    {
      num: "01",
      tag: "Education & Mediation",
      title: "Peace & Conflict Resolution Workshops & Seminars",
      description:
        "Equipping individuals, community leaders, and institutions with practical skills for preventing and resolving interethnic and interreligious conflicts through seminars, conferences, and dialogue forums.",
      image: "/assets/blog/grassroots-peacebuilding.jpg",
      alt: "Grassroots community peacebuilding workshop and gathering",
      href: "/#support",
      cta: "Host a Workshop or Partner",
    },
    {
      num: "02",
      tag: "Global Network",
      title: "Ambassadors for Peace & Development Network",
      description:
        "Building a dedicated volunteer base of civic leaders, educators, diaspora advocates, and local changemakers committed to promoting harmonious coexistence across divided communities.",
      image: "/assets/blog/intercultural-leadership.jpg",
      alt: "Traditional leaders and community representatives in dialogue",
      href: "/#support",
      cta: "Join the Network",
    },
    {
      num: "03",
      tag: "Sustainable Growth",
      title: "Entrepreneurship Training & Community Development",
      description:
        "Facilitating developmental projects and entrepreneurship training that empower marginalized communities to build economic resilience — because lasting peace and development go hand in hand.",
      image: "/assets/blog/lagos-financial-skyline.jpg",
      alt: "Commercial skyline representing African economic development",
      href: "/#support",
      cta: "Support Development Projects",
    },
    {
      num: "04",
      tag: "Advocacy & Research",
      title: "Global Advocacy for Marginalized Minorities",
      description:
        "Educating audiences in the United States, Nigeria, and worldwide to understand and advocate for voiceless minorities in the Global South regardless of religion or ethnicity through public relations campaigns and analysis.",
      image: "/assets/blog/youth-civic-movement.jpg",
      alt: "Citizens advocating peacefully for justice and accountability",
      href: "/insights",
      cta: "Read Insights & Commentary",
    },
  ];

  return (
    <section
      id="programs"
      className="py-16 sm:py-24 lg:py-28 bg-ivory-100 border-b border-ivory-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
            03 / CORE PROGRAMS &amp; INITIATIVES
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-forest-900 leading-tight">
            Practical Pathways to Peace &amp; Development
          </h2>
          <p className="text-sm sm:text-base text-forest-900/75 font-light leading-relaxed">
            Grounded in IPDI&apos;s founding mandate: advocacy, education
            through workshops and seminars, and entrepreneurship training for
            harmonious coexistence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {programs.map((program) => (
            <article
              key={program.num}
              className="group bg-white rounded-3xl overflow-hidden border border-ivory-200 shadow-sm hover:shadow-xl hover:border-gold-400/60 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden bg-forest-900">
                  <Image
                    src={program.image}
                    alt={program.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-forest-900/90 text-gold-300 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                      {program.num}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/95 text-forest-900 text-[10px] font-bold uppercase tracking-wider">
                      {program.tag}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-3">
                  <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-forest-900 leading-snug group-hover:text-forest-600 transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-forest-900/80 font-light leading-relaxed">
                    {program.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                <Link
                  href={program.href}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-900 hover:text-gold-600 transition-colors group/link"
                >
                  <span>{program.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-600 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
