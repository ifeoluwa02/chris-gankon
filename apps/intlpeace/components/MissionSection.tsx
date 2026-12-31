import Image from "next/image";
import { CheckCircle2, Compass, HeartHandshake, Scale, ShieldCheck, Sparkles, Users } from "lucide-react";
import { ipdiProfile, ipdiValues } from "@/data/organization";

const valueIcons = [
  ShieldCheck,
  Users,
  HeartHandshake,
  Compass,
  Scale,
  Sparkles,
];

export default function MissionSection() {
  return (
    <section
      id="mission"
      className="py-16 sm:py-24 lg:py-28 bg-white border-b border-ivory-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Top Row: Story + Founding 2021 Campaign Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
              02 / ABOUT OUR ORGANIZATION
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-forest-900 leading-tight">
              Conceived in {ipdiProfile.conceivedYear}. Registered in{" "}
              {ipdiProfile.foundedYear}.
            </h2>
            <p className="text-sm sm:text-base text-forest-900/80 font-light leading-relaxed">
              {ipdiProfile.historySummary}
            </p>

            {/* Verbatim Vision & Mission Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-forest-900 text-white rounded-2xl p-5 space-y-2 shadow-md">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400 block">
                  Vision Statement
                </span>
                <p className="font-serif text-lg leading-snug text-ivory-50">
                  &ldquo;{ipdiProfile.vision}&rdquo;
                </p>
              </div>
              <div className="bg-ivory-50 border border-ivory-200 rounded-2xl p-5 space-y-2 shadow-sm">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600 block">
                  Mission Statement
                </span>
                <p className="text-xs sm:text-sm text-forest-900/85 font-light leading-relaxed">
                  {ipdiProfile.mission}
                </p>
              </div>
            </div>

            {/* Goals */}
            <div className="pt-2 space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-forest-900">
                Core Goals
              </h3>
              <ul className="space-y-2">
                {ipdiProfile.goals.map((goal) => (
                  <li
                    key={goal}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-forest-900/85"
                  >
                    <CheckCircle2 className="w-4 h-4 text-forest-600 shrink-0 mt-0.5" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Authentic 2021 IPDI Founding Campaign Photo */}
          <div className="lg:col-span-6">
            <figure className="bg-ivory-50 rounded-3xl p-3 sm:p-4 border border-ivory-200 shadow-xl space-y-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-forest-900">
                <Image
                  src="/assets/team/ipdi-campaign-2021.jpg"
                  alt="IPDI Founding Advocacy Campaign — Never Again to Genocide, Kidnapping, Banditry and War (2021)"
                  fill
                  className="object-cover"
                />
              </div>
              <figcaption className="px-2 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-forest-900/70">
                <span className="font-medium text-forest-900">
                  IPDI Founding Advocacy Campaign — &ldquo;Never Again&rdquo; to
                  Genocide, Kidnapping, Banditry &amp; War (2021)
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600 shrink-0">
                  {ipdiProfile.stateOfIncorporation}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Values Grid */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-ivory-200 pt-12">
            <div className="space-y-2">
              <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
                CORE VALUES
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-forest-900">
                What Guides Every IPDI Initiative
              </h3>
            </div>
            <p className="text-xs text-forest-900/65 max-w-md font-light">
              501(c)(3) Registered Nonprofit · EIN: {ipdiProfile.ein}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {ipdiValues.map((val, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <div
                  key={val.title}
                  className="bg-ivory-50 rounded-3xl p-6 border border-ivory-200 shadow-sm hover:shadow-lg hover:border-gold-400/60 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-forest-900 text-gold-300 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-serif text-lg font-semibold text-gold-600/80">
                      0{idx + 1}
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-forest-900 tracking-tight">
                    {val.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-forest-900/75 font-light leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Diversity & Non-Discrimination Statement */}
          <div className="bg-ivory-200/60 border border-ivory-300 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 text-xs text-forest-900/80">
            <span className="text-[10px] font-bold uppercase tracking-widest text-forest-900 bg-white px-3 py-1.5 rounded-full border border-ivory-300 shrink-0 self-start">
              Diversity Statement
            </span>
            <p className="font-light leading-relaxed">
              {ipdiProfile.diversityStatement}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
